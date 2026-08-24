/* ============================================================
   i18n.js — 中英切换
   DOM 标注：data-i18n="key"（textContent）
            data-i18n-attr="aria-label:key;title:key2"
   文案来自 content.js 的对象字面量，不 fetch，file:// 可行。
   ============================================================ */
(function () {
  "use strict";
  var PF = window.PF;
  var KEY = "pf.lang";

  PF.lang = function () {
    return document.documentElement.dataset.lang || "zh";
  };

  PF.t = function (key) {
    var lang = PF.lang();
    var dict = (PF.i18n && PF.i18n[lang]) || {};
    return dict[key] != null ? dict[key] : ((PF.i18n.zh || {})[key] || key);
  };

  PF.applyI18n = function () {
    var lang = PF.lang();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = PF.t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) el.setAttribute(parts[0].trim(), PF.t(parts[1].trim()));
      });
    });

    // 语言键状态
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.setLang === lang));
    });

    // 结构化数据驱动的区域重新渲染（ui.js 里注册）
    if (PF.rerender) PF.rerender();
  };

  PF.setLang = function (lang, skipSave) {
    document.documentElement.dataset.lang = lang;
    if (!skipSave) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
    PF.applyI18n();
  };

  PF.initI18n = function () {
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () { PF.setLang(b.dataset.setLang); });
    });
    PF.applyI18n();
  };
})();
