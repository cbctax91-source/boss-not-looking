/* Official Apps-in-Toss (@apps-in-toss/web-framework) Adapter with standalone browser fallback */
(() => {
  const sdk = () => window.__AIT_SDK__ || window.AppsInToss || window.appsInToss || null;
  const inToss = () => {
    try {
      if (window.__AIT_SDK__) return true;
      if (typeof location !== 'undefined' && /[?&]toss=1\b/.test(location.search)) return true;
      if (typeof navigator !== 'undefined' && /AppsInToss|TossApp/i.test(navigator.userAgent || '')) return true;
    } catch (e) {}
    return false;
  };

  const HAPTIC_MAP = {
    tick: { type: 'tickWeak', ms: 10 },
    light: { type: 'softMedium', ms: 14 },
    warn: { type: 'wiggle', ms: 26 },
    impact: { type: 'tap', ms: 30 },
    hit: { type: 'error', ms: 80 },
    error: { type: 'error', ms: 80 },
    success: { type: 'success', ms: 22 }
  };

  function haptic(kind, msOverride) {
    const spec = HAPTIC_MAP[kind] || HAPTIC_MAP.light;
    const s = sdk();
    try {
      if (s && typeof s.generateHapticFeedback === 'function') {
        s.generateHapticFeedback({ type: spec.type });
        return true;
      }
      if (s && s.Device && typeof s.Device.triggerHaptic === 'function') {
        s.Device.triggerHaptic({ type: spec.type });
        return true;
      }
    } catch (e) {}
    try {
      const ms = typeof msOverride === 'number' ? msOverride : spec.ms;
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(ms);
        return true;
      }
    } catch (e) {}
    return false;
  }

  const storage = {
    get(key) {
      try {
        if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
      } catch (e) {}
      return null;
    },
    async getAsync(key) {
      const s = sdk();
      try {
        if (s && s.Storage && typeof s.Storage.getItem === 'function') {
          const v = await s.Storage.getItem(key);
          if (v !== null && v !== undefined) return v;
        }
      } catch (e) {}
      return storage.get(key);
    },
    set(key, val) {
      const str = String(val);
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem(key, str);
      } catch (e) {}
      const s = sdk();
      try {
        if (s && s.Storage && typeof s.Storage.setItem === 'function') {
          Promise.resolve(s.Storage.setItem(key, str)).catch(() => {});
        }
      } catch (e) {}
    },
    remove(key) {
      try {
        if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
      } catch (e) {}
      const s = sdk();
      try {
        if (s && s.Storage && typeof s.Storage.removeItem === 'function') {
          Promise.resolve(s.Storage.removeItem(key)).catch(() => {});
        }
      } catch (e) {}
    }
  };

  async function hydrateSave(key, onLoaded) {
    const cur = storage.get(key);
    const remote = await storage.getAsync(key);
    if (remote && remote !== cur) {
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem(key, String(remote));
      } catch (e) {}
      if (typeof onLoaded === 'function') onLoaded(remote);
      return true;
    }
    return false;
  }

  async function login() {
    const s = sdk();
    try {
      if (s && typeof s.appLogin === 'function') {
        const res = await s.appLogin();
        return { ok: true, data: res };
      }
    } catch (e) {
      return { ok: false, error: String((e && e.message) || e) };
    }
    return { ok: false, local: true };
  }

  async function submitScore(score) {
    const n = Math.max(0, Math.round(Number(score) || 0));
    const s = sdk();
    try {
      if (s && typeof s.submitGameCenterLeaderBoardScore === 'function') {
        await s.submitGameCenterLeaderBoardScore({ score: String(n) });
        return { ok: true, score: n };
      }
    } catch (e) {
      return { ok: false, score: n, error: String((e && e.message) || e) };
    }
    return { ok: false, local: true, score: n };
  }

  async function openLeaderboard() {
    const s = sdk();
    try {
      if (s && typeof s.openGameCenterLeaderboard === 'function') {
        await s.openGameCenterLeaderboard();
        return { ok: true };
      }
    } catch (e) {
      return { ok: false, error: String((e && e.message) || e) };
    }
    return { ok: false, local: true };
  }

  function onBack(fn) {
    if (typeof fn !== 'function') return () => {};
    const s = sdk();
    try {
      if (s && s.graniteEvent && typeof s.graniteEvent.addEventListener === 'function') {
        const unsub = s.graniteEvent.addEventListener('backEvent', {
          onEvent: () => fn()
        });
        return typeof unsub === 'function' ? unsub : () => {};
      }
    } catch (e) {}
    return () => {};
  }

  function exit() {
    const s = sdk();
    try {
      if (s && typeof s.closeView === 'function') { s.closeView(); return true; }
      if (s && s.Screen && typeof s.Screen.close === 'function') { s.Screen.close(); return true; }
    } catch (e) {}
    try {
      if (window.Android && typeof window.Android.exitApp === 'function') { window.Android.exitApp(); return true; }
    } catch (e) {}
    try { window.close(); } catch (e) {}
    return false;
  }

  function lockLandscape() {
    const s = sdk();
    try {
      if (s && typeof s.setDeviceOrientation === 'function') { s.setDeviceOrientation({ type: 'landscape' }); return true; }
      if (s && s.Screen && typeof s.Screen.setOrientation === 'function') { Promise.resolve(s.Screen.setOrientation({ type: 'landscape' })).catch(() => {}); return true; }
    } catch (e) {}
    try {
      if (typeof screen !== 'undefined' && screen.orientation && typeof screen.orientation.lock === 'function') {
        Promise.resolve(screen.orientation.lock('landscape')).catch(() => {});
        return true;
      }
    } catch (e) {}
    return false;
  }

  window.TOSS = Object.freeze({
    inToss,
    haptic,
    storage,
    hydrateSave,
    login,
    submitScore,
    openLeaderboard,
    onBack,
    lockLandscape,
    exit
  });
})();
