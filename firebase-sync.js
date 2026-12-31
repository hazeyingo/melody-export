import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  getDocs,
  onSnapshot
} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyB_wb590oo0YarkYI2uuVEyJspMvqYW4L8',
  appId: '1:170156968184:web:1b020dc85d6b5d2d4bd30d',
  authDomain: 'melody-export-web-2026.firebaseapp.com',
  messagingSenderId: '170156968184',
  projectId: 'melody-export-web-2026',
  storageBucket: 'melody-export-web-2026.firebasestorage.app'
};
const DATABASE_ID = 'melody-export-db';
const ADMIN_EMAIL = 'melodi461@gmail.com';
const MEDIA_PREFIX = 'media:';

const app = initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
const db = getFirestore(app, DATABASE_ID);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });

const mediaCache = new Map(); // mediaId -> dataUrl
const uploadedHashes = new Set(); // mediaId confirmed in Firestore
let currentUser = null;
let saveTimer = null;
let isSyncing = false;
let lastSyncState = 'idle'; // idle | saving | saved | error | offline
let lastSyncMsg = '';
let lastRemoteProductIds = new Set();
let lastRemoteConfigSnap = null;
let lastRemoteProductsMap = new Map();
let suppressNextSnapshot = false;

function isOwnerUser(u) {
  return Boolean(u && u.email && u.email.toLowerCase() === ADMIN_EMAIL && u.emailVerified !== false);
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
  return 'm' + (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + str.length.toString(36);
}

function notifyStatus() {
  window.dispatchEvent(new CustomEvent('melody-cloud-status', {
    detail: {
      user: currentUser ? { email: currentUser.email, displayName: currentUser.displayName || '' } : null,
      isOwner: isOwnerUser(currentUser),
      syncState: lastSyncState,
      syncMsg: lastSyncMsg
    }
  }));
}

const dataUrlToMediaId = new Map(); // dataUrl -> mediaId
let queuedPayload = null;
let cloudLoaded = false;

async function ensureMediaUploaded(url, kind) {
  if (!url || typeof url !== 'string') return '';
  if (!url.startsWith('data:image/')) return url;
  if (url.length > 940000) {
    throw new Error('Bir fotoğraf çok büyük, lütfen daha küçük bir fotoğraf seçin.');
  }
  const knownId = dataUrlToMediaId.get(url);
  if (knownId && uploadedHashes.has(knownId)) {
    return MEDIA_PREFIX + knownId;
  }
  const id = knownId || fastHash(url);
  mediaCache.set(id, url);
  dataUrlToMediaId.set(url, id);
  if (uploadedHashes.has(id)) return MEDIA_PREFIX + id;
  const ref = doc(db, 'media', id);
  try {
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      await setDoc(ref, {
        id,
        dataUrl: url,
        kind: kind || 'catalog',
        ownerId: currentUser ? currentUser.uid : '',
        createdAt: Date.now()
      });
    }
    uploadedHashes.add(id);
  } catch (err) {
    console.error('Media upload failed:', id, err);
    throw err;
  }
  return MEDIA_PREFIX + id;
}

async function resolveMediaUrl(url) {
  if (!url || typeof url !== 'string') return url || '';
  if (!url.startsWith(MEDIA_PREFIX)) return url;
  const id = url.slice(MEDIA_PREFIX.length);
  if (!id) return '';
  if (mediaCache.has(id)) return mediaCache.get(id);
  try {
    const snap = await getDoc(doc(db, 'media', id));
    if (snap.exists()) {
      const dataUrl = snap.data().dataUrl || '';
      if (dataUrl) {
        mediaCache.set(id, dataUrl);
        dataUrlToMediaId.set(dataUrl, id);
        uploadedHashes.add(id);
        return dataUrl;
      }
    }
  } catch (err) {
    console.warn('Media fetch failed:', id, err);
  }
  return '';
}

async function resolveSections(sections) {
  if (!Array.isArray(sections)) return [];
  const out = [];
  for (const s of sections) {
    const copy = JSON.parse(JSON.stringify(s));
    copy.img = await resolveMediaUrl(copy.img);
    out.push(copy);
  }
  return out;
}

