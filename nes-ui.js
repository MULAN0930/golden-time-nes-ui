/* @ds-bundle: {"format":4,"namespace":"GoldenTimeUI","components":[{"name":"Icon"},{"name":"Button"},{"name":"IconButton"},{"name":"Toggle"},{"name":"GoldenTimeHUD"},{"name":"ItemButton"},{"name":"MyCarMarker"},{"name":"SpeechBubble"},{"name":"DialogBox"},{"name":"ChoicePanel"},{"name":"ResultPopup"},{"name":"LegalCard"},{"name":"SettingsModal"}]} */
/* 골든타임 NES UI — vanilla JS helpers (프레임워크 없음, A-Frame 위 HTML 오버레이용) */
(function () {
  "use strict";

  /* 12×12 픽셀 아이콘. '#' = 칠하는 칸. 피그마 01 Icons와 같은 도트 */
  var ICONS = {
    clock:    ["....####....","..##....##..",".#...#....#.",".#...#....#.","#....#.....#","#....####..#","#..........#","#..........#",".#........#.",".#........#.","..##....##..","....####...."],
    megaphone:[".........##.",".......####.",".....######.",".###########",".###########",".###########",".###########",".....######.",".......####.",".........##.","..###.......","..###......."],
    hammer:   [".########...","##########..","##########..",".########...","....##......","....##......","....##......","....##......","....##......","....##......","...####.....","...####....."],
    home:     [".....##.....","....####....","...######...","..########..",".##########.","############","..########..","..########..","..###..###..","..###..###..","..###..###..","..###..###.."],
    retry:    ["....####.#..","..##....###.",".#......###.",".#.....####.","#...........","#...........","#..........#","#..........#",".#........#.",".#........#.","..##....##..","....####...."],
    check:    ["............","...........#","..........##",".........###","........###.","##.....###..","###...###...",".###.###....","..#####.....","...###......","....#.......","............"],
    x:        ["##........##","###......###",".###....###.","..###..###..","...######...","....####....","....####....","...######...","..###..###..",".###....###.","###......###","##........##"],
    warning:  [".....##.....","....####....","....####....","...##..##...","...##..##...","..###..###..","..###..###..",".####..####.",".##########.","#####..#####","#####..#####","############"],
    gear:     [".....##.....","..#.####.#..",".##########.","..###..###..",".###....###.","####....####","####....####",".###....###.","..###..###..",".##########.","..#.####.#..",".....##....."],
    fire:     [".....#......",".....##.....","....###.....","....####..#.","...#####.##.","..########..",".#########..",".####.####..",".###...####.",".###....###.","..###..###..","...######..."],
    coffee:   ["..#..#..#...","...#..#..#..","..#..#..#...","............","##########..","#........###","#........#.#","#........#.#","#........###",".#......#...","..######....","############"],
    cursor:   ["##..........","####........","######......","########....","##########..","############","############","##########..","########....","######......","####........","##.........."],
    car:      ["............","...######...","..#......#..",".#..#..#..#.","############","#..........#","#.##....##.#","############",".##......##.",".##......##.","............","............"],
    sound:    [".....#......","....##...#..","...###....#.","#####...#..#","#####....#.#","#####....#.#","#####....#.#","#####...#..#","...###....#.","....##...#..",".....#......","............"],
    pause:    ["............",".###....###.",".###....###.",".###....###.",".###....###.",".###....###.",".###....###.",".###....###.",".###....###.",".###....###.",".###....###.","............"],
    arrowdown:["....####....","....####....","....####....","....####....","....####....","############",".##########.","..########..","...######...","....####....",".....##.....","............"]
  };

  function iconSVG(name) {
    var rows = ICONS[name];
    if (!rows) return "";
    var r = "";
    for (var y = 0; y < rows.length; y++) {
      var row = rows[y], x = 0;
      while (x < row.length) {
        if (row[x] === "#") {
          var x2 = x;
          while (x2 < row.length && row[x2] === "#") x2++;
          r += '<rect x="' + x + '" y="' + y + '" width="' + (x2 - x) + '" height="1"/>';
          x = x2;
        } else x++;
      }
    }
    return '<svg viewBox="0 0 12 12" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">' + r + "</svg>";
  }

  /* <i class="gt-icon" data-gt-icon="clock"></i> 를 모두 SVG로 채움 */
  function mountIcons(root) {
    var els = (root || document).querySelectorAll("[data-gt-icon]");
    for (var i = 0; i < els.length; i++) els[i].innerHTML = iconSVG(els[i].getAttribute("data-gt-icon"));
  }

  function formatTime(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  /* 골든타임 HUD 갱신. 남은 비율로 상태 자동 결정 */
  function setGoldenTime(hud, remain, total) {
    var pct = total > 0 ? Math.max(0, Math.min(1, remain / total)) : 0;
    var state = pct <= 0 ? "over" : pct <= 0.25 ? "danger" : pct <= 0.6 ? "caution" : "safe";
    hud.style.setProperty("--gt-pct", String(Math.round(pct * 78) / 78)); /* 칸 단위로 끊어서 */
    hud.setAttribute("data-state", state);
    var t = hud.querySelector(".gt-hud__time");
    if (t) t.textContent = formatTime(remain);
    var l = hud.querySelector(".gt-hud__label");
    if (l) l.textContent = state === "over" ? "골든타임 초과" : "골든타임";
    return state;
  }

  /* 선택지: ↑↓ 로 커서 이동, Enter/클릭으로 선택 */
  function initChoice(panel, onSelect) {
    var opts = [].slice.call(panel.querySelectorAll(".gt-choice__option"));
    var idx = Math.max(0, opts.findIndex(function (o) { return o.getAttribute("aria-selected") === "true"; }));
    function paint() {
      opts.forEach(function (o, i) {
        o.setAttribute("aria-selected", i === idx ? "true" : "false");
        var b = o.querySelector(".gt-btn");
        if (b) b.classList.toggle("gt-btn--warning", i === idx);
      });
    }
    opts.forEach(function (o, i) {
      o.addEventListener("mouseenter", function () { idx = i; paint(); });
      o.addEventListener("click", function () { idx = i; paint(); if (onSelect) onSelect(o.getAttribute("data-value"), i); });
    });
    function key(e) {
      if (e.key === "ArrowDown") { idx = (idx + 1) % opts.length; paint(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { idx = (idx - 1 + opts.length) % opts.length; paint(); e.preventDefault(); }
      else if (e.key === "Enter" && onSelect) onSelect(opts[idx].getAttribute("data-value"), idx);
    }
    panel.addEventListener("keydown", key);
    paint();
    return { destroy: function () { panel.removeEventListener("keydown", key); } };
  }

  /* 대사창 타자 효과. 클릭하면 바로 전부 표시 */
  function typewrite(el, text, cps) {
    var i = 0, speed = 1000 / (cps || 30), timer;
    el.textContent = "";
    return new Promise(function (resolve) {
      function done() { clearInterval(timer); el.textContent = text; resolve(); }
      timer = setInterval(function () { i++; el.textContent = text.slice(0, i); if (i >= text.length) done(); }, speed);
      el.addEventListener("click", done, { once: true });
    });
  }

  /* 설정 (localStorage) */
  var KEY = "gt-settings";
  var DEFAULTS = { bgm: true, sfx: true, shake: true };
  var settings = {
    get: function () {
      try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(KEY) || "{}")); }
      catch (e) { return Object.assign({}, DEFAULTS); }
    },
    set: function (k, v) {
      var s = settings.get(); s[k] = v;
      try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
      document.dispatchEvent(new CustomEvent("gt:settings", { detail: s }));
      return s;
    },
    /* [data-setting="bgm"] 토글들을 저장값과 연결 */
    bind: function (root) {
      var s = settings.get();
      var els = (root || document).querySelectorAll(".gt-toggle[data-setting]");
      [].forEach.call(els, function (b) {
        var k = b.getAttribute("data-setting");
        function paint(v) { b.setAttribute("aria-pressed", v ? "true" : "false"); b.textContent = v ? "ON" : "OFF"; }
        paint(s[k]);
        b.addEventListener("click", function () { paint(settings.set(k, b.getAttribute("aria-pressed") !== "true")[k]); });
      });
    }
  };

  /* 화면 흔들림 (설정에서 끄면 무시) */
  function shake(el) {
    if (!settings.get().shake) return;
    el.classList.remove("gt-shake"); void el.offsetWidth; el.classList.add("gt-shake");
  }

  /* 팝업 열기/닫기: overlay 안의 popup을 다시 재생 */
  function open(overlay) { overlay.hidden = false; var p = overlay.firstElementChild; if (p) { p.style.animation = "none"; void p.offsetWidth; p.style.animation = ""; } }
  function close(overlay) { overlay.hidden = true; }

  /* 3D 오브젝트 위치 → 화면 좌표 (MY CAR 마커용). three.js 카메라 필요 */
  function projectToScreen(anchorEl, object3D, camera, canvas) {
    var THREE = window.THREE || (window.AFRAME && window.AFRAME.THREE);
    if (!THREE) return;
    var v = new THREE.Vector3();
    object3D.getWorldPosition(v);
    v.project(camera);
    var r = canvas.getBoundingClientRect();
    anchorEl.style.left = ((v.x * 0.5 + 0.5) * r.width) + "px";
    anchorEl.style.top = ((-v.y * 0.5 + 0.5) * r.height) + "px";
    anchorEl.style.display = v.z < 1 ? "" : "none";
  }

  /* UI 배율: 1 = 원본, 2 = 1920 화면. 정수배만 쓰기 */
  function setScale(n, el) { (el || document.documentElement).style.setProperty("--s", String(Math.max(1, Math.round(n)))); }

  /* 픽셀 도장: <canvas class="gt-legal__stamp" data-text="보상 제외"> 를 도트 고무도장처럼 그림 */
  function renderStamp(cv) {
    var text = cv.getAttribute("data-text") || "보상 제외";
    var draw = function () {
      var W = 70, H = 30, x, y, i;
      cv.width = W; cv.height = H;
      var ctx = cv.getContext("2d");
      ctx.font = '700 12px "Galmuri11", "Do Hyeon", sans-serif';
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = "#000";
      var tw = Math.round(ctx.measureText(text).width);
      ctx.fillText(text, Math.round((W - tw) / 2), 20);
      var img = ctx.getImageData(0, 0, W, H), d = img.data;
      var on = new Uint8Array(W * H);
      for (i = 0; i < W * H; i++) on[i] = d[i * 4 + 3] > 140 ? 1 : 0;
      var rect = function (x0, y0, x1, y1) { for (x = x0; x <= x1; x++) { on[y0 * W + x] = 1; on[y1 * W + x] = 1; } for (y = y0; y <= y1; y++) { on[y * W + x0] = 1; on[y * W + x1] = 1; } };
      rect(0, 0, W - 1, H - 1); rect(1, 1, W - 2, H - 2); rect(4, 4, W - 5, H - 5);
      var seed = 7; var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      var worn = [[W * 0.15, 1], [W - 2, H * 0.75], [W * 0.6, H - 2]];
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        if (!on[y * W + x]) continue;
        var edge = x < 6 || y < 6 || x > W - 7 || y > H - 7, p = edge ? 0.1 : 0.035;
        if (edge) worn.forEach(function (w) { var dx = x - w[0], dy = y - w[1]; if (dx * dx + dy * dy < 30) p = 0.6; });
        if (rnd() < p) on[y * W + x] = 0;
      }
      for (i = 0; i < W * H; i++) { d[i * 4] = 206; d[i * 4 + 1] = 55; d[i * 4 + 2] = 43; d[i * 4 + 3] = on[i] ? 255 : 0; }
      ctx.clearRect(0, 0, W, H); ctx.putImageData(img, 0, 0);
    };
    if (document.fonts && document.fonts.load) document.fonts.load('700 12px "Galmuri11"').then(draw, draw); else draw();
  }

  window.GoldenTimeUI = {
    ICONS: ICONS, iconSVG: iconSVG, mountIcons: mountIcons,
    formatTime: formatTime, setGoldenTime: setGoldenTime,
    initChoice: initChoice, typewrite: typewrite,
    settings: settings, shake: shake, open: open, close: close,
    projectToScreen: projectToScreen, setScale: setScale, renderStamp: renderStamp
  };
})();
