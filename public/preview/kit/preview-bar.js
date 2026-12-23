// Fixed "Preview by Zevu" ribbon. Lives in a shadow root so page CSS can't affect it, or it the page.
(function () {
  if (document.querySelector('zevu-preview-bar')) return;

  function mount() {
    var host = document.createElement('zevu-preview-bar');
    host.style.cssText =
      'all:initial!important;position:fixed!important;left:0!important;right:0!important;bottom:0!important;' +
      'display:flex!important;justify-content:center!important;pointer-events:none!important;' +
      'z-index:2147483647!important;';
    host.attachShadow({ mode: 'open' }).innerHTML =
      '<style>' +
      '.bar{box-sizing:border-box;display:flex;align-items:center;gap:12px;max-width:calc(100% - 16px);' +
      'margin:0 8px calc(12px + env(safe-area-inset-bottom,0px));padding:8px 8px 8px 16px;border-radius:999px;' +
      'background:#111;color:#fff;font:500 13px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
      'white-space:nowrap;box-shadow:0 4px 20px rgba(0,0,0,.3);pointer-events:auto}' +
      '.text{overflow:hidden;text-overflow:ellipsis;min-width:0}' +
      'a{flex:none;padding:7px 12px;border-radius:999px;background:#fff;color:#111;font-weight:600;text-decoration:none}' +
      'a:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
      '@media (max-width:519.98px){.more{display:none}}' +
      '@media print{.bar{display:none}}' +
      '</style>' +
      '<div class="bar"><span class="text">Preview by Zevu · not live yet' +
      '<span class="more"> · made for you, free</span></span>' +
      '<a href="https://www.zevu.cc/demo" target="_blank" rel="noopener">I love it →</a></div>';
    document.body.appendChild(host);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