async function resolveProduct(p) {
  const copy = JSON.parse(JSON.stringify(p));
  copy.image = await resolveMediaUrl(copy.image);
  if (Array.isArray(copy.images)) {
    copy.images = (await Promise.all(copy.images.map(resolveMediaUrl))).filter(Boolean);
  }
  if (Array.isArray(copy.colors)) {
    for (const c of copy.colors) {
      c.image = await resolveMediaUrl(c.image);
      if (Array.isArray(c.images)) {
        c.images = (await Promise.all(c.images.map(resolveMediaUrl))).filter(Boolean);
      }
    }
  }
  return copy;
}

function buildCombinedRemoteState() {
  if (!lastRemoteConfigSnap) return null;
  const cfg = lastRemoteConfigSnap;
  const orderArr = Array.isArray(cfg.productOrder) ? cfg.productOrder : [];
  const prods = Array.from(lastRemoteProductsMap.values());
  prods.sort((a, b) => {
    const ia = orderArr.indexOf(a.id);
    const ib = orderArr.indexOf(b.id);
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return (a.order || 0) - (b.order || 0);
  });
  return {
    config: {
      brandName: cfg.brandName || 'MELODY EXPORT',
      monogram: cfg.monogram || 'ME',
      logoDataUrl: cfg.logoDataUrl || '',
      instagramHandle: cfg.instagramHandle || 'melodyexport',
      whatsappNumber: cfg.whatsappNumber || '+90 530 054 17 44',
      telegramHandle: cfg.telegramHandle || '',
      emailDisplay: cfg.emailDisplay || '',
      uiTexts: cfg.uiTexts || { tr: {}, en: {}, ru: {} },
      homeSections: cfg.homeSections || []
    },
    categories: cfg.categories || [],
    products: prods
  };
}

const REST_BASE = 'https://firestore.googleapis.com/v1/projects/melody-export-web-2026/databases/melody-export-db/documents';
let lastAppliedUpdatedAt = 0;

function fromFsValue(v) {
  if (!v || typeof v !== 'object') return null;
  if ('stringValue' in v) return v.stringValue;
  if ('booleanValue' in v) return Boolean(v.booleanValue);
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('nullValue' in v) return null;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromFsValue);
  if ('mapValue' in v) {
    const o = {};
    const fields = v.mapValue.fields || {};
    for (const k of Object.keys(fields)) o[k] = fromFsValue(fields[k]);
    return o;
  }
  return null;
}

function fromFsDoc(docJson) {
  if (!docJson || !docJson.fields) return null;
  const o = {};
  for (const k of Object.keys(docJson.fields)) o[k] = fromFsValue(docJson.fields[k]);
  return o;
}

async function fetchJsonNoCache(path) {
  const resp = await fetch(`${REST_BASE}${path}`, { cache: 'no-store' });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return resp.json();
}

async function resolveMediaUrlFast(url) {
  if (!url || typeof url !== 'string') return url || '';
  if (!url.startsWith(MEDIA_PREFIX)) return url;
  const id = url.slice(MEDIA_PREFIX.length);
  if (!id) return '';
  if (mediaCache.has(id)) return mediaCache.get(id);
  try {
    const json = await fetchJsonNoCache(`/media/${encodeURIComponent(id)}`);
    const data = fromFsDoc(json);
    if (data && data.dataUrl) {
      mediaCache.set(id, data.dataUrl);
      dataUrlToMediaId.set(data.dataUrl, id);
      uploadedHashes.add(id);
      return data.dataUrl;
    }
  } catch {}
  return resolveMediaUrl(url);
}

