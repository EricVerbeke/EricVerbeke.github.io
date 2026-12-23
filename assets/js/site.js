/* Site scripts: light/dark theme toggle, the contact email link, and opening
   external links in a new tab.
   The theme itself is applied before first paint by the inline script in
   _includes/head.html; this file handles the toggle button and saving the
   visitor's choice. Colors for both themes are in _sass/_theme.scss. */
(function () {
  'use strict';

  var root = document.documentElement;

  function savedTheme() {
    try {
      var value = localStorage.getItem('theme');
      return value === 'dark' || value === 'light' ? value : null;
    } catch (e) {
      return null;
    }
  }

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    var buttons = document.querySelectorAll('.theme-toggle');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  }

  setTheme(currentTheme());

  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('.theme-toggle') : null;
    if (!button) { return; }
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* Until the visitor picks a theme, keep following their system setting. */
  if (window.matchMedia) {
    var query = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemChange = function (event) {
      if (!savedTheme()) { setTheme(event.matches ? 'dark' : 'light'); }
    };
    if (query.addEventListener) {
      query.addEventListener('change', onSystemChange);
    } else if (query.addListener) {
      query.addListener(onSystemChange);
    }
  }

  /* Email links are written as <a class="email-link" data-user="name"
     data-domain="example.com">, so the address is not in the page source as
     one string. Build the mailto: link here. */
  var emailLinks = document.querySelectorAll('a.email-link');
  for (var j = 0; j < emailLinks.length; j++) {
    var link = emailLinks[j];
    var user = link.getAttribute('data-user');
    var domain = link.getAttribute('data-domain');
    if (user && domain) { link.setAttribute('href', 'mailto:' + user + '@' + domain); }
  }

  /* Links to other websites open in a new tab. Links within this site,
     including the CV, open in the same tab. */
  var allLinks = document.querySelectorAll('a[href]');
  for (var k = 0; k < allLinks.length; k++) {
    var a = allLinks[k];
    var isWeb = a.protocol === 'http:' || a.protocol === 'https:';
    if (isWeb && a.hostname && a.hostname !== window.location.hostname) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    }
  }
})();
