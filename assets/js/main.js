/* ============================================================
   main.js — 初始化编排（最后加载）
   ============================================================ */
(function () {
  "use strict";
  var PF = window.PF;

  function boot() {
    PF.initI18n();        // 先铺文案（含结构化重渲染）
    PF.initDataViews();   // 数据驱动的 DOM
    PF.applyI18n();       // 数据渲染完再刷一遍纯文案标注
    PF.initProgress();    // 进度哨兵
    PF.initTransitions();
    PF.initReveal();
    PF.initScrollSpy();
    PF.initCarousel();
    PF.initReader();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
