/* ------------------------------------------------------------------
   rasha-melh · data layer
   One interface, two back ends:
     · DemoStore    – browser only (localStorage). Used until Firebase is set.
     · FirebaseStore – Firestore + Auth. Turned on by filling FIREBASE_CONFIG.
   Documents are namespaced by tenant so the same project can host more
   restaurants later:  restaurants/{tenant}/menu/{item}
                       restaurants/{tenant}/orders/{order}
                       restaurants/{tenant}/settings/main
   ------------------------------------------------------------------ */

import { categories as SEED_CATEGORIES, items as SEED_ITEMS } from './menu-data.js?v=3';

export const TENANT = 'eldemashki';

/* Fill this with the restaurant's Firebase project to go live.
   Everything else in the app keeps working unchanged. */
export const FIREBASE_CONFIG = null;

const KEY = {
  menu: 'ed.menu.v3',
  settings: 'ed.settings.v2',
  orders: 'ed.orders.v2',
  seq: 'ed.seq.v2',
  session: 'ed.session.v2',
  cart: 'ed.cart.v2',
};

export const DEFAULT_SETTINGS = {
  name: 'الدمشقي',
  tagline: 'شاورما سورية · فتة · عماريا',
  about:
    'مطعم الدمشقي للمأكولات السورية في دمنهور — شاورما، فتة، عماريا وبوكسات، وفرعين على مدار اليوم.',
  // الخط الساخن الرسمي للمطعم (من صفحتهم)
  phone: '17871',
  // واتساب الفرع الرئيسي — بيستخدم كرقم عام، وكل فرع له رقمه في branches
  whatsapp: '01055719521',
  address: 'دمنهور، البحيرة',
  mapsUrl: 'https://maps.google.com/?q=%D9%85%D8%B7%D8%B9%D9%85+%D8%A7%D9%84%D8%AF%D9%85%D8%B4%D9%82%D9%8A+%D8%AF%D9%85%D9%86%D9%87%D9%88%D8%B1',
  currency: 'ج.م',
  deliveryFee: 15,
  minOrder: 60,
  freeDeliveryOver: 0,
  prepMinutes: 35,
  acceptOrders: true,
  // المطعم شغال ٢٤ ساعة — العلم ده بيخلي الحالة والمواعيد تتكتب "٢٤ ساعة" بدل ساعة فتح وقفل
  hours24: true,
  // 0 = Sunday … 6 = Saturday. close < open means it runs past midnight.
  hours: [
    { day: 6, open: '00:00', close: '23:59', closed: false },
    { day: 0, open: '00:00', close: '23:59', closed: false },
    { day: 1, open: '00:00', close: '23:59', closed: false },
    { day: 2, open: '00:00', close: '23:59', closed: false },
    { day: 3, open: '00:00', close: '23:59', closed: false },
    { day: 4, open: '00:00', close: '23:59', closed: false },
    { day: 5, open: '00:00', close: '23:59', closed: false },
  ],
  // الفرعين — الزائر بيختار فرعه، والطلب بيتبعت باسم الفرع
  branches: [
    {
      id: 'club',
      name: 'فرع النادي',
      main: true,
      short: 'أمام النادي الاجتماعي',
      addr: 'شارع صيدلية مني المر، بجوار بنزينة موبيل، أمام النادي الاجتماعي، دمنهور',
      phones: ['0453149997', '0453149998', '0453149992', '01094956760', '01024269921', '01060646298'],
      whatsapp: '01055719521',
    },
    {
      id: 'rawahib',
      name: 'فرع الراهبات',
      short: 'منتصف شارع الراهبات',
      addr: 'منتصف شارع الراهبات، دمنهور',
      phones: ['0453233369', '0453220067', '0453233808', '0453222381', '01021137267'],
      whatsapp: '01060646298',
    },
  ],
  extras: [
    { id: 'toumiya', name: 'تومية زيادة', price: 10, cats: ['shawarma', 'fatta', 'boxes', 'amaraya'] },
    { id: 'mokhalel', name: 'مخلل زيادة', price: 5, cats: ['shawarma', 'fatta', 'boxes', 'amaraya'] },
    { id: 'fries', name: 'بطاطس فرايز زيادة', price: 20, cats: ['boxes', 'amaraya'] },
    { id: 'mozzarella', name: 'جبنة موتزريلا', price: 20, cats: ['shawarma', 'boxes'] },
    { id: 'spicy', name: 'صوص حار', price: 5, cats: ['shawarma', 'fatta', 'boxes', 'amaraya'] },
  ],
  // عروض: صنف أو قسم أو المنيو كله، بنسبة أو بسعر جديد، بتاريخ انتهاء اختياري
  offers: [],
  // Demo-only admin credential. Real deployments use Firebase Auth instead.
  admin: { mode: 'demo', user: 'admin', passHash: '76cf556361b11c4c18625580d5c04c79dff8d68a959dcc4f9401a07eec744330' },
};