let applyTimer = null;
async function loadAndApplyFromConfig(cfg) {
  if (!cfg || suppressNextSnapshot || isSyncing || saveTimer !== null) return;
  const remoteTs = Number(cfg.updatedAt || 0);
  if (remoteTs && remoteTs < lastAppliedUpdatedAt) return;
  try {
    const orderArr = Array.isArray(cfg.productOrder) ? cfg.productOrder : [];
    const prodList = await Promise.all(
      orderArr.map(async (pid) => {
        try {
          const json = await fetchJsonNoCache(`/products/${encodeURIComponent(String(pid))}`);
          return fromFsDoc(json);
        } catch {
          try {
            const ps = await getDoc(doc(db, 'products', String(pid)));
            return ps.exists() ? ps.data() : null;
          } catch {
            return null;
          }
        }
      })
    );
    if (suppressNextSnapshot || isSyncing || saveTimer !== null) return;

    const nextMap = new Map();
    const prods = [];
    for (const data of prodList) {
      if (data && data.id) {
        nextMap.set(String(data.id), data);
        prods.push(data);
      }
    }
    lastRemoteProductsMap = nextMap;
    lastRemoteProductIds = new Set(nextMap.keys());

    const resolvedSections = await Promise.all(
      (cfg.homeSections || []).map(async (s) => {
        const copy = JSON.parse(JSON.stringify(s));
        copy.img = await resolveMediaUrlFast(copy.img);
        return copy;
      })
    );

    const resolvedProducts = await Promise.all(
      prods.map(async (p) => {
        const copy = JSON.parse(JSON.stringify(p));
        copy.image = await resolveMediaUrlFast(copy.image);
        if (Array.isArray(copy.images)) {
          copy.images = (await Promise.all(copy.images.map(resolveMediaUrlFast))).filter(Boolean);
        }
        if (Array.isArray(copy.colors)) {
          for (const c of copy.colors) {
            c.image = await resolveMediaUrlFast(c.image);
            if (Array.isArray(c.images)) {
              c.images = (await Promise.all(c.images.map(resolveMediaUrlFast))).filter(Boolean);
            }
          }
        }
        return copy;
      })
    );

    if (suppressNextSnapshot || isSyncing || saveTimer !== null) return;
    if (remoteTs) lastAppliedUpdatedAt = remoteTs;
    cloudLoaded = true;

    if (window.__MELODY_APP_HOOKS__ && window.__MELODY_APP_HOOKS__.applyRemoteState) {
      window.__MELODY_APP_HOOKS__.applyRemoteState({
        config: {
          brandName: cfg.brandName || 'MELODY EXPORT',
          monogram: cfg.monogram || 'ME',
          logoDataUrl: cfg.logoDataUrl || '',
          instagramHandle: cfg.instagramHandle || 'melodyexport',
          whatsappNumber: cfg.whatsappNumber || '+90 530 054 17 44',
          telegramHandle: cfg.telegramHandle || '',
          emailDisplay: cfg.emailDisplay || '',
          uiTexts: cfg.uiTexts || { tr: {}, en: {}, ru: {} },
          homeSections: resolvedSections
        },
        categories: cfg.categories || [],
        products: resolvedProducts,
        updatedAt: remoteTs || Date.now()
      });
    }
  } catch (err) {
    console.warn('Apply remote state failed:', err);
  }
}

function scheduleApplyRemote() {
  if (suppressNextSnapshot || isSyncing || saveTimer !== null) return;
  clearTimeout(applyTimer);
  applyTimer = setTimeout(() => {
    if (lastRemoteConfigSnap && !suppressNextSnapshot && !isSyncing && saveTimer === null) {
      loadAndApplyFromConfig(lastRemoteConfigSnap);
    }
  }, 100);
}

async function fetchInitialPublicState() {
  if (suppressNextSnapshot || isSyncing || saveTimer !== null) return;
  try {
    const json = await fetchJsonNoCache('/site_config/main');
    const cfg = fromFsDoc(json);
    if (cfg) {
      lastRemoteConfigSnap = cfg;
      await loadAndApplyFromConfig(cfg);
    }
  } catch (err) {
    console.warn('Initial REST fetch failed:', err);
  }
}

function startPublicListeners() {
  fetchInitialPublicState();
  onSnapshot(doc(db, 'site_config', 'main'), (snap) => {
    if (!snap.exists()) return;
    lastRemoteConfigSnap = snap.data();
    scheduleApplyRemote();
  }, (err) => {
    console.warn('site_config listener error:', err);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      fetchInitialPublicState();
    }
  });
  window.addEventListener('pageshow', () => {
    fetchInitialPublicState();
  });
}

