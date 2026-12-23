'use strict';
// NOMAD 网页库统一皮肤脚本（3.7）
// 为每个库内页面注入一致的右下角悬浮导航胶囊与目录抽屉，目录来自 catalog.json（失败时回退到 library.html 入口）。
(function () {
  if (window.__WBSKIN__) return;
  window.__WBSKIN__ = true;

  var css = document.currentScript || null;
  var root = '';
  try {
    var src = (css && css.getAttribute('src')) || '';
    if (src) root = src.replace(/[^/]*$/, '');
  } catch (e) {}
  function url(p) { return root + p; }
  function isHubLib() { return /\/lib\//.test(location.pathname); }
  function libraryHref() { return url('library.html'); }
  function pageHref(file) { return url(String(file).split('/').map(encodeURIComponent).join('/')); }

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  ready(function () {
    var path = '';
    try { path = decodeURIComponent(location.pathname.split('/').pop() || ''); } catch (e) { path = ''; }
    if (path === 'library.html' || path === '') return; // 目录页 / 根路径不叠加悬浮层

    // 极简无样式页面：套用统一基底
    try {
      var hasStyle = false;
      var sheets = document.querySelectorAll('style,link[rel="stylesheet"]');
      for (var i = 0; i < sheets.length; i++) {
        var sh = sheets[i];
        if (sh.tagName === 'LINK' && /skin\.css/.test(sh.getAttribute('href') || '')) continue;
        if (sh.tagName === 'LINK') { hasStyle = true; break; }
        if ((sh.textContent || '').length > 60) { hasStyle = true; break; }
      }
      if (!hasStyle) document.body.classList.add('wbPlain');
    } catch (e) {}
    try { document.body.classList.add('wbPage'); } catch (e) {}

    // ---- 顶部光条 + 进入淡入 ----
    var line = document.createElement('div'); line.id = 'wbLine'; document.body.appendChild(line);
    var veil = document.createElement('div'); veil.id = 'wbVeil'; document.body.appendChild(veil);
    requestAnimationFrame(function () {
      line.classList.add('on'); line.style.width = '62%';
      setTimeout(function () {
        line.style.width = '100%'; line.classList.add('done');
        setTimeout(function () { line.style.width = '0'; line.classList.remove('on', 'done'); }, 380);
      }, 160);
      veil.classList.add('off');
      setTimeout(function () { try { veil.remove(); } catch (e) {} }, 520);
    });

    // ---- 悬浮胶囊 ----
    var dock = document.createElement('div'); dock.id = 'wbDock';
    dock.innerHTML =
      '<button type="button" class="wbPill" id="wbOpen" title="网页库目录（Alt+H）" aria-label="打开网页库目录">' +
        '<span class="wbMark">◈</span><b>网页库</b>' +
        '<span class="wbCur" id="wbCur"></span>' +
      '</button>' +
      '<button type="button" class="wbMini" id="wbHome" title="返回网页库目录" aria-label="返回网页库目录">⌂</button>' +
      '<button type="button" class="wbMini" id="wbFull" title="全屏" aria-label="全屏">⛶</button>';
    document.body.appendChild(dock);
    var curEl = dock.querySelector('#wbCur');
    var pageTitle = (document.title || '').replace(/\s*[-—·|].*NOMAD.*$/i, '').trim();
    curEl.textContent = pageTitle || path;

    // ---- 抽屉 ----
    var scrim = document.createElement('div'); scrim.id = 'wbScrim';
    var drawer = document.createElement('aside'); drawer.id = 'wbDrawer'; drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML =
      '<div class="wbDh"><span class="wbMark">◈</span><div><h3>网页库目录</h3><p>NOMAD WEB LIBRARY</p></div>' +
        '<button type="button" class="wbX" id="wbClose" aria-label="关闭">✕</button></div>' +
      '<label class="wbSearch"><span>⌕</span><input id="wbQ" type="text" placeholder="搜索页面、简介或分类…" autocomplete="off" spellcheck="false"></label>' +
      '<div class="wbCats" id="wbCats"></div>' +
      '<div class="wbList" id="wbList"><div class="wbEmpty">正在读取目录…</div></div>' +
      '<div class="wbFoot"><span>Alt+H 打开目录 · Esc 关闭</span><a href="' + libraryHref() + '" style="color:#8fc8ff;text-decoration:none">进入完整目录页 ↗</a></div>';
    document.body.appendChild(scrim);
    document.body.appendChild(drawer);

    var qEl = drawer.querySelector('#wbQ'), listEl = drawer.querySelector('#wbList'), catsEl = drawer.querySelector('#wbCats');
    var items = [], cats = [], q = '', cat = '', open = false, loaded = false;

    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function renderCats() {
      catsEl.innerHTML = '';
      var all = [['', '全部']].concat(cats.map(function (c) { return [c.name, c.name]; }));
      all.forEach(function (c) {
        var b = el('button', 'wbCat' + (cat === c[0] ? ' on' : ''), c[1]);
        b.type = 'button';
        b.onclick = function () { cat = c[0]; renderCats(); renderList(); };
        catsEl.appendChild(b);
      });
    }
    function renderList() {
      var ql = q.trim().toLowerCase();
      var list = items.filter(function (it) {
        if (cat && it.cat !== cat) return false;
        if (ql && (it.name + ' ' + (it.desc || '') + ' ' + it.cat + ' ' + it.file).toLowerCase().indexOf(ql) < 0) return false;
        return true;
      });
      listEl.innerHTML = '';
      if (!list.length) { listEl.appendChild(el('div', 'wbEmpty', '没有匹配的页面')); return; }
      var groups = [], seen = {};
      list.forEach(function (it) {
        var k = it.cat || '其他';
        if (!seen[k]) { seen[k] = { name: k, arr: [] }; groups.push(seen[k]); }
        seen[k].arr.push(it);
      });
      groups.forEach(function (g) {
        if (!cat) listEl.appendChild(el('div', 'wbGroup', g.name));
        g.arr.forEach(function (it) {
          var a = el('a', 'wbItem' + (it.file === path ? ' cur' : ''));
          a.href = pageHref(it.file);
          a.title = it.name + (it.desc ? ' · ' + it.desc : '');
          a.onclick = function () { closeDrawer(); setLine(); };
          var ic = el('span', 'wbIc', it.icon || '◇'); ic.style.color = it.color || '#7fd6ff';
          var tx = el('span', 'wbT');
          tx.appendChild(el('b', null, it.name));
          tx.appendChild(el('span', null, it.desc || it.file));
          a.appendChild(ic); a.appendChild(tx);
          a.appendChild(el('span', 'wbTag', it.cat || ''));
          listEl.appendChild(a);
        });
      });
    }
    function setLine() {
      line.classList.add('on'); line.style.width = '70%';
      setTimeout(function () { line.style.width = '100%'; line.classList.add('done'); }, 80);
    }
    function loadCatalog() {
      if (loaded) return;
      fetch(url('catalog.json'), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
        items = (d && d.items) || [];
        var seen = {};
        items.forEach(function (it) { if (it.cat && !seen[it.cat]) { seen[it.cat] = 1; cats.push({ name: it.cat }); } });
        loaded = true; renderCats(); renderList();
      }).catch(function () {
        listEl.innerHTML = '<div class="wbEmpty">目录读取失败，请<a href="' + libraryHref() + '" style="color:#8fc8ff">返回网页库目录页</a></div>';
      });
    }
    function openDrawer() {
      if (open) return;
      open = true; document.body.classList.add('wbDrawerOpen');
      scrim.classList.add('on'); drawer.classList.add('on'); drawer.setAttribute('aria-hidden', 'false');
      loadCatalog();
      setTimeout(function () { try { qEl.focus(); } catch (e) {} }, 180);
    }
    function closeDrawer() {
      if (!open) return;
      open = false; document.body.classList.remove('wbDrawerOpen');
      scrim.classList.remove('on'); drawer.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
    }

    dock.querySelector('#wbOpen').onclick = function () { if (open) closeDrawer(); else openDrawer(); };
    dock.querySelector('#wbHome').onclick = function () { setLine(); location.href = libraryHref(); };
    dock.querySelector('#wbFull').onclick = function () {
      try {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
      } catch (e) {}
    };
    scrim.onclick = closeDrawer;
    drawer.querySelector('#wbClose').onclick = closeDrawer;
    var deb = 0;
    qEl.addEventListener('input', function () {
      clearTimeout(deb);
      deb = setTimeout(function () { q = qEl.value || ''; renderList(); }, 50);
    });
    document.addEventListener('keydown', function (e) {
      if (e.altKey && (e.key === 'h' || e.key === 'H')) { e.preventDefault(); if (open) closeDrawer(); else openDrawer(); return; }
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        var links = Array.prototype.slice.call(listEl.querySelectorAll('.wbItem'));
        if (!links.length) return;
        var idx = links.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') idx = (idx + 1) % links.length; else idx = idx <= 0 ? links.length - 1 : idx - 1;
        e.preventDefault(); links[idx].focus();
      }
    });
    // 站内链接拦截：给跳转加一点顶部光条反馈
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      var href = a.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#' || /^(javascript:|mailto:|tel:)/i.test(href)) return;
      setLine();
    }, true);
    window.addEventListener('pageshow', function (e) { if (e.persisted) { closeDrawer(); try { veil.remove(); } catch (err) {} } });
  });
})();
