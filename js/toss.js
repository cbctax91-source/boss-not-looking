/* Official Apps-in-Toss (@apps-in-toss/web-framework) Adapter with standalone browser fallback */
(() => {
  // [수익화 > 인앱 광고 2.0] 콘솔에서 발급받은 adGroupId 2개만 채우면 모든 광고 지면이 즉시 활성화됩니다.
  // 빈 문자열('') 상태에서는 1차 심사용 무광고 모드로 안전하게 동작합니다.
  const AD_GROUP_ID = {
    rewarded: '',      // 보상형 광고 그룹 ID (해고 부활 · 야근 달성 · 퇴근 출근찬스)
    interstitial: ''   // 전면형 광고 그룹 ID (1주차 3일차~ 3분 간격)
  };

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

  const adSlots = {
    rewarded: { loaded: false, loading: false, unsub: null },
    interstitial: { loaded: false, loading: false, unsub: null }
  };

  function getAdGroupId(kind) {
    const key = kind === 'rewarded' ? 'rewarded' : 'interstitial';
    if (AD_GROUP_ID[key]) return AD_GROUP_ID[key];
    try {
      if (typeof location !== 'undefined' && /[?&]qa\b/.test(location.search)) {
        const q = new URLSearchParams(location.search);
        return q.get(key === 'rewarded' ? 'tossRewardId' : 'tossInterId') || '';
      }
    } catch (e) {}
    return '';
  }

  function getAdApi() {
    const s = sdk();
    if (!s) return null;
    if (s.loadFullScreenAd && s.showFullScreenAd) {
      try {
        if (typeof s.loadFullScreenAd.isSupported === 'function' && !s.loadFullScreenAd.isSupported()) return null;
        if (typeof s.showFullScreenAd.isSupported === 'function' && !s.showFullScreenAd.isSupported()) return null;
      } catch (e) { return null; }
      return { load: s.loadFullScreenAd, show: s.showFullScreenAd };
    }
    if (s.GoogleAdMob && s.GoogleAdMob.loadAppsInTossAdMob && s.GoogleAdMob.showAppsInTossAdMob) {
      try {
        if (typeof s.GoogleAdMob.loadAppsInTossAdMob.isSupported === 'function' && !s.GoogleAdMob.loadAppsInTossAdMob.isSupported()) return null;
      } catch (e) { return null; }
      return { load: s.GoogleAdMob.loadAppsInTossAdMob, show: s.GoogleAdMob.showAppsInTossAdMob };
    }
    return null;
  }

  function clearSlotUnsub(slot) {
    if (slot && typeof slot.unsub === 'function') {
      try { slot.unsub(); } catch (e) {}
      slot.unsub = null;
    }
  }

  function preloadAd(kind) {
    const key = kind === 'rewarded' ? 'rewarded' : 'interstitial';
    const adGroupId = getAdGroupId(key);
    const api = getAdApi();
    const slot = adSlots[key];
    if (!adGroupId || !api || !slot) return Promise.resolve(false);
    if (slot.loaded) return Promise.resolve(true);
    if (slot.loading && slot.waitP) return slot.waitP;
    clearSlotUnsub(slot);
    slot.loading = true;
    slot.waitP = new Promise((resolve) => {
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        clearTimeout(tm);
        slot.loading = false;
        slot.loaded = ok;
        slot.waitP = null;
        clearSlotUnsub(slot);
        resolve(ok);
      };
      const tm = setTimeout(() => finish(false), 7000);
      try {
        slot.unsub = api.load({
          options: { adGroupId },
          onEvent: (ev) => {
            if (ev && ev.type === 'loaded') finish(true);
          },
          onError: () => finish(false)
        });
      } catch (e) {
        finish(false);
      }
    });
    return slot.waitP;
  }

  function initAds() {
    if (getAdGroupId('rewarded')) preloadAd('rewarded');
    if (getAdGroupId('interstitial')) preloadAd('interstitial');
  }

  function canShowAd(kind) {
    const key = kind === 'rewarded' ? 'rewarded' : 'interstitial';
    return Boolean(getAdGroupId(key) && getAdApi());
  }

  async function showAd(kind) {
    const key = kind === 'rewarded' ? 'rewarded' : 'interstitial';
    const isRewarded = key === 'rewarded';
    const adGroupId = getAdGroupId(key);
    const api = getAdApi();
    const slot = adSlots[key];
    if (!adGroupId || !api || !slot) {
      return { ok: false, status: 'failed', reason: 'platform_not_supported' };
    }
    if (!slot.loaded) {
      const ready = await preloadAd(key);
      if (!ready) return { ok: false, status: 'failed', reason: 'no_fill' };
    }
    slot.loaded = false;
    try {
      if (typeof window.__setAdOpen === 'function') window.__setAdOpen(true);
      else if (typeof BGM !== 'undefined' && BGM && !BGM.paused) BGM.pause();
    } catch (e) {}
    return new Promise((resolve) => {
      let settled = false;
      let earned = false;
      let unsub = null;
      const finish = (res) => {
        if (settled) return;
        settled = true;
        clearTimeout(tm);
        if (typeof unsub === 'function') { try { unsub(); } catch (e) {} }
        try {
          if (typeof window.__setAdOpen === 'function') window.__setAdOpen(false);
          else if (typeof bgmVol === 'function') bgmVol();
        } catch (e) {}
        setTimeout(() => preloadAd(key), 250);
        resolve(res);
      };
      const tm = setTimeout(() => finish({ ok: false, status: 'failed', reason: 'timeout' }), 180000);
      try {
        unsub = api.show({
          options: { adGroupId },
          onEvent: (ev) => {
            if (!ev) return;
            if (ev.type === 'userEarnedReward') {
              earned = true;
            } else if (ev.type === 'dismissed') {
              if (isRewarded) {
                finish({ ok: earned, status: earned ? 'rewarded' : 'dismissed' });
              } else {
                finish({ ok: true, status: 'completed' });
              }
            } else if (ev.type === 'failedToShow') {
              finish({ ok: false, status: 'failed', reason: 'no_fill' });
            }
          },
          onError: () => finish({ ok: false, status: 'failed', reason: 'show_failed' })
        });
      } catch (e) {
        finish({ ok: false, status: 'failed', reason: 'show_failed' });
      }
    });
  }

  function canShare() {
    if (typeof window !== 'undefined' && window.ONESTORE && window.ONESTORE.inApp) return false;
    return inToss();
  }

  async function shareInvite(text) {
    const s = sdk();
    const baseMsg = String(text || '').trim();
    let deepPath = 'intoss://boss-not-looking';
    try {
      const initUri = (s && s.Environment && s.Environment.initialURL) || (s && typeof s.getSchemeUri === 'function' && s.getSchemeUri()) || '';
      const m = String(initUri).match(/^intoss:\/\/[^/?#]+/i);
      if (m) deepPath = m[0];
    } catch (e) {}

    let shareUrl = '';
    try {
      if (s && s.Share && typeof s.Share.createLink === 'function') {
        shareUrl = await s.Share.createLink({ path: deepPath });
      } else if (s && typeof s.getTossShareLink === 'function') {
        shareUrl = await s.getTossShareLink(deepPath);
      }
    } catch (e) {}

    const fullMsg = shareUrl ? (baseMsg ? baseMsg + '\n' + shareUrl : shareUrl) : baseMsg;
    try {
      if (s && s.Share && typeof s.Share.sendMessage === 'function') {
        await s.Share.sendMessage({ message: fullMsg });
        try { if (typeof window.wakeAudio === 'function') window.wakeAudio(false); } catch (e) {}
        return { ok: true, mode: 'toss', url: shareUrl, message: fullMsg };
      }
      if (s && typeof s.share === 'function') {
        await s.share({ message: fullMsg });
        try { if (typeof window.wakeAudio === 'function') window.wakeAudio(false); } catch (e) {}
        return { ok: true, mode: 'toss', url: shareUrl, message: fullMsg };
      }
    } catch (e) {
      try { if (typeof window.wakeAudio === 'function') window.wakeAudio(false); } catch (_) {}
      return { ok: false, error: String((e && e.message) || e) };
    }
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({ text: fullMsg });
        return { ok: true, mode: 'web', message: fullMsg };
      }
    } catch (e) {}
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(fullMsg);
        return { ok: true, mode: 'copied', message: fullMsg };
      }
    } catch (e) {}
    return { ok: false, reason: 'platform_not_supported' };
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
    exit,
    initAds,
    canShowAd,
    showRewarded: () => showAd('rewarded'),
    showInterstitial: () => showAd('interstitial'),
    canShare,
    shareInvite
  });
})();
