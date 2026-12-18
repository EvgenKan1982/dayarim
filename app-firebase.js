// מחבר את האפליקציה ל-Firebase (Firestore + Authentication).
const V = '10.12.2';
const cfg = window.FIREBASE_CONFIG || {};
const configured = cfg.apiKey && !String(cfg.apiKey).startsWith('PASTE');
const FB = { configured };
try {
  if (configured) {
    const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
    const A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
    const app = initializeApp(cfg);
    const fs = F.getFirestore(app);
    const auth = A.getAuth(app);
    const wrap = s => ({ docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })), metadata: { fromCache: s.metadata.fromCache } });
    // orderBy נעשה בדפדפן כדי שלא יידרשו אינדקסים ב-Firestore
    const sortSnap = (s, ob) => { if (ob) { const [f, dir] = ob; s.docs.sort((x, y) => { const p = x.data()[f], q = y.data()[f]; return (p > q ? 1 : p < q ? -1 : 0) * (dir === 'desc' ? -1 : 1) }) } return s };
    const Q = (name, wh = [], ob = null) => {
      const ref = () => wh.length ? F.query(F.collection(fs, name), ...wh.map(w => F.where(...w))) : F.collection(fs, name);
      return {
        orderBy: (f, d) => Q(name, wh, [f, d || 'asc']),
        where: (a, op, b) => Q(name, [...wh, [a, op, b]], ob),
        onSnapshot: (cb, err) => F.onSnapshot(ref(), s => cb(sortSnap(wrap(s), ob)), err),
        get: async () => sortSnap(wrap(await F.getDocs(ref())), ob),
        add: async d => { const r = await F.addDoc(F.collection(fs, name), d); return { id: r.id } }
      };
    };
    const D = path => {
      const r = F.doc(fs, path), ws = s => ({ exists: s.exists(), data: () => s.data() || {} });
      return { get: async () => ws(await F.getDoc(r)), set: d => F.setDoc(r, d), update: d => F.updateDoc(r, d), delete: () => F.deleteDoc(r), onSnapshot: (cb, err) => F.onSnapshot(r, s => cb(ws(s)), err) };
    };
    FB.db = { collection: n => Q(n), doc: p => D(p) };
    FB.onAuth = cb => A.onAuthStateChanged(auth, cb);
    FB.anon = () => A.signInAnonymously(auth);
    FB.google = async () => {
      const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
      try { await A.signInWithPopup(auth, p) } catch (e) { if (String(e.code).includes('popup')) await A.signInWithRedirect(auth, p); else throw e }
    };
    FB.signOut = () => A.signOut(auth);
    A.getRedirectResult(auth).catch(() => {});
  }
} catch (e) { FB.error = e; }
window.FB = FB;
dispatchEvent(new Event('fb-ready'));
