// DriveMemo 사이트 공통 스크립트
// - 언어: 기본 한국어, 오른쪽 위에서 고름 (한/영은 같은 페이지에서 전환·브라우저에 기억, ?lang=en 으로도 지정).
//   다른 언어는 /zh/ /ja/ /es/ /ru/ 페이지로 감 — 소스 저장소의 homepage/i18n/build.py가 만듦. 그 페이지에선 DMT = {영어: 번역}
// - 머리(메뉴)와 바닥글을 각 페이지에 넣음
// - 최신 버전·다운로드 주소·변경 내역은 DriveMemo-releases 저장소에서 읽어 옴
var DM = (function () {
  var REPO = 'https://github.com/subisubi99/DriveMemo-releases';
  var RAW = 'https://raw.githubusercontent.com/subisubi99/DriveMemo-releases/main/';
  var html = document.documentElement;

  // 다른 언어 페이지면 그 코드 (한/영 원본이면 null)
  var SUB = html.getAttribute('data-lang');
  var LANGS = [['ko', '한국어'], ['en', 'English'], ['zh', '简体中文'], ['ja', '日本語'], ['es', 'Español'], ['ru', 'Русский']];
  function tr(en) { return window.DMT && DMT[en] || en; }

  function getLang() {
    var m = /[?&]lang=(ko|en)\b/.exec(location.search);
    if (m) return m[1];
    try { return localStorage.getItem('lang') || 'ko'; } catch (e) { return 'ko'; }
  }
  function setLang(l) {
    html.className = l === 'en' ? 'en' : '';
    html.lang = l;
    var t = html.getAttribute('data-title-' + l);
    if (t) document.title = t;
    var d = document.querySelector('meta[name=description]');
    if (d) { if (koDesc === null) koDesc = d.content; d.content = l === 'en' ? 'DriveMemo is a Windows notepad that keeps your notes as plain text in your own cloud folder.' : koDesc; }
  }
  // 읽어 주는 이름(aria-label·alt)의 '한국어 / English'를 지금 언어 것만 남김
  function names() {
    if (SUB) return;
    var A = ['aria-label', 'alt', 'title'], els = document.querySelectorAll('[aria-label],[alt],[title]');
    for (var i = 0; i < els.length; i++) for (var j = 0; j < 3; j++) {
      var k = 'data-n' + j, v = els[i].getAttribute(k) || els[i].getAttribute(A[j]), m = v && /^([^\/]*[가-힣][^\/]*) \/ ([^\/]+)$/.exec(v);
      if (m) { els[i].setAttribute(k, v); els[i].setAttribute(A[j], html.className === 'en' ? m[2] : m[1]); }
    }
  }
  document.addEventListener('DOMContentLoaded', names);

  var logId = null, koDesc = null;
  if (!SUB) setLang(getLang());

  // 테마: 첫 화면에서 고른 색을 기억해 모든 페이지에 (이 브라우저에만)
  // 이름, 바탕, 바탕 위 글자, 그리고 앱 테마의 실제 색(제목 줄·목록·편집창·글자·흐린 글자·강조)
  var T=[[['허니','Honey'],'#f0c94a','#2b2108','#ecd98f','#f1e1a9','#fbf5dc','#3a2e10','#6d5a2a','#8a6100','#fff'],
  [['코랄','Coral'],'#ef8a6f','#35110a','#ecc5b8','#f2d2c7','#fcefea','#3d2420','#794c43','#c44e31','#fff'],
  [['핑크','Pink'],'#f2a3bd','#3c1020','#f6e2e8','#f9eaef','#fff8fa','#3a2a30','#7b606a','#c23f6b','#fff'],
  [['세이지','Sage'],'#9cc592','#10240f','#d7e5d2','#e1ecdc','#f4f9f1','#1c2a20','#526759','#2f8a50','#fff'],
  [['밝게','Light'],'#dedbd2','#222222','#efeeea','#f5f4f1','#ffffff','#222222','#6a6862','#2563d9','#fff'],
  [['회색','Gray'],'#3a3d43','#f2f3f5','#27282c','#303236','#3f4349','#edeef0','#b5b9c0','#71a5ff','#0d1a33'],
  [['미드나이트','Midnight'],'#1b2a49','#e4ecfa','#0d1119','#141a26','#1f2a3d','#dce3ee','#8d9ab0','#6ea8fe','#0a1428']];
  var K=['--g','--gi','--c','--b','--e','--f','--d','--a','--w'];
  function setTheme(i) { for (var j = 0; j < K.length; j++) html.style.setProperty(K[j], T[i][j + 1]); }
  function theme() {
    var v = null, m = html.getAttribute('data-theme');
    try { v = localStorage.getItem('theme'); } catch (e) {}
    if (v !== null && T[+v]) return +v;
    return m === 'dark' || (!m && matchMedia('(prefers-color-scheme:dark)').matches) ? 6 : 0;
  }
  function pickTheme(i) { setTheme(i); try { localStorage.setItem('theme', i); } catch (e) {} }
  setTheme(theme());

  var pages = [
    ['download.html', '다운로드', 'Download'],
    ['help.html', '도움말', 'Help'],
    ['donate.html', '후원', 'Donate'],
    ['about.html', '개인정보', 'Privacy']
  ];

  function t(ko, en) { return SUB ? '<span>' + tr(en) + '</span>' : '<span class="ko">' + ko + '</span><span class="en">' + en + '</span>'; }

  // 언어 고르기: 누르면 펼쳐지는 목록
  function langMenu(cur) {
    var now = SUB || (html.className === 'en' ? 'en' : 'ko'), out = '';
    for (var i = 0; i < LANGS.length; i++) {
      var c = LANGS[i][0], root = SUB ? '../' : '';
      out += c === 'ko' || c === 'en'
        ? '<li><a href="' + root + cur + '?lang=' + c + '" lang="' + c + '" onclick="return DM.go(\'' + c + '\')">' + LANGS[i][1] + '</a></li>'
        : '<li><a href="' + root + c + '/' + cur + '" lang="' + c + '">' + LANGS[i][1] + '</a></li>';
    }
    return '<details class="lang"><summary aria-label="Language"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg><span id="lgn">' + nameOf(now) + '</span></summary><ul>' + out + '</ul></details>';
  }
  function nameOf(c) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0] === c) return LANGS[i][1]; return c; }
  document.addEventListener('click', function (e) {
    var d = document.querySelector('details.lang[open]');
    if (d && !d.contains(e.target)) d.open = false;
  });

  function header(cur) {
    var nav = '';
    for (var i = 0; i < pages.length; i++) {
      var p = pages[i];
      nav += '<a href="' + p[0] + '"' + (p[0] === cur ? ' class="on" aria-current="page"' : '') + '>' + t(p[1], p[2]) + '</a>';
    }
    document.currentScript.insertAdjacentHTML('beforebegin',
      '<a class="logo" href="index.html"><img src="' + (SUB ? '../' : '') + 'images/icon.png" alt="">DriveMemo</a>' +
      '<nav>' + nav + langMenu(cur) + '</nav>');
  }

  function footer() {
    document.currentScript.insertAdjacentHTML('beforebegin',
      '<div class="in"><span>' +
        t('DriveMemo는 개인이 만드는 무료 프로그램입니다. Google Drive 등 각 상표는 해당 회사의 것이며 DriveMemo와 관련이 없습니다.',
          'DriveMemo is free software made by an individual developer. Google Drive and other trademarks belong to their owners, who are not affiliated with DriveMemo.') +
        '</span><span>© 2026 DriveMemo · <a href="about.html">' + t('개인정보·라이선스', 'Privacy & License') + '</a>' +
        ' · <a href="' + REPO + '">GitHub</a></span></div>');
  }

  // 한/영은 이 페이지에서 바로 바꿈. 다른 언어 페이지에서는 원본 페이지로 (링크 그대로)
  function go(l) {
    try { localStorage.setItem('lang', l); } catch (e) {}
    if (SUB) return true;
    setLang(l);
    var n = document.getElementById('lgn'), d = document.querySelector('details.lang');
    if (n) n.textContent = nameOf(l);
    if (d) d.open = false;
    names();
    if (logId) changelog(logId);
    if (DM.onlang) DM.onlang();
    return false;
  }

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // latest.txt 를 읽어 [data-ver] 글자, [data-zip] 링크, [data-sha] 값을 채움.
  // 못 읽으면 페이지에 적어 둔 값을 그대로 씀.
  function latest() {
    fetch(RAW + 'latest.txt', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw 0;
      return r.text();
    }).then(function (txt) {
      var ver = (/^version=(.+)$/m.exec(txt) || [])[1];
      var sha = (/^sha256=(.+)$/m.exec(txt) || [])[1];
      if (!ver) return;
      ver = ver.trim();
      var i, els = document.querySelectorAll('[data-ver]');
      for (i = 0; i < els.length; i++) els[i].textContent = ver;
      els = document.querySelectorAll('[data-zip]');
      for (i = 0; i < els.length; i++) els[i].href = REPO + '/raw/main/DriveMemo-' + ver + '.zip';
      els = document.querySelectorAll('[data-zipname]');
      for (i = 0; i < els.length; i++) els[i].textContent = 'DriveMemo-' + ver + '.zip';
      if (sha) {
        els = document.querySelectorAll('[data-sha]');
        for (i = 0; i < els.length; i++) els[i].textContent = sha.trim();
      }
      releases(ver);
    })['catch'](function () {});
  }

  // 개발자 본인 기기: 한 번 ?me=1 로 열어 두면 다운로드 버튼이 세지 않는 주소(raw)를 그대로 씀. ?me=0 으로 해제
  function isMe() {
    var m = /[?&]me=([01])\b/.exec(location.search);
    try {
      if (m) { if (m[1] === '1') localStorage.setItem('me', '1'); else localStorage.removeItem('me'); }
      return localStorage.getItem('me') === '1';
    } catch (e) { return false; }
  }

  // GitHub Releases: 다운로드 버튼을 릴리스 파일로 바꾸고(횟수가 세어짐), 모든 릴리스의 다운로드 횟수 합을 [data-count]에 표시.
  // 이 버전의 릴리스가 없거나 못 읽으면 raw 주소 그대로 (횟수 표시 없음)
  function releases(ver) {
    var me = isMe();
    fetch('https://api.github.com/repos/subisubi99/DriveMemo-releases/releases?per_page=100').then(function (r) {
      if (!r.ok) throw 0;
      return r.json();
    }).then(function (list) {
      // 새로 받기 = zip + DriveMemo.exe, 업데이트 = DriveMemo-update.exe (프로그램 안 업데이트)
      var total = 0, updates = 0, zip = null, exe = null, i, j;
      for (i = 0; i < list.length; i++) {
        var a = list[i].assets || [];
        for (j = 0; j < a.length; j++) {
          if (a[j].name === 'DriveMemo-update.exe') updates += a[j].download_count || 0;
          else total += a[j].download_count || 0;
          if (list[i].tag_name === 'v' + ver) {
            if (a[j].name === 'DriveMemo-' + ver + '.zip') zip = a[j].browser_download_url;
            else if (a[j].name === 'DriveMemo.exe') exe = a[j].browser_download_url;
          }
        }
      }
      if (!me) {
        var els = document.querySelectorAll('[data-zip]');
        if (zip) for (i = 0; i < els.length; i++) els[i].href = zip;
        els = document.querySelectorAll('[data-exe]');
        if (exe) for (i = 0; i < els.length; i++) els[i].href = exe;
      }
      if (total > 0 || me) {
        var n = total.toLocaleString();
        var els2 = document.querySelectorAll('[data-count]');
        for (i = 0; i < els2.length; i++) {
          var u = updates.toLocaleString();
          els2[i].innerHTML = t('지금까지 ' + n + '번 다운로드되었습니다' + (updates > 0 ? ' · 업데이트 ' + u + '번' : ''),
                                tr('Downloaded {n} times so far').replace('{n}', n) + (updates > 0 ? tr(' · updated {n} times').replace('{n}', u) : '')) +
            (me ? ' ' + t('(이 기기에서 받는 건 세지 않음)', '(downloads from this device are not counted)') : '');
          els2[i].hidden = false;
        }
      }
    })['catch'](function () {});
  }

  // 지난 버전 받기: CHANGELOG.md 의 버전 목록에서 최신을 뺀 최근 n개를 zip 링크로 (#id 안의 ul 을 채움)
  // zip 은 DriveMemo-releases 저장소에 버전마다 남아 있음
  function oldVersions(id, n) {
    var box = document.getElementById(id);
    if (!box) return;
    fetch(RAW + 'CHANGELOG.md', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw 0;
      return r.text();
    }).then(function (md) {
      var re = /^## (\S+) \(([^)]+)\)/gm, m, vers = [];
      while ((m = re.exec(md))) vers.push([m[1], m[2]]);
      var out = '';
      for (var i = 1; i < vers.length && i <= n; i++) {
        var v = esc(vers[i][0]);
        out += '<li><a href="' + REPO + '/raw/main/DriveMemo-' + v + '.zip">DriveMemo ' + v + '</a> <small>(' + esc(vers[i][1]) + ')</small></li>';
      }
      if (out) box.innerHTML = out;
    })['catch'](function () {});
  }

  // CHANGELOG.md 의 '## 버전 (날짜)' 와 '- 항목' 만 옮겨 보여 줌: 최신 버전만 펼치고 나머지는 접음, 최근 12개
  // 한국어 = CHANGELOG.md, 다른 언어 = CHANGELOG-<코드>.md (배포할 때 release.ps1이 만듦, 아직 없으면 이 사이트의 changelog/ 것)
  function changelog(id) {
    logId = id;
    var box = document.getElementById(id), l = SUB || (html.className === 'en' ? 'en' : ''), f = l ? 'CHANGELOG-' + l + '.md' : 'CHANGELOG.md';
    var get = function (u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }); };
    var els = document.querySelectorAll('[data-log]');
    get(RAW + f).then(function (md) {
      for (var i = 0; i < els.length; i++) els[i].href = REPO + '/blob/main/' + f;
      return md;
    }, function () { return get((SUB ? '../' : '') + 'changelog/' + (l || 'en') + '.md'); }).then(function (md) {
      if (l !== (SUB || (html.className === 'en' ? 'en' : ''))) return;   // 그사이 언어를 바꿈
      var out = '', n = 0, lines = md.split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) {
        var s = lines[i], m = /^## (\S+)(?: \(([^)]+)\))?/.exec(s);
        if (m) {
          if (n) out += '</ul></details>';
          if (++n > 12) { n = 0; break; }
          out += '<details' + (n === 1 ? ' open' : '') + '><summary>' + esc(m[1]) + '<small>' + esc(m[2] || '') + '</small></summary><ul class="dots">';
        } else if (/^- /.test(s) && n) out += '<li>' + esc(s.slice(2)) + '</li>';
      }
      if (n) out += '</ul></details>';
      if (out) box.innerHTML = out;
    })['catch'](function () {});
  }

  return { sub: SUB, header: header, footer: footer, go: go, latest: latest, changelog: changelog, oldVersions: oldVersions,
    themes: T, theme: theme, pickTheme: pickTheme, isEn: function () { return !!SUB || html.className === 'en'; }, t: t };
})();
