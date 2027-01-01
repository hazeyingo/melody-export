const GH_OWNER = 'hazeyingo';
const GH_REPO = 'melody-export';
const GH_BRANCH = 'main';
const TOKEN_KEY = 'melody_gh_token_v1';

let isSyncing = false;
let queuedPayload = null;
let lastSyncState = 'idle'; // idle | saving | saved | error
let lastSyncMsg = '';
const uploadedPaths = new Set();

function getToken() {
  try {
    return (localStorage.getItem(TOKEN_KEY) || '').trim();
  } catch {
    return '';
  }
}

function setToken(tok) {
  try {
    if (tok) localStorage.setItem(TOKEN_KEY, tok.trim());
    else localStorage.removeItem(TOKEN_KEY);
  } catch {}
}

function isConnected() {
  return getToken().length > 10;
}

function fastHash(str) {
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 'u' + (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + str.length.toString(36);
}

function notifyStatus() {
  window.dispatchEvent(new CustomEvent('melody-cloud-status', {
    detail: {
      connected: isConnected(),
      user: isConnected() ? { email: GH_OWNER, displayName: GH_OWNER } : null,
      isOwner: isConnected(),
      syncState: lastSyncState,
      syncMsg: lastSyncMsg
    }
  }));
}

async function ghApi(path, opts = {}) {
  const token = getToken();
  if (!token) throw new Error('GitHub anahtarı eksik.');
  const resp = await fetch(`https://api.github.com${path}`, {
    method: opts.method || 'GET',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'X-GitHub-Api-Version': '2022-11-28'
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    cache: 'no-store'
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const msg = data && data.message ? data.message : `HTTP ${resp.status}`;
    throw new Error(msg);
  }
  return data;
}

function parseDataImage(url) {
  if (!url || typeof url !== 'string' || !url.startsWith('data:image/')) return null;
  const m = url.match(/^data:image\/([a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!m) return null;
  const rawExt = m[1].toLowerCase();
  const ext = rawExt === 'png' ? 'png' : (rawExt === 'webp' ? 'webp' : 'jpg');
  return { ext, base64: m[2] };
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function base64ToUtf8(b64) {
  const bin = atob(String(b64 || '').replace(/\s+/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

async function connectWithToken(rawToken) {
  const tok = String(rawToken || '').trim();
  if (!tok) {
    lastSyncState = 'error';
    lastSyncMsg = 'Lütfen GitHub anahtarını yapıştırın.';
    notifyStatus();
    return { ok: false, error: lastSyncMsg };
  }
  setToken(tok);
  try {
    const repo = await ghApi(`/repos/${GH_OWNER}/${GH_REPO}`);
    if (repo.permissions && repo.permissions.push === false) {
      setToken('');
      lastSyncState = 'error';
      lastSyncMsg = 'Anahtarın yazma (Contents: Read and write) izni yok.';
      notifyStatus();
      return { ok: false, error: lastSyncMsg };
    }
    lastSyncState = 'saved';
    lastSyncMsg = 'GitHub Bağlı · Canlıya hazır';
    notifyStatus();
    if (window.__MELODY_APP_HOOKS__ && window.__MELODY_APP_HOOKS__.toast) {
      window.__MELODY_APP_HOOKS__.toast('🟢 GitHub bağlandı! Artık tek tuşla canlıya kaydedebilirsin.');
    }
    return { ok: true };
  } catch (err) {
    setToken('');
    lastSyncState = 'error';
    lastSyncMsg = 'Bağlantı hatası: ' + (err && err.message ? err.message.slice(0, 60) : 'Geçersiz anahtar');
    notifyStatus();
    return { ok: false, error: lastSyncMsg };
  }
}

function disconnectGitHub() {
  setToken('');
  lastSyncState = 'idle';
  lastSyncMsg = '';
  notifyStatus();
}

async function saveToCloudNow(payload) {
  if (!isConnected()) {
    if (window.__MELODY_APP_HOOKS__ && window.__MELODY_APP_HOOKS__.openTokenModal) {
      window.__MELODY_APP_HOOKS__.openTokenModal();
    }
    return false;
  }
  if (!payload || !payload.config || !Array.isArray(payload.products)) return false;

  if (isSyncing) {
    queuedPayload = payload;
    lastSyncState = 'saving';
    lastSyncMsg = 'Canlıya kaydediliyor...';
    notifyStatus();
    return true;
  }

  isSyncing = true;
  lastSyncState = 'saving';
  lastSyncMsg = 'Canlıya kaydediliyor...';
  notifyStatus();

  try {
    const cloned = JSON.parse(JSON.stringify({
      config: payload.config,
      categories: payload.categories || [],
      products: payload.products || []
    }));

    const pendingMedia = new Map(); // repoPath -> base64

    const registerImg = (url) => {
      const parsed = parseDataImage(url);
      if (!parsed) return url;
      const hash = fastHash(parsed.base64);
      const repoPath = `assets/u/${hash}.${parsed.ext}`;
      if (!uploadedPaths.has(repoPath) && !pendingMedia.has(repoPath)) {
        pendingMedia.set(repoPath, parsed.base64);
      }
      return `./${repoPath}`;
    };

    if (cloned.config.logoDataUrl) {
      cloned.config.logoDataUrl = registerImg(cloned.config.logoDataUrl);
    }
    if (Array.isArray(cloned.config.homeSections)) {
      cloned.config.homeSections.forEach((sec) => {
        if (sec && sec.img) sec.img = registerImg(sec.img);
      });
    }
    if (cloned.config.homeBlocks && typeof cloned.config.homeBlocks === 'object') {
      ['heroLeftImg', 'heroRightImg', 'center1Img', 'midLeftImg', 'midRightImg', 'center2Img'].forEach((k) => {
        if (cloned.config.homeBlocks[k]) cloned.config.homeBlocks[k] = registerImg(cloned.config.homeBlocks[k]);
      });
    }
    cloned.products.forEach((p) => {
      if (p.image) p.image = registerImg(p.image);
      if (Array.isArray(p.images)) {
        p.images = p.images.map(registerImg);
      }
      if (Array.isArray(p.colors)) {
        p.colors.forEach((c) => {
          if (c.image) c.image = registerImg(c.image);
          if (Array.isArray(c.images)) {
            c.images = c.images.map(registerImg);
          }
        });
      }
    });

    // 1. Get latest commit + base tree + index.html
    const refData = await ghApi(`/repos/${GH_OWNER}/${GH_REPO}/git/ref/heads/${GH_BRANCH}`);
    const baseCommitSha = refData.object.sha;
    const commitData = await ghApi(`/repos/${GH_OWNER}/${GH_REPO}/git/commits/${baseCommitSha}`);
    const baseTreeSha = commitData.tree.sha;

    const treeEntries = [];

    // 2. Upload new photos as real image files in assets/u/
    const mediaEntries = Array.from(pendingMedia.entries());
    for (let i = 0; i < mediaEntries.length; i += 4) {
      const batch = mediaEntries.slice(i, i + 4);
      const blobs = await Promise.all(
        batch.map(async ([repoPath, b64]) => {
          const blob = await ghApi(`/repos/${GH_OWNER}/${GH_REPO}/git/blobs`, {
            method: 'POST',
            body: { content: b64, encoding: 'base64' }
          });
          uploadedPaths.add(repoPath);
          return { path: repoPath, mode: '100644', type: 'blob', sha: blob.sha };
        })
      );
      treeEntries.push(...blobs);
    }

    // 3. Create tiny saved-state.js blob
    cloned.publishedAt = Date.now();
    const stateJs = `window.__MELODY_SAVED_STATE__ = ${JSON.stringify(cloned)};\n`;
    const stateBlob = await ghApi(`/repos/${GH_OWNER}/${GH_REPO}/git/blobs`, {
      method: 'POST',
      body: { content: utf8ToBase64(stateJs), encoding: 'base64' }
    });
    treeEntries.push({ path: 'saved-state.js', mode: '100644', type: 'blob', sha: stateBlob.sha });

    // 4. Bump saved-state.js?v=<timestamp> inside index.html so visitors never see cached old catalog
    try {
      const idxMeta = await ghApi(`/repos/${GH_OWNER}/${GH_REPO}/contents/index.html?ref=${GH_BRANCH}`);
      const idxText = base64ToUtf8(idxMeta.content);
      const bumped = idxText.replace(/saved-state\.js(\?v=[^"']*)?/g, `saved-state.js?v=${Date.now()}`);
      if (bumped !== idxText) {
        const idxBlob = await ghApi(`/repos/${GH_OWNER}/${GH_REPO}/git/blobs`, {
          method: 'POST',
          body: { content: utf8ToBase64(bumped), encoding: 'base64' }
        });
        treeEntries.push({ path: 'index.html', mode: '100644', type: 'blob', sha: idxBlob.sha });
      }
    } catch (e) {
      console.warn('index.html version bump skipped:', e);
    }

    // 5. Atomic commit & push to main
    const newTree = await ghApi(`/repos/${GH_OWNER}/${GH_REPO}/git/trees`, {
      method: 'POST',
      body: { base_tree: baseTreeSha, tree: treeEntries }
    });
    const newCommit = await ghApi(`/repos/${GH_OWNER}/${GH_REPO}/git/commits`, {
      method: 'POST',
      body: {
        message: `Canlı site güncellemesi (${cloned.products.length} model)`,
        tree: newTree.sha,
        parents: [baseCommitSha]
      }
    });
    await ghApi(`/repos/${GH_OWNER}/${GH_REPO}/git/refs/heads/${GH_BRANCH}`, {
      method: 'PATCH',
      body: { sha: newCommit.sha, force: false }
    });

    lastSyncState = 'saved';
    lastSyncMsg = 'Canlıya kaydedildi (~30 sn)';
    notifyStatus();
    if (!queuedPayload && window.__MELODY_APP_HOOKS__ && window.__MELODY_APP_HOOKS__.toast) {
      window.__MELODY_APP_HOOKS__.toast('🟢 Canlıya kaydedildi! ~30 sn içinde herkeste görünür.');
    }
    return true;
  } catch (err) {
    console.error('GitHub save error:', err);
    lastSyncState = 'error';
    lastSyncMsg = 'Hata: ' + (err && err.message ? err.message.slice(0, 60) : 'kaydedilemedi');
    notifyStatus();
    if (window.__MELODY_APP_HOOKS__ && window.__MELODY_APP_HOOKS__.toast) {
      window.__MELODY_APP_HOOKS__.toast('Canlı kayıt hatası: ' + (err && err.message ? err.message.slice(0, 50) : 'tekrar deneyin.'));
    }
    return false;
  } finally {
    isSyncing = false;
    if (queuedPayload) {
      const next = queuedPayload;
      queuedPayload = null;
      saveToCloudNow(next);
    }
  }
}

function scheduleSave() {
  // On GitHub Pages, local changes auto-save to IndexedDB immediately;
  // user taps "Canlıya Kaydet" (or "Ürünü Kaydet & Canlıya Al") to publish 1 clean commit.
  if (!isConnected()) return;
  if (lastSyncState !== 'saving') {
    lastSyncState = 'idle';
    lastSyncMsg = 'Değişiklik var — Canlıya Kaydet’e bas';
    notifyStatus();
  }
}

notifyStatus();

window.__MELODY_CLOUD__ = {
  mode: 'github',
  isOwner: () => isConnected(),
  isConnected: () => isConnected(),
  getUser: () => isConnected() ? { email: GH_OWNER, displayName: GH_OWNER } : null,
  getStatus: () => ({ state: lastSyncState, msg: lastSyncMsg }),
  connectWithToken,
  signIn: () => {
    if (window.__MELODY_APP_HOOKS__ && window.__MELODY_APP_HOOKS__.openTokenModal) {
      window.__MELODY_APP_HOOKS__.openTokenModal();
    }
  },
  signOut: disconnectGitHub,
  scheduleSave,
  saveNow: saveToCloudNow
};
