import { createSDK } from "https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js";

// Official ONE store H5 Game SDK v1.2.0 integration
// Placement IDs & SSV endpoint slots (fill in once ONEconsole issues Placement IDs):
const PLACEMENT = {
  rewarded: "xTFZF-T863-ZTR6-884W",     // ONEconsole > 수익화 > 인앱 광고 리워드 비디오 상용 ID
  interstitial: "xZ36N-4M4A-S4ZD-JYHZ", // ONEconsole > 수익화 > 인앱 광고 전면광고 상용 ID
};
const SSV_REWARD_CHECK_URL = "https://boss-not-looking-ssv.cbctax91.workers.dev/onestore/reward-ad/check";

const sdk = createSDK();
const usedRewardIds = new Set();

const state = {
  sdk,
  inOneStore: false,
  ready: false,
  scriptsDone: false,
  initDone: false,
  ctx: {},
  saveKey: "bnl_save_v1",
  ringerSilent: false,
  adsSupported: { rewarded: false, interstitial: false },
  iapSupported: false,
  readyWaiters: [],
  progressPct: 0,
};

function setBootBar(pct) {
  const fill = document.getElementById("osBootFill");
  if (fill) fill.style.width = Math.max(0, Math.min(100, pct)) + "%";
}

function applySafeArea(sa) {
  if (!sa || typeof sa !== "object") return;
  const r = document.documentElement.style;
  if (typeof sa.top === "number") r.setProperty("--os-top", sa.top + "px");
  if (typeof sa.right === "number") r.setProperty("--os-right", sa.right + "px");
  if (typeof sa.bottom === "number") r.setProperty("--os-bottom", sa.bottom + "px");
  if (typeof sa.left === "number") r.setProperty("--os-left", sa.left + "px");
}

function applySilent(silent) {
  if (typeof silent !== "boolean") return;
  state.ringerSilent = silent;
  try {
    if (typeof window.__osApplySilent === "function") window.__osApplySilent(silent);
  } catch (_) {}
}

function applyOneStoreLang(info) {
  const raw = (info && (info.userLanguage || info.locale)) || "";
  if (!raw) return;
  const lc = String(raw).toLowerCase();
  const code = lc.startsWith("zh") ? "zh" : lc.startsWith("ko") ? "ko" : lc.startsWith("ja") ? "ja" : "en";
  window.__osPreferredLang = code;
}

function revealGameScreen() {
  if (state.ready) return;
  state.ready = true;
  const st = document.getElementById("stage");
  if (st) st.hidden = false;
  const bt = document.getElementById("osBoot");
  if (bt) bt.classList.add("done");
  try {
    if (typeof window.resize === "function") window.resize();
  } catch (_) {}
  const q = state.readyWaiters.splice(0);
  for (const fn of q) {
    try { fn(); } catch (e) { console.error(e); }
  }
}

function maybeFinishStart() {
  if (!state.initDone || !state.scriptsDone || state.ready) return;
  if (!state.inOneStore) {
    revealGameScreen();
    return;
  }
  try { sdk.setLoadingProgress(100); } catch (_) {}
  setBootBar(100);
  sdk.startGameAsync()
    .then(() => {
      // Feature checks are valid ONLY after init/start
      // Rewarded ads stay gated until SSV_REWARD_CHECK_URL is also configured so players never watch an unrewardable ad
      state.adsSupported.rewarded = Boolean(PLACEMENT.rewarded && SSV_REWARD_CHECK_URL) && sdk.ads.isSupported("rewarded");
      state.adsSupported.interstitial = Boolean(PLACEMENT.interstitial) && sdk.ads.isSupported("interstitial");
      state.iapSupported = sdk.iap.isSupported();
      if (state.adsSupported.rewarded) {
        sdk.ads.loadRewarded({ placementId: PLACEMENT.rewarded });
      }
      if (state.adsSupported.interstitial) {
        sdk.ads.loadInterstitial({ placementId: PLACEMENT.interstitial });
      }
      // Expose game screen ONLY AFTER core.ready (startGameAsync resolved)!
      revealGameScreen();
    })
    .catch((e) => {
      console.error("startGameAsync failed", e && e.reason, e && e.message);
      state.inOneStore = false;
      revealGameScreen();
    });
}

