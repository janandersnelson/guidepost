// Guidepost site chrome: hamburger drawer + language dropdown.
// Author: Dr. Jorge O. Nelson / Partner Development Manager: Jan Anders Nelson
(function () {
  'use strict';
  var button = document.getElementById('menu-button');
  var drawer = document.getElementById('site-drawer');
  var scrim = document.getElementById('drawer-scrim');
  var closeBtn = document.getElementById('drawer-close');
  function focusables() {
    return Array.prototype.slice.call(drawer.querySelectorAll(
      'a[href], button:not([disabled]), select, [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }
  function openDrawer() {
    drawer.hidden = false; scrim.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    (closeBtn || focusables()[0]).focus();
  }
  function closeDrawer(returnFocus) {
    if (drawer.hidden) return;
    drawer.hidden = true; scrim.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (returnFocus !== false) button.focus();
  }
  if (button && drawer) {
    button.addEventListener('click', function () {
      if (drawer.hidden) openDrawer(); else closeDrawer();
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeDrawer(); });
    if (scrim) scrim.addEventListener('click', function () { closeDrawer(); });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (drawer.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); }
      if (e.key === 'Tab') {
        var f = focusables(); if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    });
  }
  // Language dropdown (site pages; app.html is owned by the app bundle).
  var select = document.querySelector('[data-site-lang]');
  if (!select) return;
  var LOCALES = [{"code":"en-US","autonym":"English (United States)","english":"English (United States)","dir":"ltr"},{"code":"en","autonym":"English","english":"English (EU)","dir":"ltr"},{"code":"bg","autonym":"български","english":"Bulgarian","dir":"ltr"},{"code":"hr","autonym":"hrvatski","english":"Croatian","dir":"ltr"},{"code":"cs","autonym":"čeština","english":"Czech","dir":"ltr"},{"code":"da","autonym":"dansk","english":"Danish","dir":"ltr"},{"code":"nl","autonym":"Nederlands","english":"Dutch","dir":"ltr"},{"code":"et","autonym":"eesti","english":"Estonian","dir":"ltr"},{"code":"fi","autonym":"suomi","english":"Finnish","dir":"ltr"},{"code":"fr","autonym":"français","english":"French","dir":"ltr"},{"code":"de","autonym":"Deutsch","english":"German","dir":"ltr"},{"code":"el","autonym":"ελληνικά","english":"Greek","dir":"ltr"},{"code":"hu","autonym":"magyar","english":"Hungarian","dir":"ltr"},{"code":"ga","autonym":"Gaeilge","english":"Irish","dir":"ltr"},{"code":"it","autonym":"italiano","english":"Italian","dir":"ltr"},{"code":"lv","autonym":"latviešu","english":"Latvian","dir":"ltr"},{"code":"lt","autonym":"lietuvių","english":"Lithuanian","dir":"ltr"},{"code":"mt","autonym":"Malti","english":"Maltese","dir":"ltr"},{"code":"pl","autonym":"polski","english":"Polish","dir":"ltr"},{"code":"pt","autonym":"português","english":"Portuguese","dir":"ltr"},{"code":"ro","autonym":"română","english":"Romanian","dir":"ltr"},{"code":"sk","autonym":"slovenčina","english":"Slovak","dir":"ltr"},{"code":"sl","autonym":"slovenščina","english":"Slovenian","dir":"ltr"},{"code":"es","autonym":"español","english":"Spanish","dir":"ltr"},{"code":"sv","autonym":"svenska","english":"Swedish","dir":"ltr"},{"code":"ar","autonym":"العربية","english":"Arabic","dir":"rtl"},{"code":"he","autonym":"עברית","english":"Hebrew","dir":"rtl"},{"code":"ur","autonym":"اردو","english":"Urdu","dir":"rtl"},{"code":"zh-Hans","autonym":"简体中文","english":"Chinese (Simplified)","dir":"ltr"},{"code":"zh-Hant","autonym":"繁體中文","english":"Chinese (Traditional)","dir":"ltr"},{"code":"ja","autonym":"日本語","english":"Japanese","dir":"ltr"},{"code":"ko","autonym":"한국어","english":"Korean","dir":"ltr"},{"code":"hi","autonym":"हिन्दी","english":"Hindi","dir":"ltr"},{"code":"bn","autonym":"বাংলা","english":"Bengali","dir":"ltr"},{"code":"ta","autonym":"தமிழ்","english":"Tamil","dir":"ltr"},{"code":"te","autonym":"తెలుగు","english":"Telugu","dir":"ltr"},{"code":"mr","autonym":"मराठी","english":"Marathi","dir":"ltr"},{"code":"pa","autonym":"ਪੰਜਾਬੀ","english":"Punjabi","dir":"ltr"},{"code":"th","autonym":"ไทย","english":"Thai","dir":"ltr"},{"code":"vi","autonym":"Tiếng Việt","english":"Vietnamese","dir":"ltr"},{"code":"id","autonym":"Bahasa Indonesia","english":"Indonesian","dir":"ltr"},{"code":"ms","autonym":"Bahasa Melayu","english":"Malay","dir":"ltr"},{"code":"fil","autonym":"Filipino","english":"Filipino","dir":"ltr"},{"code":"my","autonym":"မြန်မာ","english":"Burmese","dir":"ltr"},{"code":"km","autonym":"ខ្មែរ","english":"Khmer","dir":"ltr"},{"code":"lo","autonym":"ລາວ","english":"Lao","dir":"ltr"},{"code":"ne","autonym":"नेपाली","english":"Nepali","dir":"ltr"},{"code":"si","autonym":"සිංහල","english":"Sinhala","dir":"ltr"}];
  function matchLocale(lang) {
    if (!lang) return 'en-US';
    var want = String(lang).toLowerCase();
    for (var i = 0; i < LOCALES.length; i++)
      if (LOCALES[i].code.toLowerCase() === want) return LOCALES[i].code;
    if (want.indexOf('zh') === 0)
      return /hant|tw|hk|mo/.test(want) ? 'zh-Hant' : 'zh-Hans';
    var base = want.split('-')[0];
    for (var j = 0; j < LOCALES.length; j++)
      if (LOCALES[j].code === base) return LOCALES[j].code;
    return 'en-US';
  }
  var current = 'en-US';
  try {
    current = localStorage.getItem('guidepost-locale') || matchLocale(navigator.language);
  } catch (e) { current = matchLocale(navigator.language); }
  if (!LOCALES.some(function (l) { return l.code === current; })) current = 'en-US';
  select.value = current;
  function apply(code, dict) {
    var loc = LOCALES.filter(function (l) { return l.code === code; })[0] || LOCALES[0];
    document.documentElement.lang = code;
    document.documentElement.dir = loc.dir;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (!el.dataset.en) el.dataset.en = el.textContent.trim();
      el.textContent = (dict && dict[el.dataset.en]) || el.dataset.en;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var en = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', (dict && dict[en]) || en);
    });
    var label = document.querySelector('label[for="site-lang-select"]');
    if (label && dict && dict.Language) label.textContent = dict.Language;
    if (dict && dict['Choose language'])
      select.setAttribute('aria-label', dict['Choose language']);
  }
  function load(code) {
    if (!code || code.indexOf('en') === 0) { apply(code, null); return; }
    fetch('assets/locales/' + encodeURIComponent(code) + '.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (dict) { apply(code, dict); })
      .catch(function () { apply(code, null); });
  }
  select.addEventListener('change', function () {
    current = select.value;
    try { localStorage.setItem('guidepost-locale', current); } catch (e) {}
    load(current);
    select.focus();
  });
  load(current);
})();
