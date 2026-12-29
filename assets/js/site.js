/* Site scripts: light/dark theme toggle, the contact email link, opening
   external links in a new tab, and placing the enlarged publication images.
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
     one string. Build the mailto: link here, and show the real address in
     place of the "name[at]example.com" text. */
  var emailLinks = document.querySelectorAll('a.email-link');
  for (var j = 0; j < emailLinks.length; j++) {
    var link = emailLinks[j];
    var user = link.getAttribute('data-user');
    var domain = link.getAttribute('data-domain');
    if (user && domain) {
      link.setAttribute('href', 'mailto:' + user + '@' + domain);
      if (link.textContent.indexOf('[at]') !== -1) { link.textContent = user + '@' + domain; }
    }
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

  /* A paper's image grows while the mouse is over it (the styles are in
     _sass/_publications.scss). Choose the side it grows from, so the enlarged
     image stays inside the window and below the top bar. */
  document.addEventListener('mouseover', function (event) {
    var box = event.target.closest ? event.target.closest('.pub-card__image') : null;
    if (!box || (event.relatedTarget && box.contains(event.relatedTarget))) { return; }
    var card = box.closest('.pub-card');
    if (!card) { return; }
    var zoom = parseFloat(window.getComputedStyle(box).getPropertyValue('--pub-zoom')) || 1;
    var rect = card.getBoundingClientRect();
    var height = box.offsetHeight;
    var growX = rect.width * (zoom - 1) / 2;
    var growY = height * (zoom - 1) / 2;
    var margin = 8;
    var bar = document.querySelector('.masthead');
    var topLimit = bar ? bar.getBoundingClientRect().bottom : 0;
    var viewWidth = document.documentElement.clientWidth;
    var viewHeight = window.innerHeight;
    var originX = 'center';
    if (rect.left - growX < margin) { originX = 'left'; }
    else if (rect.right + growX > viewWidth - margin) { originX = 'right'; }
    var originY = 'center';
    if (rect.top - growY < topLimit + margin) { originY = 'top'; }
    else if (rect.top + height + growY > viewHeight - margin) { originY = 'bottom'; }
    box.style.transformOrigin = originX + ' ' + originY;
  });
})();