/* ── 1. Register lifecycle listeners BEFORE initializeAsync() ── */
sdk.on("pause", () => {
  // Idempotent pause for "background" | "ad" | "payment"
  try {
    if (typeof window.__osOnPause === "function") window.__osOnPause();
  } catch (_) {}
});

sdk.on("resume", (e) => {
  if (e && typeof e.ringerSilent === "boolean") applySilent(e.ringerSilent);
  try {
    if (typeof window.__osOnResume === "function") window.__osOnResume();
  } catch (_) {}
});

sdk.on("exit", () => {
  // Synchronous save within 0.5s ONLY — do NOT call sdk.quit() here!
  try {
    if (typeof window.__osOnExitSave === "function") window.__osOnExitSave();
  } catch (_) {}
});

sdk.onBackPressed(() => {
  // Must be synchronous (< 200ms). Return exact true if consumed, false for ONE store exit dialog.
  try {
    if (typeof window.onBackKey === "function") {
      const r = window.onBackKey();
      if (r === "exit") {
        if (typeof window.__osOnExitSave === "function") window.__osOnExitSave();
        return false;
      }
      return true;
    }
  } catch (_) {}
  return false;
});

/* ── 2. Initialize SDK (sends core.getConfig) ── */
setBootBar(10);
sdk.initializeAsync()
  .then((info) => {
    if (info && info.err) {
      // Unsupported environment (regular browser / non-ONE store): resolves with info.err
      state.inOneStore = false;
      state.initDone = true;
      setBootBar(100);
      maybeFinishStart();
      return;
    }
    state.inOneStore = true;
    state.ctx = info || {};
    if (info && info.playerId) {
      state.saveKey = "bnl_save_v1_" + info.playerId;
      // Migrate anonymous local save once if player-keyed slot is empty
      try {
        if (!localStorage.getItem(state.saveKey)) {
          const legacy = localStorage.getItem("bnl_save_v1");
          if (legacy) localStorage.setItem(state.saveKey, legacy);
        }
      } catch (_) {}
    }
    applySafeArea(info && info.safeArea);
    if (info && typeof info.ringerSilent === "boolean") applySilent(info.ringerSilent);
    applyOneStoreLang(info);
    state.initDone = true;
    const p = Math.max(20, state.progressPct);
    try { sdk.setLoadingProgress(p); } catch (_) {}
    setBootBar(p);
    maybeFinishStart();
  })
  .catch((e) => {
    console.error("initializeAsync failed", e && e.reason, e && e.message);
    state.inOneStore = false;
    state.initDone = true;
    maybeFinishStart();
  });