export const ORDER_STATUS = [
  { id: 'new', label: 'جديد', tone: 'hot' },
  { id: 'preparing', label: 'بيتحضّر', tone: 'warm' },
  { id: 'delivering', label: 'في الطريق', tone: 'cool' },
  { id: 'delivered', label: 'اتسلّم', tone: 'done' },
  { id: 'canceled', label: 'ملغي', tone: 'muted' },
];

export const statusLabel = (id) => (ORDER_STATUS.find((s) => s.id === id) || ORDER_STATUS[0]).label;

/* wa.me only understands a full international number. Egyptian local numbers
   start with 0 (01098665795) and wa.me cannot resolve them, so drop the trunk
   zero and add the country code. Anything already international is left alone. */
export const waNumber = (raw) => {
  let d = String(raw ?? '').replace(/\D/g, '');
  if (!d) return '';
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('20')) return d;
  if (d.startsWith('0')) return `20${d.slice(1)}`;
  if (d.length === 10 && d.startsWith('1')) return `20${d}`;
  return d;
};

/* tel: wants the number the way the phone dials it, so the local 01… stays. */
export const telNumber = (raw) => String(raw ?? '').replace(/[^\d+]/g, '');

/* tel: links work best with the full international form (+20…), so a local
   0-prefixed number becomes +20… and anything already international stays. */
export const telIntl = (raw) => {
  let d = String(raw ?? '').replace(/\D/g, '');
  if (!d) return '';
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('20')) return `+${d}`;
  if (d.startsWith('0')) return `+20${d.slice(1)}`;
  return `+${d}`;
};

