(function () {
  var CONSENT_KEY = 'frafa_cookie_consent'; // 'accepted' | 'rejected'
  var consent = null;
  try { consent = localStorage.getItem(CONSENT_KEY); } catch (e) { /* storage unavailable */ }

  function loadFacebookSDK() {
    if (document.getElementById('facebook-jssdk')) return;
    var js = document.createElement('script');
    js.id = 'facebook-jssdk';
    js.src = 'https://connect.facebook.net/it_IT/sdk.js#xfbml=1&version=v19.0';
    js.async = true;
    js.defer = true;
    js.crossOrigin = 'anonymous';
    document.body.appendChild(js);
  }

  function loadInstagramEmbed() {
    var iframe = document.querySelector('#instagram-feed iframe[data-src]');
    if (iframe && !iframe.getAttribute('src')) {
      iframe.setAttribute('src', iframe.getAttribute('data-src'));
    }
  }

  function activateEmbeds() {
    loadFacebookSDK();
    loadInstagramEmbed();
  }

  function showBlockedPlaceholders() {
    document.querySelectorAll('.social-feed-embed[data-blocked]').forEach(function (el) {
      el.innerHTML =
        '<p class="embed-blocked-note">Contenuto non caricato per rispettare la tua scelta sui cookie. ' +
        '<a href="cookie-policy.html">Gestisci le preferenze</a></p>';
    });
  }

  function renderBanner() {
    var banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Preferenze cookie');
    banner.innerHTML =
      '<p>Questo sito utilizza cookie tecnici necessari e, solo previo consenso, cookie di terze parti ' +
      '(Instagram, Facebook) per mostrare i contenuti social. Consulta la ' +
      '<a href="cookie-policy.html">Cookie Policy</a> e la <a href="privacy-policy.html">Privacy Policy</a>.</p>' +
      '<div class="cookie-banner-actions">' +
      '<button type="button" class="btn btn-small btn-ghost" id="cookie-reject">Rifiuta</button>' +
      '<button type="button" class="btn btn-small btn-primary" id="cookie-accept">Accetta tutti</button>' +
      '</div>';
    document.body.appendChild(banner);

    document.getElementById('cookie-accept').addEventListener('click', function () {
      try { localStorage.setItem(CONSENT_KEY, 'accepted'); } catch (e) {}
      activateEmbeds();
      banner.remove();
    });
    document.getElementById('cookie-reject').addEventListener('click', function () {
      try { localStorage.setItem(CONSENT_KEY, 'rejected'); } catch (e) {}
      showBlockedPlaceholders();
      banner.remove();
    });
  }

  function init() {
    if (consent === 'accepted') {
      activateEmbeds();
    } else if (consent === 'rejected') {
      showBlockedPlaceholders();
    } else {
      renderBanner();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