async function saveToCloudNow(payload) {
  if (!isOwnerUser(currentUser)) return false;
  if (!payload || !payload.config || !Array.isArray(payload.products)) return false;

  if (isSyncing) {
    queuedPayload = payload;
    lastSyncState = 'saving';
    lastSyncMsg = 'Canlıya kaydediliyor...';
    notifyStatus();
    return true;
  }

  isSyncing = true;
  suppressNextSnapshot = true;
  lastSyncState = 'saving';
  lastSyncMsg = 'Canlıya kaydediliyor...';
  notifyStatus();

  try {
    const cfg = payload.config;
    const rawSections = Array.isArray(cfg.homeSections) ? cfg.homeSections : [];
    const cloudSections = await Promise.all(
      rawSections.map(async (sec) => {
        const sCopy = JSON.parse(JSON.stringify(sec));
        sCopy.img = await ensureMediaUploaded(sCopy.img, 'home');
        return sCopy;
      })
    );

    const logoSmall = (cfg.logoDataUrl && cfg.logoDataUrl.length <= 490000) ? cfg.logoDataUrl : '';
    const productOrder = payload.products.map((p) => p.id);

    const currentIds = new Set();
    await Promise.all(
      payload.products.map(async (p, i) => {
        currentIds.add(p.id);
        const pImg = await ensureMediaUploaded(p.image, 'product');
        const pImgs = [];
        if (Array.isArray(p.images)) {
          for (const u of p.images) {
            const refUrl = await ensureMediaUploaded(u, 'product');
            if (refUrl && !pImgs.includes(refUrl)) pImgs.push(refUrl);
          }
        }
        if (pImg && !pImgs.includes(pImg)) pImgs.unshift(pImg);

        const cloudColors = [];
        if (Array.isArray(p.colors)) {
          for (const col of p.colors) {
            const cImg = await ensureMediaUploaded(col.image, 'color');
            const cImgs = [];
            if (Array.isArray(col.images)) {
              for (const u of col.images) {
                const refUrl = await ensureMediaUploaded(u, 'color');
                if (refUrl && !cImgs.includes(refUrl)) cImgs.push(refUrl);
              }
            }
            if (cImg && !cImgs.includes(cImg)) cImgs.unshift(cImg);
            cloudColors.push({
              key: String(col.key || 'c' + cloudColors.length),
              tr: String(col.tr || ''),
              en: String(col.en || ''),
              ru: String(col.ru || ''),
              hex: String(col.hex || '#444444'),
              image: cImgs[0] || cImg || pImg,
              images: cImgs.length ? cImgs : (pImg ? [pImg] : [])
            });
          }
        }

        const prodDoc = {
          id: String(p.id),
          sku: String(p.sku || ''),
          category: String(p.category || 'tops'),
          isNew: Boolean(p.isNew),
          packSize: Math.max(1, Math.min(100, Number(p.packSize) || 4)),
          sizes: Array.isArray(p.sizes) ? p.sizes.slice(0, 30) : [],
          image: pImg,
          images: pImgs.slice(0, 40),
          title: (p.title && typeof p.title === 'object') ? p.title : { tr: String(p.title || ''), en: '', ru: '' },
          fabric: (p.fabric && typeof p.fabric === 'object') ? p.fabric : { tr: '', en: '', ru: '' },
          colors: cloudColors.slice(0, 30),
          order: i,
          updatedAt: Date.now()
        };
        await setDoc(doc(db, 'products', String(p.id)), prodDoc);
        lastRemoteProductsMap.set(String(p.id), prodDoc);
      })
    );

    for (const oldId of Array.from(lastRemoteProductIds)) {
      if (!currentIds.has(oldId)) {
        await deleteDoc(doc(db, 'products', oldId));
        lastRemoteProductsMap.delete(oldId);
      }
    }
    lastRemoteProductIds = currentIds;

    const nowTs = Date.now();
    await setDoc(doc(db, 'site_config', 'main'), {
      brandName: String(cfg.brandName || 'MELODY EXPORT').slice(0, 120),
      monogram: String(cfg.monogram || 'ME').slice(0, 10),
      logoDataUrl: logoSmall,
      instagramHandle: String(cfg.instagramHandle || 'melodyexport').slice(0, 100),
      whatsappNumber: String(cfg.whatsappNumber || '').slice(0, 40),
      telegramHandle: String(cfg.telegramHandle || '').slice(0, 100),
      emailDisplay: String(cfg.emailDisplay || '').slice(0, 254),
      uiTexts: cfg.uiTexts || { tr: {}, en: {}, ru: {} },
      categories: Array.isArray(payload.categories) ? payload.categories.slice(0, 40) : [],
      homeSections: cloudSections.slice(0, 30),
      productOrder: productOrder.slice(0, 500),
      updatedAt: nowTs,
      updatedBy: currentUser.email || ADMIN_EMAIL
    });
    lastAppliedUpdatedAt = nowTs;
    cloudLoaded = true;

    lastSyncState = 'saved';
    lastSyncMsg = 'Canlıya kaydedildi';
    notifyStatus();
    if (!queuedPayload && window.__MELODY_APP_HOOKS__ && window.__MELODY_APP_HOOKS__.toast) {
      window.__MELODY_APP_HOOKS__.toast('🟢 Canlıya kaydedildi');
    }
    return true;
  } catch (err) {
    console.error('Firestore save error:', err);
    lastSyncState = 'error';
    lastSyncMsg = 'Kayıt hatası: ' + (err && err.message ? err.message.slice(0, 80) : 'bilinmeyen');
    notifyStatus();
    if (window.__MELODY_APP_HOOKS__ && window.__MELODY_APP_HOOKS__.toast) {
      window.__MELODY_APP_HOOKS__.toast('Canlı kayıt hatası: tekrar deneyin.');
    }
    return false;
  } finally {
    isSyncing = false;
    if (queuedPayload) {
      const nextPayload = queuedPayload;
      queuedPayload = null;
      saveToCloudNow(nextPayload);
    } else {
      setTimeout(() => { suppressNextSnapshot = false; }, 1200);
    }
  }
}