const read = (k, fallback) => {
  try {
    const raw = localStorage.getItem(k);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {
    console.warn('storage full', e);
  }
};

const clone = (v) => JSON.parse(JSON.stringify(v));

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/* A few orders so the dashboard is not empty on a fresh demo install. */
function demoOrders() {
  const now = Date.now();
  const mk = (mins, o) => ({ ...o, createdAt: now - mins * 60000 });
  const line = (id, name, size, qty, unit, extras = []) => ({ itemId: id, name, size, qty, unit, extras });
  return [
    mk(6, {
      id: 'DM-1043',
      status: 'new',
      branch: 'فرع الراهبات',
      customer: { name: 'أحمد الشريف', phone: '01001234567', address: 'دمنهور، شارع الجيش، عمارة 12، الدور التالت' },
      lines: [line('sw-1', 'شاورما سوري فراخ', '', 2, 110), line('sw-4', 'شاورما مصري فراخ', '', 1, 55)],
      subtotal: 275,
      deliveryFee: 15,
      total: 290,
      note: 'من غير بصل',
      payment: 'cash',
    }),
    mk(18, {
      id: 'DM-1042',
      status: 'preparing',
      branch: 'فرع النادي',
      customer: { name: 'منة الله سامي', phone: '01122334455', address: 'دمنهور، شارع عبد السلام الشاذلي، برج النيل' },
      lines: [line('bx-2', 'وجبة شاورما عربي فراخ دبل', '', 1, 230)],
      subtotal: 230,
      deliveryFee: 15,
      total: 245,
      note: '',
      payment: 'cash',
    }),
    mk(42, {
      id: 'DM-1041',
      status: 'delivering',
      branch: 'فرع الراهبات',
      customer: { name: 'كريم عبد الله', phone: '01233445566', address: 'دمنهور، شارع الجمهورية، أمام مسجد النصر' },
      lines: [line('ft-3', 'فتة ميكس لحمة / فراخ', '', 1, 180), line('am-1', 'عماريا شاورما فراخ', '', 1, 135)],
      subtotal: 315,
      deliveryFee: 15,
      total: 330,
      note: 'كلمني قبل ما توصل',
      payment: 'cash',
    }),
    mk(95, {
      id: 'DM-1040',
      status: 'delivered',
      branch: 'فرع النادي',
      customer: { name: 'نور الهدى', phone: '01555667788', address: 'دمنهور، شارع الترعة، عمارة الأطباء' },
      lines: [line('bx-1', 'وجبة شاورما عربي فراخ سنجل', '', 2, 135)],
      subtotal: 270,
      deliveryFee: 15,
      total: 285,
      note: '',
      payment: 'cash',
    }),
  ];
}

class DemoStore {
  demo = true;

  constructor() {
    if (!localStorage.getItem(KEY.menu)) write(KEY.menu, SEED_ITEMS);
    if (!localStorage.getItem(KEY.settings)) write(KEY.settings, DEFAULT_SETTINGS);
    if (!localStorage.getItem(KEY.orders)) write(KEY.orders, demoOrders());
    if (!localStorage.getItem(KEY.seq)) write(KEY.seq, 1043);
  }

  async getCategories() {
    return clone(SEED_CATEGORIES);
  }

  async getMenu() {
    return read(KEY.menu, SEED_ITEMS);
  }

  async getSettings() {
    return { ...clone(DEFAULT_SETTINGS), ...read(KEY.settings, {}) };
  }

  async saveSettings(next) {
    write(KEY.settings, next);
  }

  async saveItem(item) {
    const menu = read(KEY.menu, SEED_ITEMS);
    const i = menu.findIndex((m) => m.id === item.id);
    if (i < 0) menu.push(item);
    else menu[i] = item;
    write(KEY.menu, menu);
  }

  async deleteItem(id) {
    write(KEY.menu, read(KEY.menu, SEED_ITEMS).filter((m) => m.id !== id));
  }

  async placeOrder(order) {
    const orders = read(KEY.orders, []);
    const seq = (read(KEY.seq, 1043) || 1043) + 1;
    write(KEY.seq, seq);
    const saved = { ...order, id: `RM-${seq}`, createdAt: Date.now(), status: 'new' };
    orders.unshift(saved);
    write(KEY.orders, orders.slice(0, 400));
    return saved;
  }

  async getOrder(id) {
    return read(KEY.orders, []).find((o) => o.id === id) || null;
  }

  async getOrders() {
    return read(KEY.orders, []);
  }

  async updateOrderStatus(id, status) {
    const orders = read(KEY.orders, []);
    const o = orders.find((x) => x.id === id);
    if (o) {
      o.status = status;
      o.updatedAt = Date.now();
      write(KEY.orders, orders);
    }
  }

  subscribeOrders(cb) {
    const emit = () => cb(read(KEY.orders, []));
    emit();
    const timer = setInterval(emit, 2500);
    const onStorage = (e) => e.key === KEY.orders && emit();
    window.addEventListener('storage', onStorage);
    return () => {
      clearInterval(timer);
      window.removeEventListener('storage', onStorage);
    };
  }

  async login(user, pass) {
    const s = await this.getSettings();
    const ok = user.trim() === s.admin.user && (await sha256(pass)) === s.admin.passHash;
    if (ok) sessionStorage.setItem(KEY.session, JSON.stringify({ at: Date.now() }));
    return ok;
  }

  isAuthed() {
    try {
      const s = JSON.parse(sessionStorage.getItem(KEY.session) || 'null');
      if (!s) return false;
      if (Date.now() - s.at > 12 * 3600 * 1000) {
        sessionStorage.removeItem(KEY.session);
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  logout() {
    sessionStorage.removeItem(KEY.session);
  }

  resetDemo() {
    Object.values(KEY).forEach((k) => localStorage.removeItem(k));
    Object.values(KEY).forEach((k) => sessionStorage.removeItem(k));
    location.reload();
  }
}

/* ------------------------------------------------------------------ */

class FirebaseStore {
  demo = false;
  constructor(cfg) {
    this.cfg = cfg;
    this.ready = null;
  }

  async init() {
    if (this.ready) return this.ready;
    this.ready = (async () => {
      const [{ initializeApp }, auth, fs] = await Promise.all([
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'),
      ]);
      this.app = initializeApp(this.cfg);
      this.auth = auth.getAuth(this.app);
      this.db = fs.getFirestore(this.app);
      this.fs = fs;
      this.authApi = auth;
      this.root = fs.doc(this.db, 'restaurants', TENANT);
      return this;
    })();
    return this.ready;
  }

  async getCategories() {
    return clone(SEED_CATEGORIES);
  }

  async getMenu() {
    await this.init();
    const snap = await this.fs.getDocs(this.fs.collection(this.db, 'restaurants', TENANT, 'menu'));
    if (snap.empty) {
      // First run: push the seed menu so the owner has something to edit.
      const batch = this.fs.writeBatch(this.db);
      SEED_ITEMS.forEach((it) => batch.set(this.fs.doc(this.db, 'restaurants', TENANT, 'menu', it.id), it));
      await batch.commit();
      return clone(SEED_ITEMS);
    }
    return snap.docs.map((d) => ({ ...d.data(), id: d.id }));
  }

  async getSettings() {
    await this.init();
    const snap = await this.fs.getDoc(this.fs.doc(this.db, 'restaurants', TENANT, 'settings', 'main'));
    return { ...clone(DEFAULT_SETTINGS), ...(snap.exists() ? snap.data() : {}) };
  }

  async saveSettings(next) {
    await this.init();
    const { admin, ...safe } = next;
    await this.fs.setDoc(this.fs.doc(this.db, 'restaurants', TENANT, 'settings', 'main'), safe, { merge: true });
  }

  async saveItem(item) {
    await this.init();
    await this.fs.setDoc(this.fs.doc(this.db, 'restaurants', TENANT, 'menu', item.id), item, { merge: true });
  }

  async deleteItem(id) {
    await this.init();
    await this.fs.deleteDoc(this.fs.doc(this.db, 'restaurants', TENANT, 'menu', id));
  }

  async placeOrder(order) {
    await this.init();
    const ref = await this.fs.addDoc(this.fs.collection(this.db, 'restaurants', TENANT, 'orders'), {
      ...order,
      createdAt: this.fs.serverTimestamp(),
      status: 'new',
    });
    return { ...order, id: ref.id, status: 'new' };
  }

  async getOrder(id) {
    await this.init();
    const snap = await this.fs.getDoc(this.fs.doc(this.db, 'restaurants', TENANT, 'orders', id));
    return snap.exists() ? { ...snap.data(), id: snap.id } : null;
  }

  async getOrders() {
    await this.init();
    const q = this.fs.query(
      this.fs.collection(this.db, 'restaurants', TENANT, 'orders'),
      this.fs.orderBy('createdAt', 'desc'),
      this.fs.limit(200)
    );
    const snap = await this.fs.getDocs(q);
    return snap.docs.map((d) => ({ ...d.data(), id: d.id, createdAt: d.data().createdAt?.toMillis?.() || Date.now() }));
  }

  async updateOrderStatus(id, status) {
    await this.init();
    await this.fs.updateDoc(this.fs.doc(this.db, 'restaurants', TENANT, 'orders', id), {
      status,
      updatedAt: this.fs.serverTimestamp(),
    });
  }

  subscribeOrders(cb) {
    let stop = () => {};
    (async () => {
      await this.init();
      const q = this.fs.query(
        this.fs.collection(this.db, 'restaurants', TENANT, 'orders'),
        this.fs.orderBy('createdAt', 'desc'),
        this.fs.limit(200)
      );
      stop = this.fs.onSnapshot(q, (snap) => {
        cb(snap.docs.map((d) => ({ ...d.data(), id: d.id, createdAt: d.data().createdAt?.toMillis?.() || Date.now() })));
      });
    })();
    return () => stop();
  }

  async login(email, pass) {
    await this.init();
    await this.authApi.signInWithEmailAndPassword(this.auth, email.trim(), pass);
    return true;
  }

  isAuthed() {
    return !!(this.auth && this.auth.currentUser);
  }

  async logout() {
    await this.init();
    await this.authApi.signOut(this.auth);
  }
}

export const store = FIREBASE_CONFIG ? new FirebaseStore(FIREBASE_CONFIG) : new DemoStore();
