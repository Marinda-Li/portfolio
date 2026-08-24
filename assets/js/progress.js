/* ============================================================
   progress.js — 全站 4 板块解锁进度
   判定：滚到页面哨兵（正文末尾）且本页停留 ≥3s。
   首帧着色由 <head> boot 脚本 + CSS 属性选择器完成，零闪烁；
   本模块负责运行时的写入、动效与重置。
   ============================================================ */
(function () {
  "use strict";
  var PF = window.PF;
  var KEY = "pf.progress";
  var SEGS = ["about", "experience", "coding", "spatial"];
  var DWELL_MS = 3000;

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { v: 1 };
  }
  function write(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  function syncDom(state) {
    var root = document.documentElement;
    SEGS.forEach(function (s) { root.dataset["pf" + s[0].toUpperCase() + s.slice(1)] = state[s] ? "1" : "0"; });
    var done = SEGS.filter(function (s) { return state[s]; }).length;
    var bar = document.querySelector(".pbar");
    if (bar) bar.setAttribute("aria-valuenow", String(done));
  }

  PF.progress = {
    state: read(),
    mark: function (seg) {
      var st = PF.progress.state;
      if (st[seg]) return;
      st[seg] = 1;
      write(st);
      syncDom(st);
      if (SEGS.every(function (s) { return st[s]; })) PF.progress.celebrate();
    },
    celebrate: function () {
      var root = document.documentElement;
      if (root.classList.contains("pf-complete")) return;
      root.classList.add("pf-complete");
      // 提示条 4s 后自动收起（保留完成态着色）
      setTimeout(function () { root.classList.add("pf-banner-hide"); }, 4000);
    },
    reset: function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      location.reload();
    }
  };

  // 首次进入即同步（boot 脚本已写过一次，这里兜底）
  syncDom(PF.progress.state);
  // 若刷新前已全读完，恢复完成态着色（不重复播横幅）
  if (SEGS.every(function (s) { return PF.progress.state[s]; })) {
    document.documentElement.classList.add("pf-complete", "pf-banner-hide");
  }

  PF.initProgress = function () {
    var page = document.body.dataset.page;
    if (SEGS.indexOf(page) === -1) return;

    var enter = performance.now();
    var sentinel = document.getElementById("read-sentinel");
    if (!sentinel) return;

    if (!("IntersectionObserver" in window)) {
      // 退化：停留够时长即算读过
      setTimeout(function () { PF.progress.mark(page); }, DWELL_MS + 4000);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var wait = DWELL_MS - (performance.now() - enter);
        if (wait <= 0) { PF.progress.mark(page); io.disconnect(); }
        else setTimeout(function () {
          PF.progress.mark(page);
          io.disconnect();
        }, wait);
      });
    }, { threshold: 0.1 });
    io.observe(sentinel);

    // footer 年份连点 5 次重置
    var year = document.querySelector(".footer-bottom .year");
    if (year) {
      var clicks = 0, timer = null;
      year.addEventListener("click", function () {
        clicks++;
        clearTimeout(timer);
        timer = setTimeout(function () { clicks = 0; }, 2000);
        if (clicks >= 5) { clicks = 0; PF.progress.reset(); }
      });
    }
  };
})();
