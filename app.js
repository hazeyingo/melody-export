/* ==========================================================================
   MELODY EXPORT — Exact TOTEME Multi-Page Storefront & Visual Editor
   3 Languages (TR · EN · RU) · Zero prices · Zero street address · Zero slogans
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'melody_export_toteme_v13';

  const LANG_NAMES = {
    tr: 'Türkçe (TR)',
    en: 'English (EN)',
    ru: 'Русский (RU)'
  };

  const WA_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.97 1.38-.51.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.36-5.15-4.56-.15-.2-1.23-1.64-1.23-3.12 0-1.49.78-2.22 1.05-2.52.27-.3.6-.38.8-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.08 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z"/></svg>';

  const COUNTRIES = [
    'Türkiye', 'Россия', 'Қазақстан', 'Azərbaycan', 'O\'zbekiston', 'Україна',
    'Deutschland', 'France', 'United Kingdom', 'Italia', 'Nederland', 'España',
    'België', 'Schweiz', 'Österreich', 'Polska', 'United Arab Emirates',
    'Saudi Arabia', 'Qatar', 'Kuwait', 'United States', 'Canada', 'Maroc', 'Ελλάδα'
  ];

  const DEFAULT_CATEGORIES = [
    {
      slug: 'new',
      tr: 'Yeni Gelenler',
      en: 'New In',
      ru: 'Новинки',
      subs: [
        { slug: 'new', tr: 'Tüm Yeni Gelenler', en: 'All New In', ru: 'Все новинки' },
        { slug: 'tops', tr: 'Tişört & Üst', en: 'Tees & Tops', ru: 'Футболки и верх' },
        { slug: 'bottoms', tr: 'Pantolon & Alt', en: 'Trousers & Bottoms', ru: 'Брюки и низ' },
        { slug: 'dresses', tr: 'Elbise', en: 'Dresses', ru: 'Платья' }
      ]
    },
    {
      slug: 'tops',
      tr: 'Tişört & Üst',
      en: 'Tees & Tops',
      ru: 'Футболки и верх',
      subs: [
        { slug: 'tops', tr: 'Tümü', en: 'All Tops', ru: 'Весь верх' },
        { slug: 'tops', q: 'Tişört', tr: 'Tişörtler', en: 'T-Shirts', ru: 'Футболки' },
        { slug: 'tops', q: 'Bluz', tr: 'Bluzlar', en: 'Blouses', ru: 'Блузы' },
        { slug: 'tops', q: 'Ceket', tr: 'Üst & Ceketler', en: 'Jackets & Layers', ru: 'Жакеты и верх' }
      ]
    },
    {
      slug: 'bottoms',
      tr: 'Pantolon & Alt',
      en: 'Trousers & Bottoms',
      ru: 'Брюки и низ',
      subs: [
        { slug: 'bottoms', tr: 'Tümü', en: 'All Bottoms', ru: 'Весь низ' },
        { slug: 'bottoms', q: 'Pantolon', tr: 'Pantolonlar', en: 'Trousers', ru: 'Брюки' },
        { slug: 'bottoms', q: 'Denim', tr: 'Denim & Etek-Şort', en: 'Denim & Skorts', ru: 'Деним и юбки-шорты' }
      ]
    },
    {
      slug: 'dresses',
      tr: 'Elbise',
      en: 'Dresses',
      ru: 'Платья',
      subs: [
        { slug: 'dresses', tr: 'Tüm Elbiseler', en: 'All Dresses', ru: 'Все платья' },
        { slug: 'dresses', q: 'Midi', tr: 'Midi Elbise', en: 'Midi Dresses', ru: 'Платья миди' }
      ]
    }
  ];

  const DEFAULT_CONFIG = {
    brandName: 'MELODY EXPORT',
    monogram: 'ME',
    logoDataUrl: '',
    instagramHandle: 'melodyexport',
    whatsappNumber: '+90 530 054 17 44',
    telegramHandle: '',
    emailDisplay: '',
    uiTexts: { tr: {}, en: {}, ru: {} },
    homeBlocks: {
      heroLeftTitle: { tr: 'Yeni Gelenler', en: 'New In', ru: 'Новинки' },
      heroLeftLink: { tr: 'Keşfet', en: 'Explore', ru: 'Смотреть' },
      heroLeftCat: 'new',
      heroLeftImg: './assets/peplum-set-khaki.jpg',

      heroRightTitle: { tr: 'Tişört & Üst', en: 'Tees & Tops', ru: 'Футболки и верх' },
      heroRightLink: { tr: 'Keşfet', en: 'Explore', ru: 'Смотреть' },
      heroRightCat: 'tops',
      heroRightImg: './assets/tee-black-chic.jpg',

      center1Title: { tr: 'Elbise', en: 'Dresses', ru: 'Платья' },
      center1Sub: { tr: 'Koleksiyon', en: 'Collection', ru: 'Коллекция' },
      center1Cat: 'dresses',
      center1Img: './assets/dress-ecru.jpg',

      midLeftTitle: { tr: 'Pantolon & Alt', en: 'Trousers & Bottoms', ru: 'Брюки и низ' },
      midLeftLink: { tr: 'Keşfet', en: 'Explore', ru: 'Смотреть' },
      midLeftCat: 'bottoms',
      midLeftImg: './assets/trousers-stone.jpg',

      midRightTitle: { tr: 'Tişört & Üst', en: 'Tees & Tops', ru: 'Футболки и верх' },
      midRightLink: { tr: 'Keşfet', en: 'Explore', ru: 'Смотреть' },
      midRightCat: 'tops',
      midRightImg: './assets/blouse-burgundy.jpg',

      center2Title: { tr: 'Pantolon & Alt', en: 'Trousers & Bottoms', ru: 'Брюки и низ' },
      center2Sub: { tr: 'Yeni Gelenler', en: 'New In', ru: 'Новинки' },
      center2Cat: 'bottoms',
      center2Img: './assets/crop-denim-skort.jpg'
    }
  };

  const DEFAULT_PRODUCTS = [
    {
      id: 'me-6y154006', sku: 'ME-6Y154006', category: 'tops', isNew: true, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
      image: './assets/tee-black-chic.jpg',
      title: {
        tr: 'Taş detaylı basic tişört',
        en: 'Crystal detail basic t-shirt',
        ru: 'Базовая футболка с кристаллами'
      },
      fabric: {
        tr: '%95 Pamuk, %5 Elastan',
        en: '95% Cotton, 5% Elastane',
        ru: '95% Хлопок, 5% Эластан'
      },
      colors: [
        { key: 'black', tr: 'Siyah', en: 'Black', ru: 'Чёрный', hex: '#181818', image: './assets/tee-black-chic.jpg' },
        { key: 'white', tr: 'Beyaz', en: 'White', ru: 'Белый', hex: '#F3F1EC', image: './assets/tee-black-chic.jpg' }
      ]
    },
    {
      id: 'me-6s029005', sku: 'ME-6S029005', category: 'bottoms', isNew: true, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
      image: './assets/crop-denim-skort.jpg',
      title: {
        tr: 'Kruvaze denim etek-şort',
        en: 'Wrap denim skort',
        ru: 'Джинсовая юбка-шорты с запахом'
      },
      fabric: {
        tr: '%100 Yıkamalı Pamuk Denim',
        en: '100% Washed Cotton Denim',
        ru: '100% Хлопковый деним'
      },
      colors: [
        { key: 'bluewash', tr: 'Blue Wash', en: 'Blue Wash', ru: 'Голубой деним', hex: '#5D7B9D', image: './assets/crop-denim-skort.jpg' },
        { key: 'ecru', tr: 'Ekru', en: 'Ecru', ru: 'Экрю', hex: '#E9E2D4', image: './assets/crop-denim-skort.jpg' }
      ]
    },
    {
      id: 'me-260642', sku: 'ME-260642', category: 'dresses', isNew: true, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
      image: './assets/dress-ecru.jpg',
      title: {
        tr: 'Drapeli ipek krep midi elbise',
        en: 'Draped silk-crepe midi dress',
        ru: 'Драпированное платье миди из шёлк-крепа'
      },
      fabric: {
        tr: '%65 Viskon İpek Krep, %35 Cupro',
        en: '65% Viscose Silk-Crepe, 35% Cupro',
        ru: '65% Вискозный шёлк-креп, 35% Купро'
      },
      colors: [
        { key: 'ecru', tr: 'Ekru', en: 'Ecru', ru: 'Экрю', hex: '#EFE8DB', image: './assets/dress-ecru.jpg' },
        { key: 'black', tr: 'Siyah', en: 'Black', ru: 'Чёрный', hex: '#181818', image: './assets/dress-ecru.jpg' }
      ]
    },
    {
      id: 'me-260377', sku: 'ME-260377', category: 'bottoms', isNew: true, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
      image: './assets/trousers-stone.jpg',
      title: {
        tr: 'Çift pileli geniş paça pantolon',
        en: 'Double-pleated wide trousers',
        ru: 'Широкие брюки с двойными защипами'
      },
      fabric: {
        tr: '%64 Krep, %32 Viskon, %4 Elastan',
        en: '64% Crepe, 32% Viscose, 4% Elastane',
        ru: '64% Креп, 32% Вискоза, 4% Эластан'
      },
      colors: [
        { key: 'stone', tr: 'Taş', en: 'Stone', ru: 'Каменный беж', hex: '#C6BAA7', image: './assets/trousers-stone.jpg' },
        { key: 'black', tr: 'Siyah', en: 'Black', ru: 'Чёрный', hex: '#181818', image: './assets/trousers-stone.jpg' }
      ]
    },
    {
      id: 'me-260411', sku: 'ME-260411', category: 'tops', isNew: true, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
      image: './assets/blouse-burgundy.jpg',
      title: {
        tr: 'Piliseli saten-modal bluz',
        en: 'Pleated satin-modal blouse',
        ru: 'Плиссированная блуза из сатин-модала'
      },
      fabric: {
        tr: '%80 Modal Saten, %20 İpek Karışım',
        en: '80% Modal Satin, 20% Silk Blend',
        ru: '80% Модал-сатин, 20% Шёлк'
      },
      colors: [
        { key: 'burgundy', tr: 'Bordo', en: 'Burgundy', ru: 'Бордовый', hex: '#63262F', image: './assets/blouse-burgundy.jpg' },
        { key: 'ecru', tr: 'Ekru', en: 'Ecru', ru: 'Экрю', hex: '#EFE8DB', image: './assets/blouse-burgundy.jpg' }
      ]
    },
    {
      id: 'me-260727', sku: 'ME-260727', category: 'tops', isNew: true, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
      image: './assets/peplum-set-khaki.jpg',
      title: {
        tr: 'Çizgili modal peplum ceket',
        en: 'Pinstripe modal peplum blazer',
        ru: 'Жакет-баска в полоску из модала'
      },
      fabric: {
        tr: '%68 Modal, %28 Viskon, %4 Elastan',
        en: '68% Modal, 28% Viscose, 4% Elastane',
        ru: '68% Модал, 28% Вискоза, 4% Эластан'
      },
      colors: [
        { key: 'khaki', tr: 'Haki', en: 'Khaki', ru: 'Хаки', hex: '#686A50', image: './assets/peplum-set-khaki.jpg' },
        { key: 'navy', tr: 'Lacivert', en: 'Navy', ru: 'Тёмно-синий', hex: '#232C3D', image: './assets/blazer-navy.jpg' }
      ]
    },
    {
      id: 'me-260726', sku: 'ME-260726', category: 'tops', isNew: false, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
      image: './assets/bomber-set-black.jpg',
      title: {
        tr: 'Çin kapama modal bomber ceket',
        en: 'Mandarin modal bomber jacket',
        ru: 'Бомбер из модала с воротником-стойкой'
      },
      fabric: {
        tr: '%74 Modal, %22 Polyester, %4 Elastan',
        en: '74% Modal, 22% Polyester, 4% Elastane',
        ru: '74% Модал, 22% Полиэстер, 4% Эластан'
      },
      colors: [
        { key: 'black', tr: 'Siyah', en: 'Black', ru: 'Чёрный', hex: '#181818', image: './assets/bomber-set-black.jpg' },
        { key: 'ecru', tr: 'Ekru', en: 'Ecru', ru: 'Экрю', hex: '#DDD3C4', image: './assets/bomber-set-ecru.jpg' }
      ]
    },
    {
      id: 'me-260729', sku: 'ME-260729', category: 'tops', isNew: false, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
      image: './assets/bomber-set-ecru.jpg',
      title: {
        tr: 'Fermuarlı modal örme bomber ceket',
        en: 'Zip-front modal knit bomber',
        ru: 'Трикотажный бомбер на молнии из модала'
      },
      fabric: {
        tr: '%78 Modal, %18 Pamuk, %4 Elastan',
        en: '78% Modal, 18% Cotton, 4% Elastane',
        ru: '78% Модал, 18% Хлопок, 4% Эластан'
      },
      colors: [
        { key: 'ecru', tr: 'Ekru', en: 'Ecru', ru: 'Экрю', hex: '#DDD3C4', image: './assets/bomber-set-ecru.jpg' },
        { key: 'black', tr: 'Siyah', en: 'Black', ru: 'Чёрный', hex: '#181818', image: './assets/bomber-set-black.jpg' }
      ]
    },
    {
      id: 'me-260519', sku: 'ME-260519', category: 'tops', isNew: false, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
      image: './assets/blazer-navy.jpg',
      title: {
        tr: 'Kruvaze yün karışımlı ceket',
        en: 'Double-breasted wool blazer',
        ru: 'Двубортный жакет из смесовой шерсти'
      },
      fabric: {
        tr: '%52 Yün, %44 Viskon, %4 Elastan',
        en: '52% Wool, 44% Viscose, 4% Elastane',
        ru: '52% Шерсть, 44% Вискоза, 4% Эластан'
      },
      colors: [
        { key: 'navy', tr: 'Lacivert', en: 'Navy', ru: 'Тёмно-синий', hex: '#232C3D', image: './assets/blazer-navy.jpg' },
        { key: 'khaki', tr: 'Haki', en: 'Khaki', ru: 'Хаки', hex: '#686A50', image: './assets/peplum-set-khaki.jpg' }
      ]
    }
  ];

  const I18N = {
    tr: {
      navCategories: 'Kategoriler',
      navNew: 'Yeni Gelenler',
      navContact: 'İletişim',
      editBtn: 'Düzenle',
      navSearch: 'Ara',
      searchPlaceholder: 'Model adı veya kodu ara...',
      viewLabel: 'Görünüm',
      filterLabel: 'Filtre',
      filterTitle: 'Filtre seçimi',
      filterCatLabel: 'Kategori',
      filterColorLabel: 'Renk',
      filterAllColors: 'Tümü',
      resetFilters: 'Filtreleri sıfırla',
      showItems: (n) => `${n} modeli göster`,
      noItems: 'Bu kategoride model bulunamadı.',
      backLabel: 'Geri',
      savedTitle: 'Kaydedilenler',
      noSaved: 'Kaydedilen model yok.',
      subscribedToast: 'Bültene kaydoldunuz.',
      sentToast: 'WhatsApp açılıyor...',
      joinMailing: 'Bültene katıl',
      subscribeBtn: 'Katıl',
      polTerms: 'Koşullar',
      polPrivacy: 'Gizlilik',
      regionLabel: 'Bölge',
      selectCountry: 'Bölge seçin',
      fName: 'Ad Soyad',
      fCompany: 'Firma / Butik',
      fEmail: 'E-posta',
      fPhone: 'Telefon / WhatsApp',
      fMessage: 'Mesaj / Model Kodları',
      fSubmit: 'WhatsApp ile Gönder',
      pack: 'Seri',
      pcs: 'Adet',
      sizesLabel: 'Beden Dağılımı',
      saveItem: 'Kaydet',
      savedItem: 'Kaydedildi',
      langSectionLabel: 'Dil',
      waMessageBtn: 'WhatsApp Mesaj',
      waProductBtn: 'WhatsApp ile Bilgi Al',
      moreColors: (n) => `+${n} Renk`,
      hideColors: 'Gizle'
    },
    en: {
      navCategories: 'Categories',
      navNew: 'New In',
      navContact: 'Contact',
      editBtn: 'Edit',
      navSearch: 'Search',
      searchPlaceholder: 'Type to search...',
      viewLabel: 'View',
      filterLabel: 'Filter',
      filterTitle: 'Filter selection',
      filterCatLabel: 'Category',
      filterColorLabel: 'Colour',
      filterAllColors: 'All',
      resetFilters: 'Reset all filters',
      showItems: (n) => `Show ${n} items`,
      noItems: 'No items found.',
      backLabel: 'Back',
      savedTitle: 'Saved items',
      noSaved: 'No saved items.',
      subscribedToast: 'Subscribed.',
      sentToast: 'Opening WhatsApp...',
      joinMailing: 'Join mailing list',
      subscribeBtn: 'Subscribe',
      polTerms: 'Terms',
      polPrivacy: 'Privacy',
      regionLabel: 'Region',
      selectCountry: 'Select region',
      fName: 'Full name',
      fCompany: 'Company / Boutique',
      fEmail: 'Email',
      fPhone: 'Phone / WhatsApp',
      fMessage: 'Message / Style codes',
      fSubmit: 'Send via WhatsApp',
      pack: 'Pack',
      pcs: 'Pcs',
      sizesLabel: 'Size Range',
      saveItem: 'Save',
      savedItem: 'Saved',
      langSectionLabel: 'Language',
      waMessageBtn: 'WhatsApp Message',
      waProductBtn: 'Inquire on WhatsApp',
      moreColors: (n) => `+${n} Colors`,
      hideColors: 'Less'
    },
    ru: {
      navCategories: 'Категории',
      navNew: 'Новинки',
      navContact: 'Контакты',
      editBtn: 'Редактор',
      navSearch: 'Поиск',
      searchPlaceholder: 'Поиск по названию или артикулу...',
      viewLabel: 'Вид',
      filterLabel: 'Фильтр',
      filterTitle: 'Фильтры',
      filterCatLabel: 'Категория',
      filterColorLabel: 'Цвет',
      filterAllColors: 'Все',
      resetFilters: 'Сбросить фильтры',
      showItems: (n) => `Показать модели (${n})`,
      noItems: 'В этой категории моделей не найдено.',
      backLabel: 'Назад',
      savedTitle: 'Избранное',
      noSaved: 'Нет сохранённых моделей.',
      subscribedToast: 'Вы подписались на рассылку.',
      sentToast: 'Открываем WhatsApp...',
      joinMailing: 'Подписаться на рассылку',
      subscribeBtn: 'Подписаться',
      polTerms: 'Условия',
      polPrivacy: 'Конфиденциальность',
      regionLabel: 'Регион',
      selectCountry: 'Выберите регион',
      fName: 'Имя и фамилия',
      fCompany: 'Компания / Бутик',
      fEmail: 'Эл. почта',
      fPhone: 'Телефон / WhatsApp',
      fMessage: 'Сообщение / Артикулы моделей',
      fSubmit: 'Отправить в WhatsApp',
      pack: 'Серия',
      pcs: 'шт.',
      sizesLabel: 'Размерный ряд',
      saveItem: 'Сохранить',
      savedItem: 'Сохранено',
      langSectionLabel: 'Язык',
      waMessageBtn: 'Написать в WhatsApp',
      waProductBtn: 'Узнать в WhatsApp',
      moreColors: (n) => `+${n} цвет.`,
      hideColors: 'Скрыть'
    }
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function safeGet(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } }
  function safeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }

  const IS_EDIT_SESSION = (() => {
    try {
      const p = new URLSearchParams(window.location.search);
      return p.get('duzenle') === '1' || p.get('edit') === '1';
    } catch { return false; }
  })();

  const canSeeHiddenProducts = () => IS_EDIT_SESSION && !document.body.classList.contains('is-customer-preview');
  const isProductVisible = (p) => Boolean(p && (canSeeHiddenProducts() || !p.hidden));
  const EYE_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';

  const IDB_NAME = 'melody_export_db_v1';
  const IDB_STORE = 'kv';
  function openIdb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { reject(new Error('No IndexedDB')); return; }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function idbGet(key) {
    try {
      const db = await openIdb();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch { return null; }
  }
  async function idbSet(key, val) {
    try {
      const db = await openIdb();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(val, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      });
    } catch { return false; }
  }
  async function idbDel(key) {
    try {
      const db = await openIdb();
      await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).delete(key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch {}
  }

  function mergeUiTexts(src) {
    return {
      tr: { ...((src && src.tr) || {}) },
      en: { ...((src && src.en) || {}) },
      ru: { ...((src && src.ru) || {}) }
    };
  }

  function normalizeStateObj(raw) {
    const sc = (raw && raw.config) || {};
    return {
      config: {
        ...clone(DEFAULT_CONFIG),
        ...sc,
        uiTexts: mergeUiTexts(sc.uiTexts),
        homeBlocks: { ...clone(DEFAULT_CONFIG.homeBlocks), ...(sc.homeBlocks || {}) }
      },
      categories: Array.isArray(raw && raw.categories) && raw.categories.length
        ? clone(raw.categories)
        : clone(DEFAULT_CATEGORIES),
      products: Array.isArray(raw && raw.products) ? clone(raw.products) : clone(DEFAULT_PRODUCTS)
    };
  }

  function loadInitial() {
    if (window.__MELODY_SAVED_STATE__) {
      return normalizeStateObj(window.__MELODY_SAVED_STATE__);
    }
    const localSaved = safeGet(STORAGE_KEY, null);
    if (localSaved && localSaved.config && Array.isArray(localSaved.products)) {
      return normalizeStateObj(localSaved);
    }
    return { config: clone(DEFAULT_CONFIG), categories: clone(DEFAULT_CATEGORIES), products: clone(DEFAULT_PRODUCTS) };
  }

  const init = loadInitial();
  const savedLang = safeGet('me_t_lang_v8', 'tr');
  const state = {
    lang: ['tr', 'en', 'ru'].includes(savedLang) ? savedLang : 'tr',
    country: safeGet('me_t_country_v8', 'Türkiye'),
    config: init.config,
    categories: init.categories,
    products: init.products,
    favorites: safeGet('me_t_fav_v8', []),
    route: { page: 'home', cat: (init.categories[0] && init.categories[0].slug) || 'new', q: '', productId: null },
    prevCategoryRoute: { cat: (init.categories[0] && init.categories[0].slug) || 'new', q: '' },
    gridCols: 4,
    filterColorKey: '',
    hoveredMegaSlug: (init.categories[0] && init.categories[0].slug) || 'new',
    pdpColorKey: '',
    cardColorMap: {},
    expandedColorsMap: {},
    editorTab: 'home',
    editingProductId: null
  };

  const t = (k) => {
    const custom = state.config.uiTexts && state.config.uiTexts[state.lang] && state.config.uiTexts[state.lang][k];
    if (typeof custom === 'string' && custom.trim() !== '') return custom;
    return I18N[state.lang][k] ?? I18N.tr[k] ?? k;
  };
  const loc = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.tr || obj.en || '';
  };

  const cleanHandle = (h) => String(h || '').replace(/^@+/, '').replace(/^https?:\/\/(www\.)?(instagram\.com|t\.me)\//i, '').replace(/\/.*$/, '').trim();
  const cleanDigits = (n) => String(n || '').replace(/[^\d]/g, '');
  const getIgUrl = () => `https://www.instagram.com/${cleanHandle(state.config.instagramHandle) || 'melodyexport'}/`;
  const getIgHandle = () => `@${cleanHandle(state.config.instagramHandle) || 'melodyexport'}`;
  const getWaUrl = (msg, allowFallback = false) => {
    const d = cleanDigits(state.config.whatsappNumber);
    if (d) return `https://wa.me/${d}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
    if (allowFallback) return `https://wa.me/${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
    return '';
  };
  const getGeneralWaUrl = () => {
    let msg = `Merhaba ${state.config.brandName}, koleksiyonunuz hakkında bilgi almak istiyorum.`;
    if (state.lang === 'en') msg = `Hello ${state.config.brandName}, I would like information about your collection.`;
    else if (state.lang === 'ru') msg = `Здравствуйте, ${state.config.brandName}! Хочу узнать подробнее о вашей коллекции.`;
    return getWaUrl(msg, true);
  };
  const getProductWaUrl = (p, colObj) => {
    const colName = colObj ? loc(colObj) : ((p.colors && p.colors[0]) ? loc(p.colors[0]) : '');
    let msg = '';
    if (state.lang === 'en') {
      msg = `Hello ${state.config.brandName}, I would like information about ${p.sku} - ${loc(p.title)}${colName ? ` (${colName})` : ''}.`;
    } else if (state.lang === 'ru') {
      msg = `Здравствуйте, ${state.config.brandName}! Хочу узнать подробнее о модели ${p.sku} - ${loc(p.title)}${colName ? ` (${colName})` : ''}.`;
    } else {
      msg = `Merhaba ${state.config.brandName}, ${p.sku} - ${loc(p.title)}${colName ? ` (${colName})` : ''} modeli hakkında bilgi almak istiyorum.`;
    }
    return getWaUrl(msg, true);
  };
  const getTgUrl = () => {
    const h = cleanHandle(state.config.telegramHandle);
    return h ? `https://t.me/${h}` : '';
  };

  function closeLangDropdowns(exceptEl) {
    document.querySelectorAll('[data-lang-dropdown].is-open').forEach((dd) => {
      if (dd === exceptEl) return;
      dd.classList.remove('is-open');
      const trig = dd.querySelector('[data-lang-trigger]');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    });
  }

  function ensureProductImages(p) {
    if (!p) return [];
    const list = [];
    if (Array.isArray(p.images)) {
      p.images.forEach((u) => {
        if (typeof u === 'string' && u.trim() && !list.includes(u)) list.push(u);
      });
    }
    if (typeof p.image === 'string' && p.image.trim() && !list.includes(p.image)) {
      list.unshift(p.image);
    }
    p.images = list;
    if (list.length) p.image = list[0];
    return list;
  }

  function ensureColorImages(col, fallbackImg) {
    if (!col) return [];
    const list = [];
    if (Array.isArray(col.images)) {
      col.images.forEach((u) => {
        if (typeof u === 'string' && u.trim() && !list.includes(u)) list.push(u);
      });
    }
    if (typeof col.image === 'string' && col.image.trim() && !list.includes(col.image)) {
      list.unshift(col.image);
    }
    if (!list.length && typeof fallbackImg === 'string' && fallbackImg.trim()) {
      list.push(fallbackImg);
    }
    col.images = list;
    if (list.length) col.image = list[0];
    return list;
  }

  function getProductImages(p, selCol) {
    const isSingleColor = !p || !Array.isArray(p.colors) || p.colors.length <= 1;
    if (isSingleColor) {
      const merged = [];
      ensureProductImages(p).forEach((u) => { if (!merged.includes(u)) merged.push(u); });
      if (selCol) {
        ensureColorImages(selCol, p && p.image).forEach((u) => { if (!merged.includes(u)) merged.push(u); });
      }
      return merged.length ? merged : ensureProductImages(p);
    }
    if (selCol) {
      const colImgs = ensureColorImages(selCol, p && p.image);
      if (colImgs.length) return colImgs;
    }
    return ensureProductImages(p);
  }

  function renderColorThumbRow(p, selectedKey, scope) {
    const colors = Array.isArray(p && p.colors) ? p.colors : [];
    if (colors.length <= 1) return '';
    const mapKey = `${scope}:${p.id}`;
    const isExpanded = !!state.expandedColorsMap[mapKey];
    const maxVisible = isExpanded ? colors.length : 4;
    const shown = colors.slice(0, maxVisible);
    const remaining = colors.length - shown.length;
    const labelMore = typeof t('moreColors') === 'function' ? t('moreColors')(remaining) : `+${remaining} Renk`;
    const labelHide = t('hideColors') || 'Gizle';
    return `
      <div class="color-thumb-row ${scope === 'pdp' ? 'color-thumb-row--pdp' : ''}" data-color-row="${esc(mapKey)}" data-stop-route>
        <div class="color-thumb-row__list">
          ${shown.map((c) => {
            const active = c.key === selectedKey;
            const thumbSrc = c.image || p.image;
            const dataAttr = scope === 'pdp'
              ? `data-pdp-col="${esc(c.key)}"`
              : `data-card-col="${esc(c.key)}" data-card-prod="${esc(p.id)}"`;
            return `
              <button type="button" class="color-thumb-btn ${active ? 'is-selected' : ''}" ${dataAttr} title="${esc(loc(c))}" aria-label="${esc(loc(c))}" aria-pressed="${active ? 'true' : 'false'}">
                <img src="${thumbSrc}" alt="${esc(loc(c))}" loading="lazy" />
              </button>
            `;
          }).join('')}
        </div>
        ${colors.length > 4 ? `
          <button type="button" class="color-thumb-more" data-toggle-more-colors="${esc(mapKey)}">${esc(isExpanded ? labelHide : labelMore)}</button>
        ` : ''}
      </div>
    `;
  }

  function moveProduct(productId, dir, visibleIds) {
    const arr = state.products;
    const fromIdx = arr.findIndex((x) => x.id === productId);
    if (fromIdx < 0) return false;
    let toIdx = fromIdx + dir;
    if (Array.isArray(visibleIds) && visibleIds.length) {
      const vIdx = visibleIds.indexOf(productId);
      const nIdx = vIdx + dir;
      if (vIdx < 0 || nIdx < 0 || nIdx >= visibleIds.length) return false;
      const neighborId = visibleIds[nIdx];
      toIdx = arr.findIndex((x) => x.id === neighborId);
    }
    if (toIdx < 0 || toIdx >= arr.length || toIdx === fromIdx) return false;
    const tmp = arr[fromIdx];
    arr[fromIdx] = arr[toIdx];
    arr[toIdx] = tmp;
    saveAll();
    return true;
  }

  function saveAll() {
    const payload = {
      config: state.config,
      categories: state.categories,
      products: state.products,
      updatedAt: Date.now()
    };
    const lsOk = safeSet(STORAGE_KEY, payload);
    idbSet(STORAGE_KEY, payload).then((idbOk) => {
      if (!lsOk && !idbOk && !(window.__MELODY_CLOUD__ && window.__MELODY_CLOUD__.isOwner())) {
        showToast('Kayıt alanı dolu. Yedek sekmesinden HTML yedeğini indir.');
      }
    });
    if (window.__MELODY_CLOUD__ && window.__MELODY_CLOUD__.isOwner()) {
      window.__MELODY_CLOUD__.scheduleSave(payload);
    }
    safeSet('me_t_lang_v8', state.lang);
    safeSet('me_t_country_v8', state.country);
    safeSet('me_t_fav_v8', state.favorites);
  }

  function setLanguage(lang) {
    if (!['tr', 'en', 'ru'].includes(lang)) return;
    state.lang = lang;
    document.documentElement.lang = lang;
    closeLangDropdowns();
    saveAll();
    refreshActiveView();
    if (document.getElementById('megaMenu').classList.contains('is-open')) renderMegaMenu();
    if (document.getElementById('filterDrawer').classList.contains('is-open')) renderFilterDrawer();
    if (document.getElementById('favoritesDrawer').classList.contains('is-open')) renderFavoritesBody();
    if (document.getElementById('mobileMenuDrawer').classList.contains('is-open')) renderMobileMenuBody();
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  function resizeImageFile(file, maxW = 720, quality = 0.74) {
    if (window.__MELODY_MEDIA__ && window.__MELODY_MEDIA__.decodeFile) {
      return window.__MELODY_MEDIA__.decodeFile(file, maxW, quality);
    }
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          let w = img.width, h = img.height;
          if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
          const cv = document.createElement('canvas');
          cv.width = w; cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          resolve(cv.toDataURL(file.type === 'image/png' && maxW <= 400 ? 'image/png' : 'image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = r.result;
      };
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  /* ==================== OVERLAYS & MEGA MENU ==================== */
  function closeMegaMenu() {
    document.getElementById('megaMenu').classList.remove('is-open');
    document.getElementById('megaBackdrop').classList.remove('is-open');
    document.getElementById('siteHeader').classList.remove('menu-open');
    document.getElementById('megaMenuTrigger').setAttribute('aria-expanded', 'false');
    document.getElementById('searchOverlay').classList.remove('is-open');
  }

  function openMegaMenu() {
    closeLangDropdowns();
    closeAllDrawers();
    document.getElementById('searchOverlay').classList.remove('is-open');
    renderMegaMenu();
    document.getElementById('megaMenu').classList.add('is-open');
    document.getElementById('megaBackdrop').classList.add('is-open');
    document.getElementById('siteHeader').classList.add('menu-open');
    document.getElementById('megaMenuTrigger').setAttribute('aria-expanded', 'true');
  }

  function toggleMegaMenu() {
    if (document.getElementById('megaMenu').classList.contains('is-open')) closeMegaMenu();
    else openMegaMenu();
  }

  function closeAllDrawers() {
    closeLangDropdowns();
    document.getElementById('drawerBackdrop').classList.remove('is-open');
    document.querySelectorAll('.drawer, .modal').forEach((el) => el.classList.remove('is-open'));
    document.body.style.overflow = '';
  }

  function openDrawer(id) {
    closeLangDropdowns();
    closeMegaMenu();
    closeAllDrawers();
    document.getElementById('drawerBackdrop').classList.add('is-open');
    document.getElementById(id).classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function renderMegaMenu() {
    const primaryCol = document.getElementById('megaPrimaryCol');
    const subCol = document.getElementById('megaSubCol');
    const promos = document.getElementById('megaPromos');

    primaryCol.innerHTML = state.categories.map((cat) => `
      <button type="button" class="mega-item ${cat.slug === state.hoveredMegaSlug ? 'is-hovered' : ''}" data-mega-cat="${esc(cat.slug)}">
        <span>${esc(loc(cat))}</span>
        <span class="mega-item__chev">›</span>
      </button>
    `).join('');

    const activeCat = state.categories.find((c) => c.slug === state.hoveredMegaSlug) || state.categories[0];
    subCol.innerHTML = ((activeCat && activeCat.subs) || []).map((sub) => `
      <button type="button" class="mega-item" data-mega-sub="${esc(sub.slug)}" data-mega-q="${esc(sub.q || '')}">
        <span>${esc(loc(sub))}</span>
      </button>
    `).join('');

    const hb = state.config.homeBlocks;
    promos.innerHTML = `
      <button type="button" class="mega-promo-card" data-mega-sub="${hb.heroRightCat}">
        <div class="mega-promo-card__img"><img src="${hb.heroRightImg}" alt="${esc(loc(hb.heroRightTitle))}" /></div>
        <span class="mega-promo-card__label">${esc(loc(hb.heroRightTitle))}</span>
      </button>
      <button type="button" class="mega-promo-card" data-mega-sub="${hb.heroLeftCat}">
        <div class="mega-promo-card__img"><img src="${hb.heroLeftImg}" alt="${esc(loc(hb.heroLeftTitle))}" /></div>
        <span class="mega-promo-card__label">${esc(loc(hb.heroLeftTitle))}</span>
      </button>
    `;

    primaryCol.querySelectorAll('[data-mega-cat]').forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        state.hoveredMegaSlug = btn.dataset.megaCat;
        renderMegaMenu();
      });
      btn.addEventListener('click', () => {
        closeMegaMenu();
        navigateToCategory(btn.dataset.megaCat, '');
      });
    });

    document.querySelectorAll('[data-mega-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeMegaMenu();
        navigateToCategory(btn.dataset.megaSub, btn.dataset.megaQ || '');
      });
    });
  }

  /* ==================== MULTI-PAGE NAVIGATION ==================== */
  function syncHeaderMode() {
    const hd = document.getElementById('siteHeader');
    if (state.route.page === 'home' && window.scrollY < 40) hd.classList.remove('is-solid');
    else hd.classList.add('is-solid');
    hd.classList.remove('is-hidden-scroll');
  }

  function showPage(pageName) {
    document.querySelectorAll('.page-view').forEach((el) => el.classList.remove('is-active'));
    document.getElementById(`page-${pageName}`).classList.add('is-active');
    window.scrollTo({ top: 0, behavior: 'instant' });
    syncHeaderMode();
  }

  function navigateHome() {
    state.route = { page: 'home', cat: 'new', q: '', productId: null };
    try { history.replaceState(null, '', '#/'); } catch {}
    renderHome();
    showPage('home');
  }

  function navigateToCategory(slug = 'new', q = '') {
    state.route = { page: 'category', cat: slug, q, productId: null };
    state.prevCategoryRoute = { cat: slug, q };
    state.filterColorKey = '';
    try { history.replaceState(null, '', `#/kategori/${slug}`); } catch {}
    renderCategoryPage();
    showPage('category');
  }

  function navigateToProduct(productId) {
    const p = state.products.find((x) => x.id === productId);
    if (!p) return;
    state.route = { page: 'product', cat: p.category, q: '', productId };
    const preferred = state.cardColorMap[productId];
    const hasPref = preferred && (p.colors || []).some((c) => c.key === preferred);
    state.pdpColorKey = hasPref ? preferred : ((p.colors && p.colors[0]) ? p.colors[0].key : 'default');
    try { history.replaceState(null, '', `#/urun/${productId}`); } catch {}
    renderProductPage();
    showPage('product');
  }

  function navigateToContact() {
    state.route = { page: 'contact', cat: 'new', q: '', productId: null };
    try { history.replaceState(null, '', '#/iletisim'); } catch {}
    renderContactPage();
    showPage('contact');
  }

  /* ==================== RENDERERS ==================== */
  function renderBrandAndChrome() {
    const c = state.config;
    document.documentElement.lang = state.lang;
    document.title = c.brandName;
    document.getElementById('brandWordmark').textContent = c.brandName;
    document.getElementById('footerBrandCopy').textContent = c.brandName;
    document.getElementById('mobileBrandTitle').textContent = c.brandName;
    document.getElementById('footerMonogram').textContent = c.monogram || c.brandName.slice(0, 2).toUpperCase();

    const logoWrap = document.getElementById('brandLogoWrap');
    const logoImg = document.getElementById('brandLogoImg');
    if (c.logoDataUrl) {
      logoImg.src = c.logoDataUrl;
      logoWrap.classList.add('has-logo');
    } else {
      logoImg.removeAttribute('src');
      logoWrap.classList.remove('has-logo');
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const active = btn.dataset.setLang === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-current-lang-label]').forEach((el) => {
      el.textContent = state.lang.toUpperCase();
    });
    document.querySelectorAll('[data-current-lang-full]').forEach((el) => {
      el.textContent = LANG_NAMES[state.lang] || state.lang.toUpperCase();
    });

    document.getElementById('currentCountryLabel').textContent = state.country;
    document.getElementById('globalSearchInput').placeholder = t('searchPlaceholder');

    const generalWa = getGeneralWaUrl();
    const hdWa = document.getElementById('headerWaLink');
    if (hdWa) hdWa.href = generalWa;

    const tgUrl = getTgUrl();
    const contactCol = [
      `<button type="button" data-route-page="contact">${esc(t('navContact'))}</button>`,
      `<a href="${generalWa}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`
    ];
    if (c.emailDisplay) contactCol.push(`<a href="mailto:${esc(c.emailDisplay)}">${esc(c.emailDisplay)}</a>`);
    document.getElementById('footerColContact').innerHTML = contactCol.join('');

    const quickBtn = document.getElementById('hdQuickCatBtn');
    if (quickBtn && state.categories[0]) {
      quickBtn.dataset.routeCat = state.categories[0].slug;
      const customQuick = c.uiTexts && c.uiTexts[state.lang] && c.uiTexts[state.lang].navNew;
      quickBtn.textContent = (typeof customQuick === 'string' && customQuick.trim()) ? customQuick : loc(state.categories[0]);
    }

    document.getElementById('footerColCats').innerHTML = state.categories.map((cat) => `
      <button type="button" data-route-cat="${esc(cat.slug)}">${esc(loc(cat))}</button>
    `).join('');

    const socialCol = [`<a href="${getIgUrl()}" target="_blank" rel="noopener noreferrer">Instagram (${esc(getIgHandle())})</a>`];
    if (tgUrl) socialCol.push(`<a href="${tgUrl}" target="_blank" rel="noopener noreferrer">Telegram</a>`);
    document.getElementById('footerColSocial').innerHTML = socialCol.join('');
  }

  function ensureHomeSections(cfg) {
    if (!cfg) return [];
    if (Array.isArray(cfg.homeSections) && cfg.homeSections.length) {
      return cfg.homeSections;
    }
    const hb = cfg.homeBlocks || clone(DEFAULT_CONFIG.homeBlocks);
    cfg.homeSections = [
      {
        id: 'hs-new',
        cat: hb.heroLeftCat || 'new',
        img: hb.heroLeftImg || './assets/peplum-set-khaki.jpg',
        title: clone(hb.heroLeftTitle || { tr: 'Yeni Gelenler', en: 'New In', ru: 'Новинки' }),
        link: clone(hb.heroLeftLink || { tr: 'Keşfet', en: 'Explore', ru: 'Смотреть' }),
        visible: true
      },
      {
        id: 'hs-tops',
        cat: hb.heroRightCat || 'tops',
        img: hb.heroRightImg || './assets/tee-black-chic.jpg',
        title: clone(hb.heroRightTitle || { tr: 'Üst Giyim', en: 'Tops', ru: 'Верх' }),
        link: clone(hb.heroRightLink || { tr: 'Keşfet', en: 'Explore', ru: 'Смотреть' }),
        visible: true
      },
      {
        id: 'hs-dresses',
        cat: hb.center1Cat || 'dresses',
        img: hb.center1Img || './assets/dress-ecru.jpg',
        title: clone(hb.center1Title || { tr: 'Elbise', en: 'Dresses', ru: 'Платья' }),
        link: clone(hb.center1Sub || { tr: 'Keşfet', en: 'Explore', ru: 'Смотреть' }),
        visible: true
      },
      {
        id: 'hs-bottoms',
        cat: hb.midLeftCat || 'bottoms',
        img: hb.midLeftImg || './assets/trousers-stone.jpg',
        title: clone(hb.midLeftTitle || { tr: 'Alt Giyim', en: 'Bottoms', ru: 'Низ' }),
        link: clone(hb.midLeftLink || { tr: 'Keşfet', en: 'Explore', ru: 'Смотреть' }),
        visible: true
      }
    ];
    return cfg.homeSections;
  }

  function renderHome() {
    const stack = document.getElementById('homeSectionsStack');
    if (!stack) return;
    const allSections = ensureHomeSections(state.config);
    const visible = allSections.filter((s) => s && s.visible !== false);

    if (!visible.length) {
      stack.innerHTML = `
        <div class="home-empty-state">
          <p>Ana sayfada görünür bölüm yok.</p>
          <button type="button" class="t-btn" data-editor-only id="homeEmptyAddBtn">+ Bölüm Ekle</button>
        </div>
      `;
      const addBtn = document.getElementById('homeEmptyAddBtn');
      if (addBtn) addBtn.addEventListener('click', () => openEditor('home'));
      return;
    }

    stack.innerHTML = visible.map((sec, idx) => `
      <section class="toteme-full-hero" role="button" tabindex="0" data-route-cat="${esc(sec.cat)}">
        <img src="${sec.img}" alt="${esc(loc(sec.title))}" />
        <div class="onpage-reorder-bar onpage-reorder-bar--hero" data-editor-only data-stop-route>
          <button type="button" class="onpage-reorder-btn" data-hs-move="${esc(sec.id)}" data-move-dir="-1" ${idx === 0 ? 'disabled' : ''} title="Yukarı taşı" aria-label="Yukarı taşı">↑</button>
          <button type="button" class="onpage-reorder-btn" data-hs-move="${esc(sec.id)}" data-move-dir="1" ${idx === visible.length - 1 ? 'disabled' : ''} title="Aşağı taşı" aria-label="Aşağı taşı">↓</button>
        </div>
        <label class="onpage-photo-badge onpage-photo-badge--hero" data-editor-only data-stop-route>
          📷 Fotoğraf Yükle
          <input type="file" accept="image/*" data-direct-hs-img="${esc(sec.id)}" />
        </label>
        <div class="toteme-split__veil"></div>
        <div class="toteme-split__caption toteme-full-hero__caption">
          <h2 class="toteme-split__title toteme-full-hero__title">${esc(loc(sec.title))}</h2>
          <span class="toteme-split__link">${esc(loc(sec.link))}</span>
        </div>
      </section>
    `).join('');
  }

  function getCategoryProducts() {
    return state.products.filter((p) => {
      if (!isProductVisible(p)) return false;
      if (state.route.cat === 'new') {
        if (!p.isNew) return false;
      } else if (state.route.cat && p.category !== state.route.cat) {
        return false;
      }
      if (state.route.q) {
        const hay = `${p.sku} ${p.title.tr} ${p.title.en} ${p.title.ru || ''} ${p.fabric.tr}`.toLowerCase();
        if (!hay.includes(state.route.q.toLowerCase())) return false;
      }
      if (state.filterColorKey) {
        if (!(p.colors || []).some((c) => c.key === state.filterColorKey)) return false;
      }
      return true;
    });
  }

  function getSubLabelForQuery(catObj, q) {
    if (!q || !catObj) return '';
    const sub = (catObj.subs || []).find((s) => s.q === q);
    return sub ? loc(sub) : q;
  }

  function renderCategoryPage() {
    const catObj = state.categories.find((c) => c.slug === state.route.cat) || state.categories[0] || { slug: 'new', tr: 'Koleksiyon', en: 'Collection', ru: 'Коллекция', subs: [] };
    const subLabel = getSubLabelForQuery(catObj, state.route.q);

    document.getElementById('catBreadcrumb').innerHTML = `
      <button type="button" data-route-home>${esc(state.config.brandName)}</button>
      <span class="cat-dot"></span>
      <span>${esc(loc(catObj))}${subLabel ? ` · ${esc(subLabel)}` : ''}</span>
    `;

    document.getElementById('catSubnav').innerHTML = state.categories.map((c) => `
      <button type="button" class="${c.slug === state.route.cat && !state.route.q ? 'is-active' : ''}" data-route-cat="${esc(c.slug)}">${esc(loc(c))}</button>
    `).join('');

    const catEdBar = document.getElementById('catEditorBar');
    if (catEdBar) {
      catEdBar.innerHTML = `
        <button type="button" class="cat-editor-btn" id="catQuickAddProdBtn">+ Yeni Ürün & Fotoğraf Yükle</button>
        <button type="button" class="cat-editor-btn" id="catQuickEditMenusBtn">✎ Menüleri Düzenle</button>
        <button type="button" class="cat-editor-btn" id="catQuickEditTextsBtn">✎ Yazıları Düzenle</button>
      `;
      document.getElementById('catQuickAddProdBtn').addEventListener('click', () => {
        state.editingProductId = '__NEW__';
        openEditor('products');
      });
      document.getElementById('catQuickEditMenusBtn').addEventListener('click', () => openEditor('menus'));
      document.getElementById('catQuickEditTextsBtn').addEventListener('click', () => openEditor('texts'));
    }

    const grid = document.getElementById('categoryGrid');
    grid.className = `toteme-grid toteme-grid--${state.gridCols}`;
    document.querySelectorAll('#viewToggle button').forEach((b) => {
      b.classList.toggle('is-active', Number(b.dataset.cols) === state.gridCols);
    });

    const items = getCategoryProducts();
    if (!items.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px 16px;color:var(--ink-muted);">${esc(t('noItems'))}</div>`;
      return;
    }

    grid.innerHTML = items.map((p, idx) => {
      const colors = Array.isArray(p.colors) ? p.colors : [];
      const savedKey = state.cardColorMap[p.id];
      const selColObj = colors.find((c) => c.key === savedKey) || colors[0] || null;
      const waHref = getProductWaUrl(p, selColObj);
      const imgs = getProductImages(p, selColObj);
      const cardImg = (selColObj && selColObj.image) || imgs[0] || p.image;
      return `
        <article class="t-card${p.hidden ? ' is-hidden-prod' : ''}" data-open-product="${esc(p.id)}">
          <div class="t-card__media">
            <img src="${cardImg}" alt="${esc(loc(p.title))}" />
            ${p.hidden ? `<span class="t-card__hidden-badge" data-editor-only>Gizli</span>` : ''}
            ${imgs.length > 1 ? `<span class="t-card__count">${imgs.length}</span>` : ''}
            <div class="onpage-reorder-bar" data-editor-only data-stop-route>
              <button type="button" class="onpage-reorder-btn" data-card-move="${esc(p.id)}" data-move-dir="-1" ${idx === 0 ? 'disabled' : ''} aria-label="Sola taşı" title="Öne taşı">←</button>
              <button type="button" class="onpage-reorder-btn" data-card-move="${esc(p.id)}" data-move-dir="1" ${idx === items.length - 1 ? 'disabled' : ''} aria-label="Sağa taşı" title="Arkaya taşı">→</button>
              <button type="button" class="onpage-reorder-btn onpage-hide-btn${p.hidden ? ' is-hidden' : ''}" data-card-hide="${esc(p.id)}" aria-label="${p.hidden ? 'Modeli göster' : 'Modeli gizle'}" title="${p.hidden ? 'Sitede göster' : 'Siteden gizle'}">${p.hidden ? EYE_OFF_ICON_SVG : EYE_ICON_SVG}</button>
            </div>
            <label class="onpage-photo-badge onpage-photo-badge--sm" data-editor-only data-stop-route>
              📷 Resim Ekle
              <input type="file" accept="image/*" multiple data-direct-prod-img="${esc(p.id)}" />
            </label>
          </div>
          ${renderColorThumbRow(p, selColObj ? selColObj.key : '', 'card')}
          <div class="t-card__info">
            <div class="t-card__title">${esc(loc(p.title))}</div>
            <div class="t-card__meta">1 ${esc(t('pack'))} (${p.packSize} ${esc(t('pcs'))})</div>
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="t-card__wa-btn" data-wa-btn>
              ${WA_ICON_SVG}
              <span>${esc(t('waMessageBtn'))}</span>
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderFilterDrawer() {
    const colorMap = new Map();
    state.products.forEach((p) => {
      (p.colors || []).forEach((c) => {
        if (!colorMap.has(c.key)) colorMap.set(c.key, c);
      });
    });
    const uniqueColors = Array.from(colorMap.values());
    const itemsCount = getCategoryProducts().length;

    document.getElementById('filterDrawerBody').innerHTML = `
      <div class="f-group">
        <div class="f-group__title">${esc(t('filterCatLabel'))}</div>
        <div class="f-options">
          ${state.categories.map((c) => `<button type="button" class="f-chip ${state.route.cat === c.slug ? 'is-active' : ''}" data-f-cat="${esc(c.slug)}">${esc(loc(c))}</button>`).join('')}
        </div>
      </div>
      <div class="f-group">
        <div class="f-group__title">${esc(t('filterColorLabel'))}</div>
        <div class="f-options">
          <button type="button" class="f-chip ${!state.filterColorKey ? 'is-active' : ''}" data-f-color="">${esc(t('filterAllColors'))}</button>
          ${uniqueColors.map((col) => `<button type="button" class="f-chip ${state.filterColorKey === col.key ? 'is-active' : ''}" data-f-color="${esc(col.key)}">${esc(loc(col))}</button>`).join('')}
        </div>
      </div>
    `;
    document.getElementById('applyFilterBtn').textContent = I18N[state.lang].showItems(itemsCount);

    document.querySelectorAll('[data-f-cat]').forEach((b) => b.addEventListener('click', () => {
      state.route.cat = b.dataset.fCat;
      state.route.q = '';
      renderCategoryPage();
      renderFilterDrawer();
    }));
    document.querySelectorAll('[data-f-color]').forEach((b) => b.addEventListener('click', () => {
      state.filterColorKey = b.dataset.fColor;
      renderCategoryPage();
      renderFilterDrawer();
    }));
  }

  function renderProductPage() {
    const p = state.products.find((x) => x.id === state.route.productId);
    if (!p) { navigateToCategory('new'); return; }
    const colors = (p.colors && p.colors.length) ? p.colors : [{ key: 'default', tr: 'Standart', en: 'Standard', ru: 'Стандарт', hex: '#181818', image: p.image }];
    const selCol = colors.find((c) => c.key === state.pdpColorKey) || colors[0];
    const galleryImgs = getProductImages(p, selCol);
    const hasMulti = galleryImgs.length > 1;
    const isFav = state.favorites.includes(p.id);
    const prodWaUrl = getProductWaUrl(p, selCol);

    document.getElementById('pdpTopSku').textContent = '';
    document.getElementById('pdpLayout').innerHTML = `
      <div class="pdp-gallery">
        <div class="pdp-carousel-wrap">
          <div class="pdp-carousel" id="pdpCarousel" aria-label="${esc(loc(p.title))}">
            ${galleryImgs.map((src, idx) => `
              <div class="pdp-gallery__frame pdp-carousel__slide" data-slide-idx="${idx}">
                <img src="${src}" alt="${esc(loc(p.title))} ${idx + 1}" />
              </div>
            `).join('')}
          </div>
          ${hasMulti ? `
            <button type="button" class="pdp-carousel__arrow pdp-carousel__arrow--prev" id="pdpPrevBtn" aria-label="Önceki">‹</button>
            <button type="button" class="pdp-carousel__arrow pdp-carousel__arrow--next" id="pdpNextBtn" aria-label="Sonraki">›</button>
            <div class="pdp-carousel__counter" id="pdpSlideCounter">1 / ${galleryImgs.length}</div>
            <div class="pdp-carousel__dots" id="pdpSlideDots">
              ${galleryImgs.map((_, idx) => `<button type="button" class="pdp-carousel__dot ${idx === 0 ? 'is-active' : ''}" data-slide-go="${idx}" aria-label="${idx + 1}"></button>`).join('')}
            </div>
          ` : ''}
        </div>
        ${colors.length > 1 ? renderColorThumbRow(p, selCol.key, 'pdp') : ''}
        <div class="onpage-pdp-bar" data-editor-only>
          <label class="onpage-pdp-upload">
            📷 Fotoğraf Ekle (Çoklu)
            <input type="file" accept="image/*" multiple id="pdpDirectImgInput" />
          </label>
          <label class="onpage-pdp-upload">
            🎨 Renk Fotoğrafı Ekle
            <input type="file" accept="image/*" multiple id="pdpDirectColorInput" />
          </label>
          <button type="button" class="onpage-pdp-editbtn" id="pdpDirectEditBtn">✎ Bilgileri Düzenle</button>
        </div>
      </div>
      <div class="pdp-sidebar">
        <div>
          <h1 class="pdp-title">${esc(loc(p.title))}</h1>
        </div>

        <div>
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:10px;">${esc(t('sizesLabel'))} · 1 ${esc(t('pack'))} (${p.packSize} ${esc(t('pcs'))})</div>
          <div class="pdp-sizes">
            ${(p.sizes || []).map((s) => `<span class="pdp-size-chip">${esc(s)}</span>`).join('')}
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <a href="${prodWaUrl}" target="_blank" rel="noopener noreferrer" class="t-btn" data-wa-btn>${WA_ICON_SVG}<span>${esc(t('waProductBtn'))}</span></a>
          <button type="button" class="t-btn t-btn--outline" id="pdpFavBtn">${esc(isFav ? t('savedItem') : t('saveItem'))}</button>
          <a href="${getIgUrl()}" target="_blank" rel="noopener noreferrer" class="t-btn t-btn--outline">Instagram (${esc(getIgHandle())})</a>
        </div>

        <div class="pdp-details">
          <div>${esc(loc(p.fabric))}</div>
          <div>1 ${esc(t('pack'))} = ${p.packSize} ${esc(t('pcs'))} (${(p.sizes || []).join(', ')})</div>
        </div>
      </div>
    `;

    const carousel = document.getElementById('pdpCarousel');
    let activeSlideIdx = 0;
    const syncSlideUI = (idx) => {
      activeSlideIdx = Math.max(0, Math.min(galleryImgs.length - 1, idx));
      const ctr = document.getElementById('pdpSlideCounter');
      if (ctr) ctr.textContent = `${activeSlideIdx + 1} / ${galleryImgs.length}`;
      document.querySelectorAll('#pdpSlideDots [data-slide-go]').forEach((d) => {
        d.classList.toggle('is-active', Number(d.dataset.slideGo) === activeSlideIdx);
      });
    };
    const goToSlide = (idx) => {
      const target = Math.max(0, Math.min(galleryImgs.length - 1, idx));
      carousel.scrollTo({ left: target * carousel.clientWidth, behavior: 'smooth' });
      syncSlideUI(target);
    };
    if (carousel) {
      let scrollTimer;
      carousel.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const w = carousel.clientWidth || 1;
          syncSlideUI(Math.round(carousel.scrollLeft / w));
        }, 40);
      }, { passive: true });
      carousel.querySelectorAll('.pdp-carousel__slide').forEach((slide) => {
        slide.addEventListener('click', () => slide.classList.toggle('is-zoomed'));
      });
    }
    const prevBtn = document.getElementById('pdpPrevBtn');
    const nextBtn = document.getElementById('pdpNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(activeSlideIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(activeSlideIdx + 1));
    document.querySelectorAll('#pdpSlideDots [data-slide-go]').forEach((el) => {
      el.addEventListener('click', () => goToSlide(Number(el.dataset.slideGo)));
    });

    document.querySelectorAll('[data-pdp-col]').forEach((b) => b.addEventListener('click', () => { state.pdpColorKey = b.dataset.pdpCol; renderProductPage(); }));
    const pdpImgInp = document.getElementById('pdpDirectImgInput');
    if (pdpImgInp) {
      pdpImgInp.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        try {
          if (!Array.isArray(p.colors) || !p.colors.length) {
            p.colors = [{ key: 'default', tr: '', en: '', ru: '', hex: '#181818', image: p.image, images: ensureProductImages(p) }];
          }
          const targetCol = p.colors.find((c) => c.key === selCol.key) || p.colors[0];
          const colList = ensureColorImages(targetCol, p.image);
          let added = 0;
          for (const f of files) {
            const dataUrl = await resizeImageFile(f, 760, 0.80);
            colList.push(dataUrl);
            added++;
          }
          targetCol.images = colList;
          targetCol.image = colList[0];
          if (p.colors[0] && p.colors[0].key === targetCol.key) {
            p.image = colList[0];
          }
          saveAll();
          renderProductPage();
          showToast(added === 1 ? 'Bu renge 1 fotoğraf eklendi.' : `Bu renge ${added} fotoğraf eklendi.`);
        } catch {
          showToast('Fotoğraf yüklenemedi.');
        }
      });
    }
    const pdpColInp = document.getElementById('pdpDirectColorInput');
    if (pdpColInp) {
      pdpColInp.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        try {
          if (!Array.isArray(p.colors)) p.colors = [];
          let added = 0;
          let lastKey = state.pdpColorKey;
          for (const f of files) {
            const dataUrl = await resizeImageFile(f, 760, 0.80);
            const key = `c${Date.now()}_${Math.floor(Math.random() * 10000)}`;
            p.colors.push({ key, tr: '', en: '', ru: '', hex: '#444444', image: dataUrl, images: [dataUrl] });
            lastKey = key;
            added++;
          }
          state.pdpColorKey = lastKey;
          saveAll();
          renderProductPage();
          showToast(added === 1 ? '1 yeni renk eklendi.' : `${added} yeni renk eklendi.`);
        } catch {
          showToast('Fotoğraf yüklenemedi.');
        }
      });
    }
    const pdpEdBtn = document.getElementById('pdpDirectEditBtn');
    if (pdpEdBtn) {
      pdpEdBtn.addEventListener('click', () => {
        state.editingProductId = p.id;
        openEditor('products');
      });
    }
    document.getElementById('pdpFavBtn').addEventListener('click', () => {
      if (state.favorites.includes(p.id)) state.favorites = state.favorites.filter((x) => x !== p.id);
      else state.favorites.push(p.id);
      saveAll(); renderProductPage();
    });
  }

  function renderContactPage() {
    const waDisplay = state.config.whatsappNumber ? `WhatsApp · ${esc(state.config.whatsappNumber)}` : 'WhatsApp';
    const links = [
      `<a href="${getGeneralWaUrl()}" target="_blank" rel="noopener noreferrer">${waDisplay}</a>`,
      `<a href="${getIgUrl()}" target="_blank" rel="noopener noreferrer">Instagram · ${esc(getIgHandle())}</a>`
    ];
    if (getTgUrl()) links.push(`<a href="${getTgUrl()}" target="_blank" rel="noopener noreferrer">Telegram · @${esc(cleanHandle(state.config.telegramHandle))}</a>`);
    if (state.config.emailDisplay) links.push(`<a href="mailto:${esc(state.config.emailDisplay)}">${esc(state.config.emailDisplay)}</a>`);
    document.getElementById('contactLinksCol').innerHTML = links.join('');
  }

  /* ==================== SAVED ITEMS ==================== */

  function renderFavoritesBody() {
    const items = state.favorites.map((id) => state.products.find((p) => p.id === id)).filter((p) => isProductVisible(p));
    const body = document.getElementById('favoritesBody');
    body.innerHTML = !items.length
      ? `<div style="padding:48px 0;text-align:center;color:var(--ink-muted);">${esc(t('noSaved'))}</div>`
      : items.map((p) => `
        <div class="list-row">
          <img src="${p.image}" alt="${esc(loc(p.title))}" style="cursor:pointer;" data-fav-go="${esc(p.id)}" />
          <div style="display:flex;flex-direction:column;align-items:flex-start;">
            <div style="display:flex;justify-content:space-between;width:100%;">
              <span style="color:var(--ink-muted);font-size:11px;">${esc(p.sku)}</span>
              <button type="button" data-fav-rm="${esc(p.id)}">✕</button>
            </div>
            <button type="button" style="text-align:left;margin-top:4px;" data-fav-go="${esc(p.id)}">${esc(loc(p.title))}</button>
            <a href="${getProductWaUrl(p)}" target="_blank" rel="noopener noreferrer" class="t-card__wa-btn" data-wa-btn>${WA_ICON_SVG}<span>${esc(t('waMessageBtn'))}</span></a>
          </div>
        </div>`).join('');
    body.querySelectorAll('[data-fav-go]').forEach((b) => b.addEventListener('click', () => { closeAllDrawers(); navigateToProduct(b.dataset.favGo); }));
    body.querySelectorAll('[data-fav-rm]').forEach((b) => b.addEventListener('click', () => { state.favorites = state.favorites.filter((x) => x !== b.dataset.favRm); saveAll(); renderFavoritesBody(); }));
  }

  function openFavoritesDrawer() {
    renderFavoritesBody();
    openDrawer('favoritesDrawer');
  }

  function renderMobileMenuBody() {
    document.getElementById('mobileMenuBody').innerHTML = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        ${state.categories.map((c) => `<button type="button" style="text-align:left;font-size:14px;" data-m-cat="${esc(c.slug)}">${esc(loc(c))}</button>`).join('')}
        <hr style="border:none;border-top:1px solid var(--border);margin:6px 0;" />
        <button type="button" style="text-align:left;font-size:13px;" data-m-page="contact">${esc(t('navContact'))}</button>
        <div style="padding-top:4px;">
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:8px;">${esc(t('langSectionLabel'))}</div>
          <div class="lang-dropdown lang-dropdown--block" data-lang-dropdown>
            <button type="button" class="lang-dropdown__trigger" data-lang-trigger aria-haspopup="listbox" aria-expanded="false">
              <span style="display:inline-flex;align-items:center;gap:6px;">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.7 2.6 4.2 5.9 4.2 9.5S14.7 18.9 12 21.5c-2.7-2.6-4.2-5.9-4.2-9.5S9.3 5.1 12 2.5z"/></svg>
                <span data-current-lang-full>${esc(LANG_NAMES[state.lang] || state.lang.toUpperCase())}</span>
              </span>
              <svg class="lang-dropdown__chev" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div class="lang-dropdown__menu" role="listbox">
              <button type="button" class="lang-dropdown__option ${state.lang === 'tr' ? 'is-active' : ''}" role="option" data-set-lang="tr">
                <span>Türkçe</span>
                <span class="lang-dropdown__right"><span class="lang-dropdown__code">TR</span><span class="lang-dropdown__check">✓</span></span>
              </button>
              <button type="button" class="lang-dropdown__option ${state.lang === 'en' ? 'is-active' : ''}" role="option" data-set-lang="en">
                <span>English</span>
                <span class="lang-dropdown__right"><span class="lang-dropdown__code">EN</span><span class="lang-dropdown__check">✓</span></span>
              </button>
              <button type="button" class="lang-dropdown__option ${state.lang === 'ru' ? 'is-active' : ''}" role="option" data-set-lang="ru">
                <span>Русский</span>
                <span class="lang-dropdown__right"><span class="lang-dropdown__code">RU</span><span class="lang-dropdown__check">✓</span></span>
              </button>
            </div>
          </div>
        </div>
        <button type="button" style="text-align:left;font-size:13px;text-decoration:underline;margin-top:6px;" id="mEditorBtn" data-editor-only>✎ ${esc(t('editBtn'))}</button>
      </div>
    `;
    document.querySelectorAll('[data-m-cat]').forEach((b) => b.addEventListener('click', () => { closeAllDrawers(); navigateToCategory(b.dataset.mCat); }));
    document.querySelector('[data-m-page="contact"]').addEventListener('click', () => { closeAllDrawers(); navigateToContact(); });
    const meb = document.getElementById('mEditorBtn');
    if (meb) meb.addEventListener('click', () => openEditor('home'));
  }

  function openMobileMenu() {
    renderMobileMenuBody();
    openDrawer('mobileMenuDrawer');
  }

  /* ==================== VISUAL SITE EDITOR ==================== */
  function openEditor(tab = 'home') {
    state.editorTab = tab;
    renderEditor();
    openDrawer('editorDrawer');
  }

  function generateExportHtml(cleanPublish) {
    const docClone = document.documentElement.cloneNode(true);
    const bodyClone = docClone.querySelector('body');
    bodyClone.style.overflow = '';
    bodyClone.classList.remove('is-customer-preview');
    bodyClone.querySelectorAll('.is-open').forEach((el) => el.classList.remove('is-open'));
    bodyClone.querySelectorAll('.is-visible').forEach((el) => el.classList.remove('is-visible'));
    bodyClone.querySelectorAll('.melody-media-canvas').forEach((el) => el.remove());
    bodyClone.querySelectorAll('img[data-msrc]').forEach((img) => {
      img.setAttribute('src', img.getAttribute('data-msrc'));
      const orig = img.getAttribute('data-orig-style');
      if (orig) img.setAttribute('style', orig);
      else img.removeAttribute('style');
      img.removeAttribute('data-orig-style');
    });
    if (cleanPublish) {
      bodyClone.classList.add('is-published-site');
      bodyClone.querySelectorAll('[data-editor-only]').forEach((el) => el.remove());
    } else {
      bodyClone.classList.remove('is-published-site');
    }
    const prev = docClone.querySelector('#melodySavedState');
    if (prev) prev.remove();
    const payload = JSON.stringify({ config: state.config, categories: state.categories, products: state.products }).replace(/<\/script>/gi, '<\\/script>');
    const s = document.createElement('script');
    s.id = 'melodySavedState';
    s.textContent = `window.__MELODY_SAVED_STATE__ = ${payload};`;
    docClone.querySelector('head').appendChild(s);
    return '<!DOCTYPE html>\n' + docClone.outerHTML;
  }

  function triggerDownload(name, content, mime = 'text/html;charset=utf-8') {
    try {
      const url = URL.createObjectURL(new Blob([content], { type: mime }));
      const a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
    } catch {}
  }

  function renderEditor() {
    document.querySelectorAll('[data-ed-tab]').forEach((b) => b.classList.toggle('is-active', b.dataset.edTab === state.editorTab));
    const body = document.getElementById('editorBody');
    const c = state.config;
    const hb = c.homeBlocks;
    if (!c.uiTexts) c.uiTexts = { tr: {}, en: {}, ru: {} };

    /* -------- TAB 1: ANA SAYFA (LOGO, DİNAMİK BÖLÜMLER: EKLE, SİL, GİZLE, SIRALA) -------- */
    if (state.editorTab === 'home') {
      const sections = ensureHomeSections(c);

      body.innerHTML = `
        <div class="ed-section">
          <div class="ed-section__title">Marka & Logo</div>
          <div class="ed-input-row"><label>Marka Adı (Üst Başlık)</label><input type="text" id="edBrandName" value="${esc(c.brandName)}" /></div>
          <div class="ed-input-row"><label>Altbilgi Monogram (2 harf)</label><input type="text" id="edMonogram" maxlength="3" value="${esc(c.monogram)}" /></div>
          <div class="ed-upload">
            ${c.logoDataUrl ? `<img src="${c.logoDataUrl}" class="ed-thumb" style="object-fit:contain;height:36px;" />` : ''}
            <label class="ed-file-btn">Logo Görseli Yükle<input type="file" id="edLogoFile" accept="image/*" /></label>
            ${c.logoDataUrl ? `<button type="button" class="ed-mini" id="edRmLogo">Kaldır</button>` : ''}
          </div>
        </div>
        <div style="margin-bottom:14px;">
          <button type="button" class="t-btn" id="edAddSectionBtn">+ Yeni Bölüm Ekle</button>
        </div>
        ${sections.map((sec, idx) => `
          <div class="ed-section ${sec.visible === false ? 'ed-section--hidden' : ''}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:10px;flex-wrap:wrap;">
              <div class="ed-section__title" style="margin:0;">${idx + 1}. ${esc((sec.title && sec.title.tr) || 'Bölüm')}${sec.visible === false ? ' (Gizli)' : ''}</div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                <button type="button" class="ed-mini" data-ed-hs-move="${idx}" data-move-dir="-1" ${idx === 0 ? 'disabled' : ''} title="Yukarı taşı">↑</button>
                <button type="button" class="ed-mini" data-ed-hs-move="${idx}" data-move-dir="1" ${idx === sections.length - 1 ? 'disabled' : ''} title="Aşağı taşı">↓</button>
                <button type="button" class="ed-mini" data-ed-hs-toggle="${idx}">${sec.visible === false ? 'Göster' : 'Gizle'}</button>
                <button type="button" class="ed-mini" data-ed-hs-del="${idx}">Sil</button>
              </div>
            </div>
            <div class="ed-upload" style="margin-bottom:10px;">
              <img src="${sec.img}" class="ed-thumb" />
              <label class="ed-file-btn">Fotoğraf Yükle / Değiştir<input type="file" data-hs-img="${idx}" accept="image/*" /></label>
            </div>
            <div class="ed-input-row"><label>Başlık (TR / EN / RU)</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
                <input type="text" placeholder="TR" data-hs-idx="${idx}" data-hs-field="title" data-hs-lang="tr" value="${esc((sec.title && sec.title.tr) || '')}" />
                <input type="text" placeholder="EN" data-hs-idx="${idx}" data-hs-field="title" data-hs-lang="en" value="${esc((sec.title && sec.title.en) || '')}" />
                <input type="text" placeholder="RU" data-hs-idx="${idx}" data-hs-field="title" data-hs-lang="ru" value="${esc((sec.title && sec.title.ru) || '')}" />
              </div>
            </div>
            <div class="ed-input-row"><label>Alt Yazı / Buton (TR / EN / RU)</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
                <input type="text" placeholder="TR" data-hs-idx="${idx}" data-hs-field="link" data-hs-lang="tr" value="${esc((sec.link && sec.link.tr) || '')}" />
                <input type="text" placeholder="EN" data-hs-idx="${idx}" data-hs-field="link" data-hs-lang="en" value="${esc((sec.link && sec.link.en) || '')}" />
                <input type="text" placeholder="RU" data-hs-idx="${idx}" data-hs-field="link" data-hs-lang="ru" value="${esc((sec.link && sec.link.ru) || '')}" />
              </div>
            </div>
            <div class="ed-input-row"><label>Tıklanınca Açılacak Kategori</label>
              <select data-hs-cat="${idx}">
                ${state.categories.map((cat) => `<option value="${esc(cat.slug)}" ${sec.cat === cat.slug ? 'selected' : ''}>${esc(cat.tr)}</option>`).join('')}
              </select>
            </div>
          </div>
        `).join('')}
      `;

      document.getElementById('edBrandName').addEventListener('input', (e) => { c.brandName = e.target.value; saveAll(); renderBrandAndChrome(); });
      document.getElementById('edMonogram').addEventListener('input', (e) => { c.monogram = e.target.value; saveAll(); renderBrandAndChrome(); });
      document.getElementById('edLogoFile').addEventListener('change', async (e) => {
        if (!e.target.files[0]) return;
        c.logoDataUrl = await resizeImageFile(e.target.files[0], 360, 0.9);
        saveAll(); renderBrandAndChrome(); renderEditor();
      });
      const rml = document.getElementById('edRmLogo');
      if (rml) rml.addEventListener('click', () => { c.logoDataUrl = ''; saveAll(); renderBrandAndChrome(); renderEditor(); });

      document.getElementById('edAddSectionBtn').addEventListener('click', () => {
        const firstCat = (state.categories[0] && state.categories[0].slug) || 'new';
        sections.push({
          id: 'hs-' + Date.now(),
          cat: firstCat,
          img: (state.products[0] && state.products[0].image) || './assets/hero-campaign.jpg',
          title: { tr: 'Yeni Bölüm', en: 'New Section', ru: 'Новый раздел' },
          link: { tr: 'Keşfet', en: 'Explore', ru: 'Смотреть' },
          visible: true
        });
        saveAll(); renderHome(); renderEditor();
        showToast('Yeni bölüm eklendi.');
      });

      body.querySelectorAll('[data-ed-hs-move]').forEach((b) => b.addEventListener('click', () => {
        const idx = Number(b.dataset.edHsMove);
        const dir = Number(b.dataset.moveDir);
        const target = idx + dir;
        if (target < 0 || target >= sections.length) return;
        const tmp = sections[idx];
        sections[idx] = sections[target];
        sections[target] = tmp;
        saveAll(); renderHome(); renderEditor();
      }));

      body.querySelectorAll('[data-ed-hs-toggle]').forEach((b) => b.addEventListener('click', () => {
        const idx = Number(b.dataset.edHsToggle);
        sections[idx].visible = sections[idx].visible === false ? true : false;
        saveAll(); renderHome(); renderEditor();
      }));

      body.querySelectorAll('[data-ed-hs-del]').forEach((b) => b.addEventListener('click', () => {
        const idx = Number(b.dataset.edHsDel);
        if (sections.length <= 1) {
          showToast('En az 1 bölüm kalmalı.');
          return;
        }
        sections.splice(idx, 1);
        saveAll(); renderHome(); renderEditor();
        showToast('Bölüm silindi.');
      }));

      body.querySelectorAll('[data-hs-field]').forEach((inp) => inp.addEventListener('input', () => {
        const sec = sections[Number(inp.dataset.hsIdx)];
        if (!sec) return;
        const f = inp.dataset.hsField;
        if (!sec[f] || typeof sec[f] !== 'object') sec[f] = { tr: '', en: '', ru: '' };
        sec[f][inp.dataset.hsLang] = inp.value;
        saveAll(); renderHome();
      }));

      body.querySelectorAll('[data-hs-cat]').forEach((sel) => sel.addEventListener('change', () => {
        const sec = sections[Number(sel.dataset.hsCat)];
        if (!sec) return;
        sec.cat = sel.value;
        saveAll(); renderHome();
      }));

      body.querySelectorAll('[data-hs-img]').forEach((inp) => inp.addEventListener('change', async () => {
        if (!inp.files || !inp.files[0]) return;
        try {
          const sec = sections[Number(inp.dataset.hsImg)];
          if (!sec) return;
          sec.img = await resizeImageFile(inp.files[0], 960, 0.78);
          saveAll(); renderHome(); renderEditor();
          showToast('Ana sayfa fotoğrafı güncellendi.');
        } catch {
          showToast('Fotoğraf yüklenemedi.');
        }
      }));
      return;
    }

    /* -------- TAB 2: MENÜLER & KATEGORİLER (EKLE, SİL, SIRALA, ALT MENÜ DÜZENLE) -------- */
    if (state.editorTab === 'menus') {
      body.innerHTML = `
        <div style="margin-bottom:14px;">
          <button type="button" class="t-btn" id="edAddCatBtn">+ Yeni Ana Kategori Ekle</button>
        </div>
        ${state.categories.map((cat, idx) => `
          <div class="ed-section">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:10px;">
              <strong style="font-size:12px;">${idx + 1}. ${esc(cat.tr || cat.slug)}</strong>
              <div style="display:flex;gap:4px;">
                <button type="button" class="ed-mini" data-cat-up="${idx}" ${idx === 0 ? 'disabled style="opacity:0.35;"' : ''} title="Yukarı taşı">↑</button>
                <button type="button" class="ed-mini" data-cat-down="${idx}" ${idx === state.categories.length - 1 ? 'disabled style="opacity:0.35;"' : ''} title="Aşağı taşı">↓</button>
                ${state.categories.length > 1 ? `<button type="button" class="ed-mini" data-cat-del="${idx}">Sil</button>` : ''}
              </div>
            </div>
            <div class="ed-input-row"><label>Menü Adı (TR / EN / RU)</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
                <input type="text" placeholder="Türkçe" data-cat-idx="${idx}" data-cat-lang="tr" value="${esc(cat.tr || '')}" />
                <input type="text" placeholder="English" data-cat-idx="${idx}" data-cat-lang="en" value="${esc(cat.en || '')}" />
                <input type="text" placeholder="Русский" data-cat-idx="${idx}" data-cat-lang="ru" value="${esc(cat.ru || '')}" />
              </div>
            </div>
            <div style="margin-top:8px;">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                <span style="font-size:11px;color:var(--ink-muted);">Açılır Alt Menüler</span>
                <button type="button" class="ed-mini" data-sub-add="${idx}">+ Alt Menü</button>
              </div>
              ${((cat.subs || [])).map((sub, sIdx) => `
                <div style="display:grid;grid-template-columns:1fr 1fr 1fr 90px auto;gap:4px;margin-bottom:6px;align-items:center;">
                  <input type="text" placeholder="TR" style="border:1px solid var(--border);padding:5px 6px;font-size:11px;" data-sub-c="${idx}" data-sub-i="${sIdx}" data-sub-f="tr" value="${esc(sub.tr || '')}" />
                  <input type="text" placeholder="EN" style="border:1px solid var(--border);padding:5px 6px;font-size:11px;" data-sub-c="${idx}" data-sub-i="${sIdx}" data-sub-f="en" value="${esc(sub.en || '')}" />
                  <input type="text" placeholder="RU" style="border:1px solid var(--border);padding:5px 6px;font-size:11px;" data-sub-c="${idx}" data-sub-i="${sIdx}" data-sub-f="ru" value="${esc(sub.ru || '')}" />
                  <input type="text" placeholder="Filtre kelimesi" title="Opsiyonel ürün filtre kelimesi (örn: Bluz)" style="border:1px solid var(--border);padding:5px 6px;font-size:11px;" data-sub-c="${idx}" data-sub-i="${sIdx}" data-sub-f="q" value="${esc(sub.q || '')}" />
                  <button type="button" class="ed-mini" data-sub-del="${idx}:${sIdx}">✕</button>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      `;

      document.getElementById('edAddCatBtn').addEventListener('click', () => {
        const slug = 'kat-' + Date.now().toString(36);
        state.categories.push({
          slug,
          tr: 'Yeni Kategori',
          en: 'New Category',
          ru: 'Новая категория',
          subs: [{ slug, tr: 'Tümü', en: 'View All', ru: 'Все модели' }]
        });
        saveAll(); refreshActiveView(); renderEditor();
        showToast('Yeni kategori eklendi.');
      });

      body.querySelectorAll('[data-cat-up]').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.catUp);
        if (i > 0) {
          const tmp = state.categories[i - 1];
          state.categories[i - 1] = state.categories[i];
          state.categories[i] = tmp;
          saveAll(); refreshActiveView(); renderEditor();
        }
      }));
      body.querySelectorAll('[data-cat-down]').forEach((b) => b.addEventListener('click', () => {
        const i = Number(b.dataset.catDown);
        if (i < state.categories.length - 1) {
          const tmp = state.categories[i + 1];
          state.categories[i + 1] = state.categories[i];
          state.categories[i] = tmp;
          saveAll(); refreshActiveView(); renderEditor();
        }
      }));
      body.querySelectorAll('[data-cat-del]').forEach((b) => b.addEventListener('click', () => {
        if (state.categories.length <= 1) return;
        state.categories.splice(Number(b.dataset.catDel), 1);
        saveAll(); refreshActiveView(); renderEditor();
      }));

      body.querySelectorAll('[data-cat-idx]').forEach((inp) => inp.addEventListener('input', () => {
        const cat = state.categories[Number(inp.dataset.catIdx)];
        if (!cat) return;
        cat[inp.dataset.catLang] = inp.value;
        saveAll(); refreshActiveView();
      }));

      body.querySelectorAll('[data-sub-add]').forEach((b) => b.addEventListener('click', () => {
        const cat = state.categories[Number(b.dataset.subAdd)];
        if (!cat) return;
        if (!Array.isArray(cat.subs)) cat.subs = [];
        cat.subs.push({ slug: cat.slug, q: '', tr: 'Alt Grup', en: 'Subgroup', ru: 'Подгруппа' });
        saveAll(); renderEditor();
      }));

      body.querySelectorAll('[data-sub-del]').forEach((b) => b.addEventListener('click', () => {
        const [ci, si] = b.dataset.subDel.split(':').map(Number);
        if (state.categories[ci] && state.categories[ci].subs) {
          state.categories[ci].subs.splice(si, 1);
          saveAll(); renderEditor();
        }
      }));

      body.querySelectorAll('[data-sub-f]').forEach((inp) => inp.addEventListener('input', () => {
        const cat = state.categories[Number(inp.dataset.subC)];
        const sub = cat && cat.subs && cat.subs[Number(inp.dataset.subI)];
        if (!sub) return;
        sub[inp.dataset.subF] = inp.value;
        saveAll();
      }));
      return;
    }

    /* -------- TAB 3: ÜRÜNLER (RESİM YÜKLE, EKLE, DÜZENLE, SİL) -------- */
    if (state.editorTab === 'products') {
      if (state.editingProductId) {
        const isNew = state.editingProductId === '__NEW__';
        const prodCats = state.categories.filter((cat) => cat.slug !== 'new');
        const selectableCats = prodCats.length ? prodCats : state.categories;
        const prod = isNew ? {
          id: 'me-' + Date.now(), sku: 'ME-' + Math.floor(100000 + Math.random() * 899999),
          category: (selectableCats.some((cat) => cat.slug === state.route.cat) ? state.route.cat : ((selectableCats[0] && selectableCats[0].slug) || 'tops')), isNew: true, packSize: 4, sizes: ['S', 'M', 'L', 'XL'],
          image: state.products[0]?.image || hb.heroLeftImg,
          title: { tr: '', en: '', ru: '' }, fabric: { tr: '', en: '', ru: '' },
          colors: [{ key: 'black', tr: 'Siyah', en: 'Black', ru: 'Чёрный', hex: '#181818', image: state.products[0]?.image || hb.heroLeftImg }]
        } : state.products.find((x) => x.id === state.editingProductId);
        let draftImages = isNew ? [] : ensureProductImages(clone(prod));
        let draftColors = (Array.isArray(prod.colors) && prod.colors.length)
          ? clone(prod.colors)
          : [{ key: 'black', tr: 'Siyah', en: 'Black', ru: 'Чёрный', hex: '#181818', image: draftImages[0] || prod.image }];
        const colorDict = {
          siyah: { en: 'Black', ru: 'Чёрный', hex: '#181818' },
          beyaz: { en: 'White', ru: 'Белый', hex: '#F3F1EC' },
          ekru: { en: 'Ecru', ru: 'Экрю', hex: '#DDD3C4' },
          haki: { en: 'Khaki', ru: 'Хаки', hex: '#686A50' },
          lacivert: { en: 'Navy', ru: 'Тёмно-синий', hex: '#232C3D' },
          bordo: { en: 'Burgundy', ru: 'Бордовый', hex: '#63262F' },
          camel: { en: 'Camel', ru: 'Кэмел', hex: '#B4916E' },
          taş: { en: 'Stone', ru: 'Каменный беж', hex: '#C6BAA7' },
          kırmızı: { en: 'Red', ru: 'Красный', hex: '#C41E22' },
          gri: { en: 'Grey', ru: 'Серый', hex: '#5E6063' },
          bej: { en: 'Beige', ru: 'Бежевый', hex: '#D6C8B4' }
        };

        const syncFirstColorFromDraft = () => {
          if (draftColors.length === 1 && draftColors[0]) {
            draftColors[0].images = draftImages.slice();
            draftColors[0].image = draftImages[0] || prod.image;
          }
        };

        const renderDraftGallery = () => {
          const wrap = document.getElementById('edProdGallery');
          if (!wrap) return;
          if (!draftImages.length) {
            wrap.innerHTML = `<div style="grid-column:1/-1;padding:12px;border:1px dashed var(--border);font-size:11px;color:var(--ink-muted);text-align:center;">Henüz fotoğraf seçilmedi. Aşağıdaki "+ Fotoğraf Ekle" butonundan seçin.</div>`;
            return;
          }
          wrap.innerHTML = draftImages.map((src, idx) => `
            <div class="ed-gal-item">
              <img src="${src}" alt="Fotoğraf ${idx + 1}" />
              <div class="ed-gal-bar">
                ${idx === 0
                  ? `<span class="ed-gal-cover">Kapak</span>`
                  : `<button type="button" class="ed-gal-btn" data-ed-img-cover="${idx}" title="Kapak yap">★</button>`}
                <button type="button" class="ed-gal-btn ed-gal-btn--del" data-ed-img-del="${idx}" title="Sil">✕</button>
              </div>
            </div>
          `).join('');
          wrap.querySelectorAll('[data-ed-img-cover]').forEach((b) => b.addEventListener('click', () => {
            const ix = Number(b.dataset.edImgCover);
            if (ix <= 0 || ix >= draftImages.length) return;
            const [picked] = draftImages.splice(ix, 1);
            draftImages.unshift(picked);
            syncFirstColorFromDraft();
            renderDraftGallery();
          }));
          wrap.querySelectorAll('[data-ed-img-del]').forEach((b) => b.addEventListener('click', () => {
            if (!isNew && draftImages.length <= 1) {
              showToast('En az 1 fotoğraf kalmalı.');
              return;
            }
            draftImages.splice(Number(b.dataset.edImgDel), 1);
            syncFirstColorFromDraft();
            renderDraftGallery();
          }));
        };

        const renderDraftColors = () => {
          const wrap = document.getElementById('edColorsList');
          const lbl = document.getElementById('edColorsLabel');
          if (!wrap) return;
          if (draftColors.length <= 1) {
            wrap.innerHTML = '';
            if (lbl) lbl.style.display = 'none';
            return;
          }
          if (lbl) lbl.style.display = '';
          wrap.innerHTML = draftColors.map((col, idx) => {
            const cImgs = ensureColorImages(col, draftImages[0] || prod.image);
            return `
              <div class="ed-col-row-wrap">
                <div class="ed-col-row">
                  <img src="${cImgs[0] || draftImages[0] || prod.image}" alt="${esc(col.tr || '')}" class="ed-col-thumb" />
                  <input type="text" class="ed-col-name" data-col-name="${idx}" value="${esc(col.tr || '')}" placeholder="Renk notu (isteğe bağlı)" />
                  <label class="ed-mini ed-col-upload" title="Bu renge fotoğraf ekle (çoklu)">
                    📷 ${cImgs.length > 1 ? `(${cImgs.length})` : ''}
                    <input type="file" accept="image/*" multiple data-col-file="${idx}" style="display:none;" />
                  </label>
                  <button type="button" class="ed-mini" data-col-del="${idx}" title="Rengi sil">✕</button>
                </div>
                ${cImgs.length > 1 ? `
                  <div class="ed-col-subimgs">
                    ${cImgs.map((u, ui) => `
                      <div class="ed-col-subimg">
                        <img src="${u}" alt="" />
                        <button type="button" data-col-subdel="${idx}:${ui}" title="Bu fotoğrafı sil">✕</button>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('');

          wrap.querySelectorAll('[data-col-name]').forEach((inp) => inp.addEventListener('input', () => {
            const ix = Number(inp.dataset.colName);
            const name = inp.value;
            const d = colorDict[name.trim().toLowerCase()];
            draftColors[ix].tr = name;
            draftColors[ix].en = d ? d.en : name;
            draftColors[ix].ru = d ? d.ru : name;
            if (d) draftColors[ix].hex = d.hex;
          }));

          wrap.querySelectorAll('[data-col-file]').forEach((inp) => inp.addEventListener('change', async (e) => {
            const files = Array.from(e.target.files || []);
            if (!files.length) return;
            try {
              const ix = Number(inp.dataset.colFile);
              const colList = ensureColorImages(draftColors[ix], draftImages[0] || prod.image);
              let added = 0;
              for (const f of files) {
                const url = await resizeImageFile(f, 760, 0.76);
                colList.push(url);
                added++;
              }
              draftColors[ix].images = colList;
              draftColors[ix].image = colList[0];
              renderDraftColors();
              showToast(added === 1 ? 'Bu renge 1 fotoğraf eklendi.' : `Bu renge ${added} fotoğraf eklendi.`);
            } catch {
              showToast('Fotoğraf yüklenemedi.');
            }
          }));

          wrap.querySelectorAll('[data-col-subdel]').forEach((b) => b.addEventListener('click', () => {
            const [ci, ui] = b.dataset.colSubdel.split(':').map(Number);
            const colList = ensureColorImages(draftColors[ci], draftImages[0] || prod.image);
            if (colList.length <= 1) return;
            colList.splice(ui, 1);
            draftColors[ci].images = colList;
            draftColors[ci].image = colList[0];
            renderDraftColors();
          }));

          wrap.querySelectorAll('[data-col-del]').forEach((b) => b.addEventListener('click', () => {
            if (draftColors.length <= 1) {
              showToast('En az 1 renk kalmalı.');
              return;
            }
            draftColors.splice(Number(b.dataset.colDel), 1);
            if (draftColors.length === 1 && draftColors[0]) {
              draftImages = ensureColorImages(draftColors[0], draftImages[0] || prod.image).slice();
              renderDraftGallery();
            }
            renderDraftColors();
          }));
        };

        body.innerHTML = `
          <button type="button" class="ed-mini" id="edProdBack" style="margin-bottom:14px;">← Ürün Listesine Dön</button>
          <form id="edProdForm" novalidate>
            <div class="ed-input-row" style="margin-bottom:14px;">
              <label>Ürün Fotoğrafları (Birden fazla seçebilirsin)</label>
              <div class="ed-gal-grid" id="edProdGallery"></div>
              <label class="ed-file-btn" style="display:inline-flex;margin-top:8px;">+ Fotoğraf Ekle (Çoklu)<input type="file" id="edProdFile" accept="image/*" multiple /></label>
            </div>
            <div class="ed-input-row"><label>Kategori</label>
              <select id="epCat">
                ${selectableCats.map((cat) => `<option value="${esc(cat.slug)}" ${prod.category === cat.slug ? 'selected' : ''}>${esc(cat.tr)}</option>`).join('')}
              </select>
            </div>
            <div class="ed-input-row"><label>Model Adı (TR) *</label><input type="text" id="epTitleTr" placeholder="Ör. İpek midi elbise" value="${esc(prod.title.tr || '')}" /></div>
            <div class="ed-input-row"><label>Model Adı (EN - boşsa TR kullanılır)</label><input type="text" id="epTitleEn" value="${esc(prod.title.en || '')}" /></div>
            <div class="ed-input-row"><label>Model Adı (RU - boşsa EN/TR kullanılır)</label><input type="text" id="epTitleRu" value="${esc(prod.title.ru || '')}" /></div>
            <div class="ed-input-row"><label>Model Kodu (SKU - isteğe bağlı)</label><input type="text" id="epSku" value="${esc(prod.sku)}" /></div>
            <label style="display:flex;align-items:center;gap:8px;font-size:12px;margin-bottom:10px;">
              <input type="checkbox" id="epIsNew" ${prod.isNew ? 'checked' : ''} />
              <span>Yeni Gelenler'de göster</span>
            </label>
            <label style="display:flex;align-items:center;gap:8px;font-size:12px;margin-bottom:12px;">
              <input type="checkbox" id="epHidden" ${prod.hidden ? 'checked' : ''} />
              <span>Siteden gizle (silmeden geçici kapat)</span>
            </label>
            <div class="ed-input-row"><label>1 Seri Adedi</label><input type="number" id="epPack" min="1" max="24" value="${prod.packSize}" /></div>
            <div class="ed-input-row"><label>Bedenler (virgülle)</label><input type="text" id="epSizes" value="${esc((prod.sizes || []).join(', '))}" /></div>
            <div class="ed-input-row">
              <label id="edColorsLabel">Renkler &amp; Her Rengin Kendi Fotoğrafları (📷 ile o renge çoklu foto ekle)</label>
              <div class="ed-col-list" id="edColorsList"></div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                <label class="ed-file-btn" style="display:inline-flex;">+ Yeni Renk Ekle (Çoklu)<input type="file" id="edAddColorFiles" accept="image/*" multiple /></label>
                <button type="button" class="ed-mini" id="edAddColorBtn">+ Boş Renk Satırı</button>
              </div>
            </div>
            <div class="ed-input-row"><label>Kumaş Bilgisi (TR / EN / RU)</label>
              <div style="display:grid;grid-template-columns:1fr;gap:4px;">
                <input type="text" id="epFabricTr" placeholder="Kumaş (TR)" value="${esc(prod.fabric.tr || '')}" />
                <input type="text" id="epFabricEn" placeholder="Fabric (EN - opsiyonel)" value="${esc(prod.fabric.en || '')}" />
                <input type="text" id="epFabricRu" placeholder="Состав (RU - opsiyonel)" value="${esc(prod.fabric.ru || '')}" />
              </div>
            </div>
            <button type="submit" class="t-btn" style="margin-top:8px;">Ürünü Kaydet</button>
          </form>
        `;
        renderDraftGallery();
        renderDraftColors();
        renderCloudBar();
        document.getElementById('edAddColorFiles').addEventListener('change', async (e) => {
          const files = Array.from(e.target.files || []);
          if (!files.length) return;
          try {
            if (draftColors.length === 1) syncFirstColorFromDraft();
            let added = 0;
            for (const f of files) {
              const url = await resizeImageFile(f, 760, 0.76);
              draftColors.push({
                key: `c${Date.now()}_${Math.floor(Math.random() * 10000)}`,
                tr: '',
                en: '',
                ru: '',
                hex: '#444444',
                image: url,
                images: [url]
              });
              added++;
            }
            renderDraftColors();
            showToast(added === 1 ? '1 yeni renk eklendi.' : `${added} yeni renk eklendi.`);
          } catch {
            showToast('Fotoğraf yüklenemedi.');
          }
          e.target.value = '';
        });
        document.getElementById('edAddColorBtn').addEventListener('click', () => {
          if (draftColors.length === 1) syncFirstColorFromDraft();
          draftColors.push({
            key: `c${Date.now()}_${draftColors.length}`,
            tr: '',
            en: '',
            ru: '',
            hex: '#444444',
            image: draftImages[0] || prod.image,
            images: [draftImages[0] || prod.image]
          });
          renderDraftColors();
        });
        document.getElementById('edProdBack').addEventListener('click', () => { state.editingProductId = null; renderEditor(); renderCloudBar(); });
        document.getElementById('edProdFile').addEventListener('change', async (e) => {
          const files = Array.from(e.target.files || []);
          if (!files.length) return;
          try {
            let added = 0;
            for (const f of files) {
              const url = await resizeImageFile(f, 760, 0.76);
              draftImages.push(url);
              added++;
            }
            syncFirstColorFromDraft();
            renderDraftGallery();
            showToast(added === 1 ? '1 fotoğraf eklendi.' : `${added} fotoğraf eklendi.`);
          } catch {
            showToast('Fotoğraf yüklenemedi.');
          }
          e.target.value = '';
        });
        document.getElementById('edProdForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const titleInp = document.getElementById('epTitleTr');
          const nameTr = titleInp.value.trim();
          if (!nameTr) {
            showToast('Lütfen Model Adı (TR) yazın.');
            titleInp.focus();
            return;
          }
          const nameEn = document.getElementById('epTitleEn').value.trim() || nameTr;
          const nameRu = document.getElementById('epTitleRu').value.trim() || nameEn;
          const fabTr = document.getElementById('epFabricTr').value.trim() || '%100 Pamuk';
          const fabEn = document.getElementById('epFabricEn').value.trim() || fabTr;
          const fabRu = document.getElementById('epFabricRu').value.trim() || fabEn;
          const skuVal = document.getElementById('epSku').value.trim().toUpperCase() || prod.sku;
          const primaryImg = draftImages[0] || prod.image;
          if (!draftImages.length) draftImages = [primaryImg];
          if (draftColors.length === 1) syncFirstColorFromDraft();
          const validColors = draftColors
            .filter((col) => col && (col.image || (Array.isArray(col.images) && col.images.length) || (col.tr || '').trim().length > 0))
            .map((col, i) => {
              const n = (col.tr || '').trim();
              const d = n ? colorDict[n.toLowerCase()] : null;
              const colImgs = ensureColorImages(col, primaryImg);
              return {
                key: col.key || `c${i}_${n.toLowerCase().replace(/[^a-z0-9]/g, '') || i}`,
                tr: n,
                en: (col.en && col.en.trim()) ? col.en.trim() : (d ? d.en : n),
                ru: (col.ru && col.ru.trim()) ? col.ru.trim() : (d ? d.ru : n),
                hex: col.hex || (d ? d.hex : '#444444'),
                image: colImgs[0] || primaryImg,
                images: colImgs.slice()
              };
            });
          const colors = validColors.length ? validColors : [{ key: 'default', tr: '', en: '', ru: '', hex: '#181818', image: primaryImg, images: draftImages.slice() }];
          const selectedCat = document.getElementById('epCat').value;
          const item = {
            id: prod.id, sku: skuVal,
            category: selectedCat, isNew: document.getElementById('epIsNew').checked,
            hidden: Boolean(document.getElementById('epHidden') && document.getElementById('epHidden').checked),
            packSize: Math.max(1, Number(document.getElementById('epPack').value) || 4),
            sizes: document.getElementById('epSizes').value.split(',').map((s) => s.trim()).filter(Boolean),
            image: colors[0].image || primaryImg,
            images: colors[0].images.slice(),
            title: { tr: nameTr, en: nameEn, ru: nameRu },
            fabric: { tr: fabTr, en: fabEn, ru: fabRu },
            colors
          };
          if (isNew) state.products.unshift(item);
          else { const ix = state.products.findIndex((x) => x.id === prod.id); if (ix >= 0) state.products[ix] = item; }
          const wantPublishNow = e.currentTarget && e.currentTarget.dataset.publishNow === '1';
          if (e.currentTarget) delete e.currentTarget.dataset.publishNow;
          state.editingProductId = null;
          saveAll();
          if (state.route.page === 'category' && selectedCat && state.route.cat !== 'new' && state.route.cat !== selectedCat) {
            navigateToCategory(selectedCat, '');
          } else {
            refreshActiveView();
          }
          renderEditor();
          renderCloudBar();
          if (wantPublishNow && window.__MELODY_CLOUD__ && window.__MELODY_CLOUD__.isOwner()) {
            window.__MELODY_CLOUD__.saveNow({ config: state.config, categories: state.categories, products: state.products });
          } else {
            showToast('Ürün kaydedildi.');
          }
        });
        return;
      }

      body.innerHTML = `
        <button type="button" class="t-btn" id="edAddProdBtn" style="margin-bottom:14px;">+ Yeni Ürün & Resim Ekle</button>
        ${state.products.map((p, idx) => `
          <div class="ed-prod-row${p.hidden ? ' is-hidden-prod' : ''}">
            <img src="${p.image}" alt="${esc(p.title.tr)}" />
            <div style="min-width:0;">
              <div style="font-size:11px;color:var(--ink-muted);display:flex;align-items:center;gap:5px;">
                <span>${esc(p.sku)}</span>
                ${p.hidden ? `<span class="ed-hidden-pill">Gizli</span>` : ''}
              </div>
              <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(p.title.tr)}</div>
            </div>
            <div class="ed-prod-actions">
              <button type="button" class="ed-mini" data-ep-move="${esc(p.id)}" data-move-dir="-1" ${idx === 0 ? 'disabled' : ''} title="Yukarı taşı" aria-label="Yukarı taşı">↑</button>
              <button type="button" class="ed-mini" data-ep-move="${esc(p.id)}" data-move-dir="1" ${idx === state.products.length - 1 ? 'disabled' : ''} title="Aşağı taşı" aria-label="Aşağı taşı">↓</button>
              <button type="button" class="ed-mini${p.hidden ? ' ed-mini--dark' : ''}" data-ep-toggle-hide="${esc(p.id)}">${p.hidden ? 'Göster' : 'Gizle'}</button>
              <button type="button" class="ed-mini" data-ep-edit="${esc(p.id)}">Düzenle</button>
              <button type="button" class="ed-mini" data-ep-del="${esc(p.id)}">Sil</button>
            </div>
          </div>`).join('')}
      `;
      document.getElementById('edAddProdBtn').addEventListener('click', () => { state.editingProductId = '__NEW__'; renderEditor(); });
      body.querySelectorAll('[data-ep-move]').forEach((b) => b.addEventListener('click', () => {
        if (moveProduct(b.dataset.epMove, Number(b.dataset.moveDir))) {
          refreshActiveView();
          renderEditor();
        }
      }));
      body.querySelectorAll('[data-ep-toggle-hide]').forEach((b) => b.addEventListener('click', () => {
        const prod = state.products.find((x) => x.id === b.dataset.epToggleHide);
        if (!prod) return;
        prod.hidden = !prod.hidden;
        saveAll();
        refreshActiveView();
        renderEditor();
        showToast(prod.hidden ? 'Model gizlendi (canlı sitede görünmez).' : 'Model tekrar yayında.');
      }));
      body.querySelectorAll('[data-ep-edit]').forEach((b) => b.addEventListener('click', () => { state.editingProductId = b.dataset.epEdit; renderEditor(); }));
      body.querySelectorAll('[data-ep-del]').forEach((b) => b.addEventListener('click', () => {
        state.products = state.products.filter((x) => x.id !== b.dataset.epDel);
        saveAll(); refreshActiveView(); renderEditor();
      }));
      return;
    }

    /* -------- TAB 4: YAZILAR & İLETİŞİM (TÜM BUTON/MENÜ YAZILARI + WHATSAPP/IG) -------- */
    if (state.editorTab === 'texts' || state.editorTab === 'contact') {
      const editableKeys = [
        { k: 'navCategories', label: 'Sol Üst Açılır Menü Başlığı' },
        { k: 'navContact', label: 'İletişim Menü Başlığı' },
        { k: 'navSearch', label: 'Arama Butonu Yazısı' },
        { k: 'waMessageBtn', label: 'Ürün Resim Altı WhatsApp Butonu' },
        { k: 'waProductBtn', label: 'Ürün Detay Ana WhatsApp Butonu' },
        { k: 'joinMailing', label: 'Alt Bilgi Bülten Yazısı' }
      ];
      const getVal = (lang, key) => (c.uiTexts[lang] && c.uiTexts[lang][key]) || I18N[lang][key] || '';

      body.innerHTML = `
        <div class="ed-section">
          <div class="ed-section__title">İletişim & WhatsApp Hattı</div>
          <div class="ed-input-row"><label>WhatsApp Numarası (Ülke koduyla)</label><input type="text" id="ecWa" value="${esc(c.whatsappNumber)}" /></div>
          <div class="ed-input-row"><label>Instagram Kullanıcı Adı</label><input type="text" id="ecIg" value="${esc(c.instagramHandle)}" /></div>
          <div class="ed-input-row"><label>Telegram Kullanıcı Adı (opsiyonel)</label><input type="text" id="ecTg" value="${esc(c.telegramHandle)}" /></div>
          <div class="ed-input-row"><label>E-posta (opsiyonel)</label><input type="email" id="ecMail" value="${esc(c.emailDisplay)}" /></div>
        </div>
        <div class="ed-section">
          <div class="ed-section__title">Site Menü & Buton Yazıları (TR / EN / RU)</div>
          ${editableKeys.map((item) => `
            <div class="ed-input-row">
              <label>${item.label}</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
                <input type="text" placeholder="TR" data-uit-lang="tr" data-uit-key="${item.k}" value="${esc(getVal('tr', item.k))}" />
                <input type="text" placeholder="EN" data-uit-lang="en" data-uit-key="${item.k}" value="${esc(getVal('en', item.k))}" />
                <input type="text" placeholder="RU" data-uit-lang="ru" data-uit-key="${item.k}" value="${esc(getVal('ru', item.k))}" />
              </div>
            </div>
          `).join('')}
        </div>
      `;
      document.getElementById('ecWa').addEventListener('input', (e) => { c.whatsappNumber = e.target.value; saveAll(); refreshActiveView(); });
      document.getElementById('ecIg').addEventListener('input', (e) => { c.instagramHandle = e.target.value; saveAll(); refreshActiveView(); });
      document.getElementById('ecTg').addEventListener('input', (e) => { c.telegramHandle = e.target.value; saveAll(); refreshActiveView(); });
      document.getElementById('ecMail').addEventListener('input', (e) => { c.emailDisplay = e.target.value; saveAll(); refreshActiveView(); });
      body.querySelectorAll('[data-uit-key]').forEach((inp) => inp.addEventListener('input', () => {
        const lg = inp.dataset.uitLang;
        const ky = inp.dataset.uitKey;
        if (!c.uiTexts[lg]) c.uiTexts[lg] = {};
        c.uiTexts[lg][ky] = inp.value;
        saveAll(); refreshActiveView();
      }));
      return;
    }

    /* -------- TAB 5: YEDEK -------- */
    if (state.editorTab === 'export') {
      body.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <p style="margin:0 0 6px;font-size:12px;color:var(--ink-muted);line-height:1.5;">
            Üstten <strong>GitHub Bağla</strong> ile 1 kez bağlandıktan sonra alttaki <strong>Canlıya Kaydet</strong> butonuna basman yeterli — tamamen ücretsiz ve kotasızdır. İstersen aşağıdan telefonuna yedek alabilirsin:
          </p>
          <button type="button" class="t-btn t-btn--outline" id="exEditBtn">Düzenlenebilir HTML Yedek İndir</button>
          <button type="button" class="t-btn t-btn--outline" id="exCodeBtn">HTML Kodunu Göster / Kopyala</button>
          <button type="button" class="t-btn t-btn--outline" id="exResetBtn">Varsayılanlara Sıfırla</button>
        </div>
      `;
      document.getElementById('exEditBtn').addEventListener('click', () => { triggerDownload('melody-export-editor.html', generateExportHtml(false)); showToast('Düzenlenebilir yedek indiriliyor.'); });
      document.getElementById('exCodeBtn').addEventListener('click', () => { document.getElementById('exportCodeTextarea').value = generateExportHtml(false); openDrawer('exportCodeModal'); });
      document.getElementById('exResetBtn').addEventListener('click', () => {
        const base = window.__MELODY_SAVED_STATE__ ? normalizeStateObj(window.__MELODY_SAVED_STATE__) : { config: clone(DEFAULT_CONFIG), categories: clone(DEFAULT_CATEGORIES), products: clone(DEFAULT_PRODUCTS) };
        state.config = base.config;
        state.categories = base.categories;
        state.products = base.products;
        try { localStorage.removeItem(STORAGE_KEY); } catch {}
        idbDel(STORAGE_KEY);
        refreshActiveView(); renderEditor(); showToast('Sıfırlandı.');
      });
    }
  }

  function refreshActiveView() {
    renderBrandAndChrome();
    if (state.route.page === 'home') renderHome();
    else if (state.route.page === 'category') renderCategoryPage();
    else if (state.route.page === 'product') renderProductPage();
    else if (state.route.page === 'contact') renderContactPage();
  }

  /* ==================== EVENTS & SCROLL BEHAVIOR ==================== */
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const hd = document.getElementById('siteHeader');
    if (state.route.page === 'home') hd.classList.toggle('is-solid', y > 40);
    else hd.classList.add('is-solid');
    if (!hd.classList.contains('menu-open')) {
      if (y > 140 && y > lastY) hd.classList.add('is-hidden-scroll');
      else hd.classList.remove('is-hidden-scroll');
    }
    lastY = y;
  }, { passive: true });

  document.getElementById('megaMenuTrigger').addEventListener('click', toggleMegaMenu);
  document.getElementById('megaBackdrop').addEventListener('click', closeMegaMenu);
  document.getElementById('drawerBackdrop').addEventListener('click', closeAllDrawers);
  document.getElementById('openMobileMenuBtn').addEventListener('click', openMobileMenu);
  document.getElementById('openFavoritesBtn').addEventListener('click', openFavoritesDrawer);
  document.getElementById('openFilterBtn').addEventListener('click', () => { renderFilterDrawer(); openDrawer('filterDrawer'); });
  document.getElementById('applyFilterBtn').addEventListener('click', closeAllDrawers);
  document.getElementById('resetFilterBtn').addEventListener('click', () => { state.filterColorKey = ''; state.route.q = ''; renderCategoryPage(); renderFilterDrawer(); });
  document.getElementById('pdpBackBtn').addEventListener('click', () => navigateToCategory(state.prevCategoryRoute.cat, state.prevCategoryRoute.q));

  document.getElementById('openSearchBtn').addEventListener('click', () => {
    closeLangDropdowns();
    closeMegaMenu();
    document.getElementById('searchOverlay').classList.add('is-open');
    document.getElementById('megaBackdrop').classList.add('is-open');
    document.getElementById('siteHeader').classList.add('menu-open');
    document.getElementById('globalSearchInput').focus();
  });
  document.getElementById('closeSearchBtn').addEventListener('click', closeMegaMenu);
  document.getElementById('globalSearchInput').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    const res = q ? state.products.filter((p) => isProductVisible(p) && `${p.sku} ${p.title.tr} ${p.title.en} ${p.title.ru || ''}`.toLowerCase().includes(q)).slice(0, 4) : [];
    document.getElementById('searchResultsGrid').innerHTML = res.map((p) => `
      <article class="t-card" data-search-go="${esc(p.id)}">
        <div class="t-card__media"><img src="${p.image}" alt="${esc(loc(p.title))}" /></div>
        <div class="t-card__info">
          <div class="t-card__title">${esc(loc(p.title))}</div>
          <a href="${getProductWaUrl(p)}" target="_blank" rel="noopener noreferrer" class="t-card__wa-btn" data-wa-btn>
            ${WA_ICON_SVG}
            <span>${esc(t('waMessageBtn'))}</span>
          </a>
        </div>
      </article>`).join('');
    document.querySelectorAll('[data-search-go]').forEach((b) => b.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-wa-btn]')) return;
      closeMegaMenu();
      navigateToProduct(b.dataset.searchGo);
    }));
  });

  document.getElementById('openCountryBtn').addEventListener('click', () => {
    document.getElementById('countryGrid').innerHTML = COUNTRIES.map((c) => `
      <button type="button" class="country-item ${c === state.country ? 'is-active' : ''}" data-pick-country="${esc(c)}">${esc(c)}</button>`).join('');
    document.querySelectorAll('[data-pick-country]').forEach((b) => b.addEventListener('click', () => {
      state.country = b.dataset.pickCountry;
      saveAll(); renderBrandAndChrome(); closeAllDrawers();
    }));
    openDrawer('countryModal');
  });

  document.getElementById('openMailingBtn').addEventListener('click', () => openDrawer('mailingModal'));
  document.getElementById('mailingForm').addEventListener('submit', (e) => { e.preventDefault(); e.target.reset(); closeAllDrawers(); showToast(t('subscribedToast')); });
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const comp = document.getElementById('cCompany').value.trim();
    const mail = document.getElementById('cEmail').value.trim();
    const phone = document.getElementById('cPhone').value.trim();
    const msg = document.getElementById('cMessage').value.trim();
    const fullText = [
      `${state.config.brandName} (${state.country})`,
      name ? `${t('fName')}: ${name}` : '',
      comp ? `${t('fCompany')}: ${comp}` : '',
      phone ? `${t('fPhone')}: ${phone}` : '',
      mail ? `${t('fEmail')}: ${mail}` : '',
      msg
    ].filter(Boolean).join('\n');
    showToast(t('sentToast'));
    window.open(getWaUrl(fullText, true), '_blank', 'noopener,noreferrer');
  });

  const edBtn = document.getElementById('openEditorBtn');
  if (edBtn) edBtn.addEventListener('click', () => openEditor('home'));
  const edCloudSave = document.getElementById('edQuickSaveCloudBtn');
  if (edCloudSave) edCloudSave.addEventListener('click', () => {
    const openProdForm = document.getElementById('edProdForm');
    if (openProdForm && state.editingProductId) {
      openProdForm.dataset.publishNow = '1';
      if (typeof openProdForm.requestSubmit === 'function') openProdForm.requestSubmit();
      else openProdForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      return;
    }
    const cloud = window.__MELODY_CLOUD__;
    if (!cloud) { showToast('Canlı bağlantı hazırlanıyor...'); return; }
    if (!cloud.isOwner()) { cloud.signIn(); return; }
    cloud.saveNow({ config: state.config, categories: state.categories, products: state.products });
  });
  const cpCode = document.getElementById('copyExportCodeBtn');
  if (cpCode) cpCode.addEventListener('click', () => {
    const ta = document.getElementById('exportCodeTextarea'); ta.select();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).catch(() => {});
    showToast('Kopyalandı.');
  });
  document.querySelectorAll('[data-ed-tab]').forEach((b) => b.addEventListener('click', () => { state.editorTab = b.dataset.edTab; state.editingProductId = null; renderEditor(); renderCloudBar(); }));

  document.querySelectorAll('#viewToggle button').forEach((b) => b.addEventListener('click', () => {
    state.gridCols = Number(b.dataset.cols);
    renderCategoryPage();
  }));

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLangDropdowns(); closeMegaMenu(); closeAllDrawers(); } });

  document.body.addEventListener('change', async (e) => {
    const hsInp = e.target.closest('[data-direct-hs-img]');
    if (hsInp && hsInp.files && hsInp.files[0]) {
      try {
        const sections = ensureHomeSections(state.config);
        const sec = sections.find((s) => s.id === hsInp.dataset.directHsImg);
        if (!sec) return;
        sec.img = await resizeImageFile(hsInp.files[0], 960, 0.78);
        saveAll();
        renderHome();
        showToast('Ana sayfa fotoğrafı güncellendi.');
      } catch {
        showToast('Fotoğraf yüklenemedi.');
      }
      return;
    }

    const hbInp = e.target.closest('[data-direct-hb-img]');
    if (hbInp && hbInp.files && hbInp.files[0]) {
      try {
        const key = hbInp.dataset.directHbImg;
        state.config.homeBlocks[key] = await resizeImageFile(hbInp.files[0], 840, 0.82);
        saveAll();
        renderHome();
        showToast('Vitrin fotoğrafı güncellendi.');
      } catch {
        showToast('Fotoğraf yüklenemedi.');
      }
      return;
    }

    const prodInp = e.target.closest('[data-direct-prod-img]');
    if (prodInp && prodInp.files && prodInp.files.length) {
      try {
        const prod = state.products.find((x) => x.id === prodInp.dataset.directProdImg);
        if (!prod) return;
        const files = Array.from(prodInp.files);
        if (!Array.isArray(prod.colors) || !prod.colors.length) {
          prod.colors = [{ key: 'default', tr: '', en: '', ru: '', hex: '#181818', image: prod.image, images: ensureProductImages(prod) }];
        }
        const savedKey = state.cardColorMap[prod.id];
        const targetCol = prod.colors.find((c) => c.key === savedKey) || prod.colors[0];
        const colList = ensureColorImages(targetCol, prod.image);
        let added = 0;
        for (const f of files) {
          const dataUrl = await resizeImageFile(f, 760, 0.80);
          colList.push(dataUrl);
          added++;
        }
        targetCol.images = colList;
        targetCol.image = colList[0];
        if (prod.colors[0] && prod.colors[0].key === targetCol.key) prod.image = colList[0];
        saveAll();
        refreshActiveView();
        showToast(added === 1 ? 'Bu renge 1 fotoğraf eklendi.' : `Bu renge ${added} fotoğraf eklendi.`);
      } catch {
        showToast('Fotoğraf yüklenemedi.');
      }
    }
  });

  document.body.addEventListener('click', (e) => {
    const hsMoveBtn = e.target.closest('[data-hs-move]');
    if (hsMoveBtn) {
      e.preventDefault();
      e.stopPropagation();
      const sid = hsMoveBtn.dataset.hsMove;
      const dir = Number(hsMoveBtn.dataset.moveDir);
      const sections = ensureHomeSections(state.config);
      const visible = sections.filter((s) => s && s.visible !== false);
      const vIdx = visible.findIndex((s) => s.id === sid);
      const nIdx = vIdx + dir;
      if (vIdx >= 0 && nIdx >= 0 && nIdx < visible.length) {
        const fromIdx = sections.findIndex((s) => s.id === visible[vIdx].id);
        const toIdx = sections.findIndex((s) => s.id === visible[nIdx].id);
        if (fromIdx >= 0 && toIdx >= 0) {
          const tmp = sections[fromIdx];
          sections[fromIdx] = sections[toIdx];
          sections[toIdx] = tmp;
          saveAll();
          renderHome();
          showToast('Ana sayfa sırası güncellendi.');
        }
      }
      return;
    }

    const cardMoveBtn = e.target.closest('[data-card-move]');
    if (cardMoveBtn) {
      e.preventDefault();
      e.stopPropagation();
      const pid = cardMoveBtn.dataset.cardMove;
      const dir = Number(cardMoveBtn.dataset.moveDir);
      const visibleIds = getCategoryProducts().map((x) => x.id);
      if (moveProduct(pid, dir, visibleIds)) {
        renderCategoryPage();
        showToast('Sıralama güncellendi.');
      }
      return;
    }

    const cardHideBtn = e.target.closest('[data-card-hide]');
    if (cardHideBtn) {
      e.preventDefault();
      e.stopPropagation();
      const pid = cardHideBtn.dataset.cardHide;
      const prod = state.products.find((x) => x.id === pid);
      if (!prod) return;
      prod.hidden = !prod.hidden;
      saveAll();
      renderCategoryPage();
      if (document.getElementById('editorDrawer') && document.getElementById('editorDrawer').classList.contains('is-open')) {
        if (!state.editingProductId) renderEditor();
      }
      showToast(prod.hidden ? 'Model gizlendi (canlı sitede görünmez).' : 'Model tekrar yayında.');
      return;
    }

    const moreColorsBtn = e.target.closest('[data-toggle-more-colors]');
    if (moreColorsBtn) {
      e.preventDefault();
      e.stopPropagation();
      const mapKey = moreColorsBtn.dataset.toggleMoreColors;
      state.expandedColorsMap[mapKey] = !state.expandedColorsMap[mapKey];
      if (mapKey.startsWith('pdp:')) renderProductPage();
      else renderCategoryPage();
      return;
    }

    const cardColBtn = e.target.closest('[data-card-col]');
    if (cardColBtn) {
      e.preventDefault();
      e.stopPropagation();
      const pid = cardColBtn.dataset.cardProd;
      const ckey = cardColBtn.dataset.cardCol;
      state.cardColorMap[pid] = ckey;
      const prod = state.products.find((x) => x.id === pid);
      const card = cardColBtn.closest('.t-card');
      if (prod && card) {
        const colObj = (prod.colors || []).find((c) => c.key === ckey) || prod.colors[0];
        if (colObj) {
          const imgEl = card.querySelector('.t-card__media img');
          if (imgEl && (colObj.image || prod.image)) imgEl.src = colObj.image || prod.image;
          const titleEl = card.querySelector('.t-card__title');
          if (titleEl) titleEl.textContent = loc(prod.title);
          const waEl = card.querySelector('.t-card__wa-btn');
          if (waEl) waEl.href = getProductWaUrl(prod, colObj);
        }
        card.querySelectorAll('.color-thumb-btn').forEach((b) => {
          const active = b.dataset.cardCol === ckey;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
      return;
    }

    if (e.target.closest('[data-stop-route]') || e.target.closest('.onpage-photo-badge') || e.target.closest('.onpage-pdp-bar')) {
      closeLangDropdowns();
      return;
    }
    if (e.target.closest('[data-wa-btn]')) { closeLangDropdowns(); return; }

    const langTrig = e.target.closest('[data-lang-trigger]');
    if (langTrig) {
      const dd = langTrig.closest('[data-lang-dropdown]');
      if (dd) {
        const willOpen = !dd.classList.contains('is-open');
        closeLangDropdowns(dd);
        dd.classList.toggle('is-open', willOpen);
        langTrig.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      }
      return;
    }

    const langBtn = e.target.closest('[data-set-lang]');
    if (langBtn) { setLanguage(langBtn.dataset.setLang); return; }

    if (!e.target.closest('[data-lang-dropdown]')) closeLangDropdowns();

    if (e.target.closest('[data-close-drawers]')) { closeAllDrawers(); return; }
    if (e.target.closest('[data-route-home]')) { e.preventDefault(); closeMegaMenu(); closeAllDrawers(); navigateHome(); return; }
    const catBtn = e.target.closest('[data-route-cat]');
    if (catBtn) { closeMegaMenu(); closeAllDrawers(); navigateToCategory(catBtn.dataset.routeCat, ''); return; }
    const pageBtn = e.target.closest('[data-route-page]');
    if (pageBtn && pageBtn.dataset.routePage === 'contact') { closeMegaMenu(); closeAllDrawers(); navigateToContact(); return; }
    const prodBtn = e.target.closest('[data-open-product]');
    if (prodBtn) { navigateToProduct(prodBtn.dataset.openProduct); return; }
  });

  renderBrandAndChrome();
  (function applyInitialHash() {
    const h = window.location.hash || '';
    const catMatch = h.match(/^#\/kategori\/([^/?#]+)/);
    const prodMatch = h.match(/^#\/urun\/([^/?#]+)/);
    if (catMatch) {
      navigateToCategory(decodeURIComponent(catMatch[1]), '');
    } else if (prodMatch && state.products.some((p) => p.id === decodeURIComponent(prodMatch[1]) && isProductVisible(p))) {
      navigateToProduct(decodeURIComponent(prodMatch[1]));
    } else if (h === '#/iletisim') {
      navigateToContact();
    } else {
      renderHome();
      syncHeaderMode();
    }
  })();

  let cloudStateApplied = false;

  function openTokenModal() {
    const inp = document.getElementById('ghTokenInput');
    const err = document.getElementById('ghTokenErr');
    if (inp) inp.value = '';
    if (err) { err.style.display = 'none'; err.textContent = ''; }
    openDrawer('ghTokenModal');
    if (inp) setTimeout(() => inp.focus(), 60);
  }

  const ghForm = document.getElementById('ghTokenForm');
  if (ghForm) {
    ghForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const inp = document.getElementById('ghTokenInput');
      const err = document.getElementById('ghTokenErr');
      const btn = document.getElementById('ghTokenSubmitBtn');
      const tok = inp ? inp.value.trim() : '';
      if (!tok || !window.__MELODY_CLOUD__ || !window.__MELODY_CLOUD__.connectWithToken) return;
      if (btn) { btn.disabled = true; btn.textContent = 'Kontrol ediliyor...'; }
      if (err) err.style.display = 'none';
      const res = await window.__MELODY_CLOUD__.connectWithToken(tok);
      if (btn) { btn.disabled = false; btn.textContent = 'Bağlan ve Kaydet'; }
      if (res && res.ok) {
        closeAllDrawers();
        openEditor(state.editorTab || 'home');
      } else if (err) {
        err.textContent = (res && res.error) || 'Bağlanamadı.';
        err.style.display = 'block';
      }
    });
  }

  function renderCloudBar(detail) {
    const bar = document.getElementById('edCloudBar');
    if (!bar) return;
    const cloud = window.__MELODY_CLOUD__;
    const info = detail || {
      user: cloud ? cloud.getUser() : null,
      isOwner: cloud ? cloud.isOwner() : false,
      syncState: cloud ? cloud.getStatus().state : 'idle',
      syncMsg: cloud ? cloud.getStatus().msg : ''
    };
    const footBtn = document.getElementById('edQuickSaveCloudBtn');
    const isEditingForm = Boolean(state.editingProductId && document.getElementById('edProdForm'));
    if (!info.isOwner) {
      bar.innerHTML = `
        <span class="ed-cloud-status"><span class="ed-cloud-dot"></span>Kotasız canlı kayıt için bağlan</span>
        <button type="button" class="ed-cloud-btn" id="edCloudSignInBtn">GitHub Bağla</button>
      `;
      if (footBtn) footBtn.textContent = isEditingForm ? 'Ürünü Kaydet' : 'GitHub Bağla & Canlıya Kaydet';
      const b = document.getElementById('edCloudSignInBtn');
      if (b) b.addEventListener('click', openTokenModal);
    } else {
      const dotCls = info.syncState === 'saving'
        ? 'ed-cloud-dot--saving'
        : (info.syncState === 'error' ? 'ed-cloud-dot--err' : 'ed-cloud-dot--ok');
      const statusTxt = info.syncMsg || 'GitHub Bağlı · Canlıya hazır';
      bar.innerHTML = `
        <span class="ed-cloud-status"><span class="ed-cloud-dot ${dotCls}"></span>${esc(statusTxt)}</span>
        <button type="button" class="ed-cloud-btn ed-cloud-btn--outline" id="edCloudSignOutBtn">Çıkış</button>
      `;
      if (footBtn) {
        footBtn.textContent = isEditingForm
          ? 'Ürünü Kaydet & Canlıya Al'
          : (info.syncState === 'saving' ? 'Kaydediliyor...' : 'Canlıya Kaydet');
      }
      const b = document.getElementById('edCloudSignOutBtn');
      if (b) b.addEventListener('click', () => window.__MELODY_CLOUD__ && window.__MELODY_CLOUD__.signOut());
    }
  }

  window.addEventListener('melody-cloud-status', (e) => renderCloudBar(e.detail));
  renderCloudBar();

  window.__MELODY_APP_HOOKS__ = {
    getPayload: () => ({
      config: state.config,
      categories: state.categories,
      products: state.products
    }),
    openTokenModal,
    toast: showToast
  };

  if (IS_EDIT_SESSION) {
    const publishedAt = Number((window.__MELODY_SAVED_STATE__ && window.__MELODY_SAVED_STATE__.publishedAt) || 0);
    idbGet(STORAGE_KEY).then((idbSaved) => {
      if (cloudStateApplied) return;
      if (idbSaved && idbSaved.config && Array.isArray(idbSaved.products)) {
        const localAt = Number(idbSaved.updatedAt || 0);
        if (publishedAt && (!localAt || localAt <= publishedAt)) return;
        const norm = normalizeStateObj(idbSaved);
        state.config = norm.config;
        state.categories = norm.categories;
        state.products = norm.products;
        refreshActiveView();
        if (document.getElementById('editorDrawer') && document.getElementById('editorDrawer').classList.contains('is-open')) {
          if (!state.editingProductId) renderEditor();
        }
      }
    });
  }
})();
