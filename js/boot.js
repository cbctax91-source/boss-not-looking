(() => {
  const VER = '20261207os13';
  if (typeof window !== 'undefined') window.__BNL_VER__ = VER;
  const MAX_RETRIES = 3;
  const STEPS = [
    {
      path: 'js/toss.js',
      ready: () => typeof TOSS !== 'undefined' && typeof TOSS.haptic === 'function'
    },
    {
      path: 'js/strings.js',
      ready: () => typeof STR !== 'undefined' && typeof T === 'function' && typeof TOUCH !== 'undefined'
    },
    {
      path: () => 'js/strings-' + (typeof defLangCode === 'function' ? defLangCode() : 'ko') + '.js',
      ready: () => typeof STR !== 'undefined' && !!STR[typeof defLangCode === 'function' ? defLangCode() : 'ko']
    },
    {
      path: 'js/game.js',
      ready: () => typeof startDay === 'function' && typeof step === 'function'
    },
    {
      path: 'js/ui.js',
      ready: () => typeof bootUI === 'function'
    }
  ];

  function showLoadError() {
    let box = document.getElementById('bootErr');
    if (!box) {
      box = document.createElement('div');
      box.id = 'bootErr';
      box.className = 'bootErr';
      (document.body || document.documentElement).appendChild(box);
    }
    box.innerHTML = '<div class="bootErrCard"><h2>불러오기 실패</h2><p>네트워크 연결이 불안정해 게임을 불러오지 못했습니다.</p><button id="bootRetryBtn" type="button">다시 불러오기</button></div>';
    const btn = document.getElementById('bootRetryBtn');
    if (btn) btn.addEventListener('click', () => location.reload());
  }

  function loadStep(idx, attempt) {
    if (idx >= STEPS.length) {
      if (window.ONESTORE && typeof window.ONESTORE.notifyScriptsLoaded === 'function') {
        window.ONESTORE.notifyScriptsLoaded();
      } else {
        // Fallback if CDN module failed to load (e.g. offline)
        const st = document.getElementById('stage'); if (st) st.hidden = false;
        const bt = document.getElementById('osBoot'); if (bt) bt.classList.add('done');
      }
      return;
    }
    if (window.ONESTORE && typeof window.ONESTORE.reportProgress === 'function') {
      window.ONESTORE.reportProgress(15 + Math.round((idx / STEPS.length) * 80));
    }
    const item = STEPS[idx];
    if (item.ready()) {
      loadStep(idx + 1, 0);
      return;
    }
    const sc = document.createElement('script');
    sc.async = false;
    const p = typeof item.path === 'function' ? item.path() : item.path;
    sc.src = p + '?v=' + VER + (attempt ? '&r=' + attempt + '_' + Date.now() : '');
    let settled = false;
    const fail = () => {
      if (settled) return;
      settled = true;
      sc.onload = sc.onerror = null;
      if (sc.parentNode) sc.parentNode.removeChild(sc);
      if (attempt < MAX_RETRIES) {
        const nextAttempt = attempt + 1;
        setTimeout(() => loadStep(idx, nextAttempt), 350 * nextAttempt);
      } else {
        showLoadError();
      }
    };
    sc.onload = () => {
      if (settled) return;
      if (item.ready()) {
        settled = true;
        sc.onload = sc.onerror = null;
        loadStep(idx + 1, 0);
      } else {
        fail();
      }
    };
    sc.onerror = fail;
    (document.body || document.head || document.documentElement).appendChild(sc);
  }

  loadStep(0, 0);
})();