function scheduleSave(payload) {
  if (!isOwnerUser(currentUser)) return;
  clearTimeout(saveTimer);
  lastSyncState = 'saving';
  lastSyncMsg = 'Canlıya kaydediliyor...';
  notifyStatus();
  saveTimer = setTimeout(() => {
    saveTimer = null;
    saveToCloudNow(payload);
  }, 350);
}

async function signInOwner() {
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    const code = err && err.code;
    if (code === 'auth/popup-blocked' || code === 'auth/popup-closed-by-user' || code === 'auth/operation-not-supported-in-this-environment') {
      await signInWithRedirect(auth, provider);
    } else {
      lastSyncState = 'error';
      lastSyncMsg = 'Giriş yapılamadı: ' + (err && err.message ? err.message.slice(0, 60) : '');
      notifyStatus();
    }
  }
}

async function signOutOwner() {
  await signOut(auth);
  lastSyncState = 'idle';
  lastSyncMsg = '';
  notifyStatus();
}

getRedirectResult(auth).catch((err) => {
  if (err) console.warn('Redirect sign-in error:', err);
});

onAuthStateChanged(auth, async (user) => {
  currentUser = user;
  if (user && !isOwnerUser(user)) {
    lastSyncState = 'error';
    lastSyncMsg = `Sadece ${ADMIN_EMAIL} düzenleyebilir.`;
    notifyStatus();
    return;
  }
  notifyStatus();
  if (isOwnerUser(user)) {
    try {
      const snap = await getDoc(doc(db, 'site_config', 'main'));
      if (!snap.exists() && window.__MELODY_APP_HOOKS__ && window.__MELODY_APP_HOOKS__.getPayload) {
        await saveToCloudNow(window.__MELODY_APP_HOOKS__.getPayload());
      }
    } catch (err) {
      console.warn('Initial cloud check failed:', err);
    }
  }
});

startPublicListeners();

window.__MELODY_CLOUD__ = {
  adminEmail: ADMIN_EMAIL,
  isOwner: () => isOwnerUser(currentUser),
  isCloudLoaded: () => cloudLoaded,
  getLastUpdatedAt: () => lastAppliedUpdatedAt,
  getUser: () => currentUser ? { email: currentUser.email, displayName: currentUser.displayName || '' } : null,
  getStatus: () => ({ state: lastSyncState, msg: lastSyncMsg }),
  signIn: signInOwner,
  signOut: signOutOwner,
  scheduleSave,
  saveNow: saveToCloudNow
};