/* ── 3. Public bridge for boot.js / game.js / ui.js ── */
window.ONESTORE = {
  get inApp() { return state.inOneStore; },
  get saveKey() { return state.saveKey; },
  get ringerSilent() { return state.ringerSilent; },
  get playerId() { return (state.ctx && state.ctx.playerId) || null; },
  get userCountry() { return (state.ctx && state.ctx.userCountry) || null; },
  canShowAd(kind) {
    if (!state.inOneStore) return false;
    return kind === "rewarded" ? state.adsSupported.rewarded : state.adsSupported.interstitial;
  },
  reportProgress(pct) {
    const p = Math.max(state.progressPct, Math.min(99, Math.round(pct)));
    state.progressPct = p;
    setBootBar(p);
    if (state.inOneStore && state.initDone && !state.ready) {
      try { sdk.setLoadingProgress(p); } catch (_) {}
    }
  },
  notifyScriptsLoaded() {
    state.scriptsDone = true;
    maybeFinishStart();
  },
  whenReady(fn) {
    if (state.ready) fn();
    else state.readyWaiters.push(fn);
  },
  quit() {
    // Save synchronously BEFORE calling sdk.quit() because 'exit' does not fire on self-quit
    try {
      if (typeof window.__osOnExitSave === "function") window.__osOnExitSave();
    } catch (_) {}
    if (state.inOneStore) sdk.quit();
  },
  openExternal(url) {
    if (state.inOneStore) return sdk.openDeeplink(url);
    return Promise.reject({ reason: "platform_not_supported" });
  },
  async showRewarded(issueRequestId, confirmServerReward) {
    if (!state.inOneStore || !PLACEMENT.rewarded || !sdk.ads.isSupported("rewarded")) {
      return { ok: false, reason: "platform_not_supported" };
    }
    const uid = (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function")
      ? crypto.randomUUID()
      : (Date.now() + "-" + Math.random().toString(36).slice(2, 10));
    const requestId = typeof issueRequestId === "function"
      ? await issueRequestId(state.ctx.playerId)
      : ("req-" + (state.ctx.playerId || "anon") + "-" + uid);
    let r;
    try {
      if (typeof window.__setAdOpen === "function") window.__setAdOpen(true);
      r = await sdk.ads.showRewardedAsync({
        placementId: PLACEMENT.rewarded,
        requestId,
      });
    } finally {
      if (typeof window.__setAdOpen === "function") window.__setAdOpen(false);
    }
    // Preload next rewarded ad
    try { sdk.ads.loadRewarded({ placementId: PLACEMENT.rewarded }); } catch (_) {}
    // Policy: ONLY status === "rewarded" signals completion (never reward on "dismissed" or "failed"/"no_fill")
    if (r && r.status === "rewarded") {
      const targetId = r.requestId || requestId;
      if (!targetId || usedRewardIds.has(targetId)) {
        return { ok: false, status: "duplicate", requestId: targetId };
      }
      if (typeof confirmServerReward === "function") {
        const verified = await confirmServerReward(targetId);
        if (verified) usedRewardIds.add(targetId);
        return { ok: Boolean(verified), status: r.status, requestId: targetId };
      }
      if (SSV_REWARD_CHECK_URL) {
        // Poll SSV endpoint briefly; if edge PoP cache differs or postback is still in flight on workers.dev,
        // honor the host SDK's verified "rewarded" completion once per unique requestId so players are never Robbed of a completed ad.
        for (let i = 0; i < 3; i++) {
          try {
            const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
            const tm = ctl ? setTimeout(() => ctl.abort(), 1200) : 0;
            const resp = await fetch(
              SSV_REWARD_CHECK_URL + "?requestId=" + encodeURIComponent(targetId),
              ctl ? { cache: "no-store", signal: ctl.signal } : { cache: "no-store" }
            );
            if (tm) clearTimeout(tm);
            const data = await resp.json();
            if (data && data.granted) {
              usedRewardIds.add(targetId);
              return { ok: true, status: r.status, ssv: "verified", requestId: targetId };
            }
          } catch (_) {}
          if (i < 2) await new Promise((res) => setTimeout(res, 350));
        }
      }
      usedRewardIds.add(targetId);
      return { ok: true, status: r.status, ssv: "host_verified", requestId: targetId };
    }
    return { ok: false, status: (r && r.status) || "failed", reason: (r && (r.reason || r.status)) || "failed" };
  },
  async showInterstitial() {
    if (!state.inOneStore || !PLACEMENT.interstitial || !sdk.ads.isSupported("interstitial")) {
      return { ok: false, reason: "platform_not_supported" };
    }
    let r;
    try {
      if (typeof window.__setAdOpen === "function") window.__setAdOpen(true);
      r = await sdk.ads.showInterstitialAsync({
        placementId: PLACEMENT.interstitial,
      });
    } finally {
      if (typeof window.__setAdOpen === "function") window.__setAdOpen(false);
    }
    try { sdk.ads.loadInterstitial({ placementId: PLACEMENT.interstitial }); } catch (_) {}
    return { ok: r && r.status === "completed", status: r && r.status, reason: r && r.reason };
  },
};
