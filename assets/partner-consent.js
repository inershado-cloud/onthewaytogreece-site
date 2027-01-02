(function () {
  var KEY = 'otwtg_partner_consent';
  var LMA_ID = '6b38f1bead340f03bb871ac2';
  var loaded = false;

  function loadStay22() {
    if (loaded) return;
    loaded = true;
    window.Stay22 = window.Stay22 || {};
    window.Stay22.params = { lmaID: LMA_ID };
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://lma.stay22.com/letmeallez.js';
    (document.head || document.body).appendChild(s);
  }

  function getChoice() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function setChoice(val) {
    try { window.localStorage.setItem(KEY, val); } catch (e) {}
  }

  window.resetPartnerConsent = function () {
    try { window.localStorage.removeItem(KEY); } catch (e) {}
    var existing = document.getElementById('otwtgConsentBar');
    if (existing) existing.remove();
    showBanner();
  };

  function isGerman() {
    var lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    var p = (window.location.pathname || '').toLowerCase();
    return lang.indexOf('de') === 0 || p.indexOf('/de/') !== -1 || p.indexOf('/deutsch/') !== -1;
  }

  function showBanner() {
    if (document.getElementById('otwtgConsentBar')) return;
    var de = isGerman();
    var bar = document.createElement('aside');
    bar.id = 'otwtgConsentBar';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', de ? 'Cookie- & Partner-Hinweis' : 'Partner Tools & Storage Notice');
    bar.style.cssText = [
      'position:fixed',
      'left:16px',
      'right:16px',
      'bottom:16px',
      'max-width:680px',
      'margin:0 auto',
      'z-index:9999',
      'background:#0c2340',
      'color:#f6f1e7',
      'border:1px solid rgba(255,255,255,0.18)',
      'border-radius:14px',
      'padding:14px 18px',
      'box-shadow:0 14px 36px rgba(12,35,64,0.28)',
      'font:400 14px/1.5 "Jost",system-ui,sans-serif',
      'display:flex',
      'flex-wrap:wrap',
      'align-items:center',
      'justify-content:space-between',
      'gap:12px'
    ].join(';');

    var text = document.createElement('div');
    text.style.cssText = 'flex:1 1 320px;min-width:0;';
    text.innerHTML = de
      ? '<strong>Reise-Partner-Tools (optional):</strong> Mit deiner Einwilligung aktivieren wir Stay22-Partnerfunktionen (lokaler Browserspeicher) f&uuml;r Hotel- &amp; Unterkunftsempfehlungen. Ohne Einwilligung bleibt dieses Skript deaktiviert. <a href="/privacy-de.html" style="color:#f4b393;text-decoration:underline;font-weight:600">Datenschutz</a>'
      : '<strong>Optional Travel Partner Tools:</strong> With your consent, we enable Stay22 hotel-link helper tools (uses browser storage). If you decline, this script stays off and the site works normally. <a href="/privacy.html" style="color:#f4b393;text-decoration:underline;font-weight:600">Privacy Policy</a>';

    var actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;flex-shrink:0;';

    var btnDecline = document.createElement('button');
    btnDecline.type = 'button';
    btnDecline.id = 'otwtgConsentDecline';
    btnDecline.textContent = de ? 'Ablehnen' : 'Decline';
    btnDecline.style.cssText = 'background:transparent;color:#f6f1e7;border:1.5px solid rgba(255,255,255,0.45);border-radius:999px;padding:8px 16px;font:600 13.5px/1 "Jost",system-ui,sans-serif;cursor:pointer;';

    var btnAccept = document.createElement('button');
    btnAccept.type = 'button';
    btnAccept.id = 'otwtgConsentAccept';
    btnAccept.textContent = de ? 'Akzeptieren' : 'Accept';
    btnAccept.style.cssText = 'background:#c8643a;color:#fff;border:1.5px solid #c8643a;border-radius:999px;padding:8px 16px;font:600 13.5px/1 "Jost",system-ui,sans-serif;cursor:pointer;';

    btnDecline.addEventListener('click', function () {
      setChoice('declined');
      bar.remove();
    });

    btnAccept.addEventListener('click', function () {
      setChoice('accepted');
      bar.remove();
      loadStay22();
    });

    actions.appendChild(btnDecline);
    actions.appendChild(btnAccept);
    bar.appendChild(text);
    bar.appendChild(actions);
    document.body.appendChild(bar);
  }

  function init() {
    var choice = getChoice();
    if (choice === 'accepted') {
      loadStay22();
    } else if (choice !== 'declined') {
      showBanner();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
