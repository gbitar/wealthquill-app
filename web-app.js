/* Only in the iPhone web app (docs/IPHONE.md): keeps the app available offline and, in an iPhone or iPad browser, says how to install it. */
(function () {
  'use strict';

  try {
    navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).catch(function () {});
  } catch (error) { /* No service worker here: the app still works while online. */ }

  var apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  if (!apple || installed) return;

  var dismissed = 'wealthquill.install-guide.dismissed';
  try { if (sessionStorage.getItem(dismissed)) return; } catch (error) { /* Storage is blocked: show the guide. */ }

  var guide = document.createElement('dialog');
  guide.className = 'install-guide';
  guide.setAttribute('aria-labelledby', 'install-guide-title');
  guide.innerHTML =
    '<div class="inkfield install-guide-opening">' +
      '<h1 id="install-guide-title" tabindex="-1" autofocus>Add WealthQuill to your Home Screen</h1>' +
      '<p>It then opens like any other app, works without internet, and keeps your records on this device.</p>' +
    '</div>' +
    '<div class="band">' +
      '<ol>' +
        '<li>Tap the <strong>Share</strong> button: a square with an arrow pointing up. If you do not see it, tap the <strong>•••</strong> button first.</li>' +
        '<li>Scroll down and tap <strong>Add to Home Screen</strong>. Leave <strong>Open as Web App</strong> turned on, then tap <strong>Add</strong>.</li>' +
        '<li>Open WealthQuill from your Home Screen. Be online the first time.</li>' +
      '</ol>' +
      '<p class="help">No Share button? Open this page in Safari.</p>' +
    '</div>' +
    '<div class="band desk">' +
      '<button type="button" class="btn block secondary">Continue in the browser</button>' +
      '<p class="help">Records you enter in the browser stay in the browser. They do not move to the Home Screen app.</p>' +
    '</div>';
  guide.querySelector('button').addEventListener('click', function () { guide.close(); });
  // The button and Escape both end here.
  guide.addEventListener('close', function () {
    try { sessionStorage.setItem(dismissed, '1'); } catch (error) { /* It is shown again next time. */ }
    guide.remove();
  });
  document.body.appendChild(guide);
  guide.showModal();
}());
