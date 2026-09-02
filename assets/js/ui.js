/* ============================================================
   ui.js — 分屏转场 / 揭示动效 / 扇形卡片堆 / scroll spy /
           轮播 / coding 筛选 / 空间设计翻阅器
   ============================================================ */
(function () {
  "use strict";
  var PF = window.PF;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function L(obj) { return obj ? (obj[PF.lang()] || obj.zh || "") : ""; }

  /* ---------- 页面转场：点击内链 → 色块铺屏 → 跳转 ---------- */
  PF.initTransitions = function () {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-transition]");
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (reduceMotion) return; // 直接跳
      e.preventDefault();
      var col = a.closest(".col");
      if (col && col.dataset.tint) {
        document.body.style.setProperty("--enter-bg", col.dataset.tint);
      }
      document.body.classList.add("is-leaving");
      setTimeout(function () { location.href = href; }, 260);
    });
  };

  /* ---------- 进入视口揭示 ---------- */
  PF.initReveal = function () {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { io.observe(el); });
  };

  /* ---------- 首页扇形卡片堆 ---------- */
  function renderDeckCaptions() {
    var cards = PF.data.feedCards || [];
    document.querySelectorAll(".deck .dcard").forEach(function (el, i) {
      var c = cards[i];
      if (!c) return;
      el.querySelector("h3").textContent = L({ zh: c.zh, en: c.en });
      el.querySelector(".tag").textContent = L(c.tag);
    });
  }
  PF.initDeck = function () {
    var deck = document.querySelector(".deck");
    if (!deck) return;
    var cards = PF.data.feedCards || [];
    var frag = document.createDocumentFragment();
    cards.forEach(function (c, i) {
      var k = i - (cards.length - 1) / 2; // -3..3
      var el = document.createElement("a");
      el.className = "dcard";
      el.href = c.href || "#";
      if (el.href.indexOf("#") !== 0) el.setAttribute("data-transition", "");
      el.style.setProperty("--r", (k * 7) + "deg");
      el.style.setProperty("--x", (k * 94) + "px");
      el.style.setProperty("--y", (k * k * 9) + "px");
      el.style.setProperty("--z", String(10 - Math.abs(k)));
      var media = c.img
        ? '<div class="ph" style="padding:0"><img src="' + c.img + '" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>'
        : '<div class="ph" style="--ph-a:' + c.a + ';--ph-b:' + c.b + '"><span class="ph-glyph">&lt;/&gt;</span></div>';
      el.innerHTML = media + '<div class="cap"><h3></h3><span class="tag"></span></div>';
      frag.appendChild(el);
    });
    var anchor = deck.querySelector(".bubble");
    deck.insertBefore(frag, anchor || null);
    renderDeckCaptions();
  };

  /* ---------- 实习页 scroll spy ---------- */
  PF.initScrollSpy = function () {
    var links = document.querySelectorAll(".exp-side nav a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          var a = map[en.target.id];
          if (a) a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  };

  /* ---------- 轮播（scroll-snap + scrollBy） ---------- */
  PF.initCarousel = function () {
    document.querySelectorAll(".carousel").forEach(function (car) {
      var track = car.querySelector(".track");
      var prev = car.querySelector('[data-dir="-1"]');
      var next = car.querySelector('[data-dir="1"]');
      if (!track || !prev || !next) return;
      function step() {
        var card = track.firstElementChild;
        return card ? card.getBoundingClientRect().width + 16 : 300;
      }
      function sync() {
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      }
      prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
      next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
      track.addEventListener("scroll", sync, { passive: true });
      sync();
    });
  };

  /* ---------- 实习页：关于两点 / roles / 分组可折叠实习列表 ---------- */
  function renderExp() {
    var pts = document.getElementById("exp-about-points");
    if (pts) {
      pts.innerHTML = PF.data.exp.aboutPoints.map(function (p) {
        return '<p class="about-pt"><span class="pt-label">' + L(p.label) + "</span>" + L(p.text) + "</p>";
      }).join("");
    }
    var roles = document.getElementById("exp-roles");
    if (roles) {
      roles.innerHTML = PF.data.exp.roles.map(function (r) {
        return '<span class="chip chip-static">' + r + "</span>";
      }).join("");
    }
    var jobs = document.getElementById("exp-jobs");
    if (jobs) {
      // 记住固定/展开状态，语言切换重渲染后恢复
      var state = {};
      jobs.querySelectorAll(".job").forEach(function (j) {
        var h = j.querySelector(".job-head");
        state[h.dataset.job] = { pinned: j.dataset.pinned === "1", open: h.getAttribute("aria-expanded") === "true" };
      });
      jobs.innerHTML = PF.data.exp.jobs.map(function (j, i) {
        var st = state[i] || {};
        var open = st.open ? "true" : "false";
        return '<article class="job"' + (st.pinned ? ' data-pinned="1"' : "") + '>' +
          '<button type="button" class="job-head" aria-expanded="' + open + '" data-job="' + i + '">' +
            '<span class="job-initial" aria-hidden="true">' + j.initial + "</span>" +
            '<span class="job-meta"><h3>' + L({ zh: j.zh.company, en: j.en.company }) + "</h3>" +
            '<span class="job-role">' + L({ zh: j.zh.role, en: j.en.role }) + "</span></span>" +
            '<span class="job-period">' + j.period + "</span>" +
            '<span class="job-toggle"><span class="t-open">' + PF.t("exp.job.expand") + ' +</span><span class="t-close">' + PF.t("exp.job.collapse") + ' −</span></span>' +
          "</button>" +
          '<p class="job-summary">' + L({ zh: j.zh.summary, en: j.en.summary }) + "</p>" +
          '<div class="job-detail"' + (st.open ? "" : " hidden") + ">" +
            L({ zh: j.zh.details, en: j.en.details }).map(function (g, gi) {
              return '<div class="pj' + (g.key ? " key" : "") + '">' +
                '<span class="pj-n">' + (gi + 1) + ".</span>" +
                '<span class="pj-b"><span class="pj-t">' + g.t + "</span>" + g.b + "</span></div>" +
                (g.subs ? '<ul class="subs">' + g.subs.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ul>" : "");
            }).join("") +
          "</div></article>";
      }).join("");
    }
    /* 建筑 · 设计实习（简行，无详情） */
    var arch = document.getElementById("exp-arch-jobs");
    if (arch) {
      arch.innerHTML = (PF.data.exp.archJobs || []).map(function (j) {
        return '<article class="job">' +
          '<div class="job-head job-head-static">' +
            '<span class="job-initial gray" aria-hidden="true">' + j.initial + "</span>" +
            '<span class="job-meta"><h3>' + L({ zh: j.zh.company, en: j.en.company }) + "</h3>" +
            '<span class="job-role">' + L({ zh: j.zh.role, en: j.en.role }) + "</span></span>" +
            '<span class="job-period">' + j.period + "</span>" +
          "</div></article>";
      }).join("");
    }
  }

  function setJobOpen(job, open) {
    var detail = job.querySelector(".job-detail");
    var head = job.querySelector(".job-head");
    if (!detail || !head) return;
    detail.hidden = !open;
    head.setAttribute("aria-expanded", open ? "true" : "false");
  }
  /* 点击「展开详情」→ 固定展开；再点 → 取消固定并收起 */
  document.addEventListener("click", function (e) {
    var head = e.target.closest(".job-head");
    if (!head || head.classList.contains("job-head-static")) return;
    var job = head.parentElement;
    if (!job.querySelector(".job-detail")) return;
    if (job.dataset.pinned === "1") {
      job.dataset.pinned = "0";
      setJobOpen(job, false);
    } else {
      job.dataset.pinned = "1";
      setJobOpen(job, true);
    }
  });
  /* hover 简介/条目 → 自动展开；移出 → 未固定则收起（仅互联网组 .jobs-hover） */
  document.addEventListener("pointerover", function (e) {
    var job = e.target.closest(".jobs-hover .job");
    if (!job || job.dataset.hovering === "1") return;
    job.dataset.hovering = "1";
    setJobOpen(job, true);
  });
  document.addEventListener("pointerout", function (e) {
    var job = e.target.closest(".jobs-hover .job");
    if (!job || job.dataset.hovering !== "1") return;
    if (e.relatedTarget && job.contains(e.relatedTarget)) return;
    job.dataset.hovering = "0";
    if (job.dataset.pinned !== "1") setJobOpen(job, false);
  });
  /* 建筑组气泡：整组折叠/展开 */
  document.addEventListener("click", function (e) {
    var gt = e.target.closest(".group-toggle");
    if (!gt) return;
    var body = document.getElementById(gt.getAttribute("aria-controls"));
    if (!body) return;
    var open = body.hidden;
    body.hidden = !open;
    gt.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* ---------- about 页结构化渲染 ---------- */
  function renderAbout() {
    var kvBox = document.getElementById("about-kv");
    if (kvBox) {
      kvBox.innerHTML = (PF.data.about.profile || []).map(function (row) {
        var dd = L({ zh: row.zh, en: row.en });
        if (row.sub) dd += '<span class="kv-sub">' + L(row.sub) + "</span>";
        return '<div class="kv-row' + (row.wide ? " wide" : "") + '"><dt>' + PF.t(row.k) + "</dt><dd>" + dd + "</dd></div>";
      }).join("");
    }
    var edu = document.getElementById("about-edu");
    if (edu) {
      edu.innerHTML = (PF.data.about.edu || []).map(function (t) {
        return '<li><span class="t-date">' + t.date + '</span><span class="edu-main">' + L({ zh: t.zh, en: t.en }) +
          (t.sub ? '<span class="edu-sub">' + L(t.sub) + "</span>" : "") + "</span></li>";
      }).join("");
    }
    var blocks = document.getElementById("about-skill-blocks");
    if (blocks) {
      blocks.innerHTML = (PF.data.about.skillBlocks || []).map(function (b) {
        return '<p class="about-pt"><span class="pt-label">' + L({ zh: b.zh.t, en: b.en.t }) + "</span>" + L({ zh: b.zh.d, en: b.en.d }) + "</p>";
      }).join("");
    }
    var skills = document.getElementById("about-skills");
    if (skills) {
      skills.innerHTML = PF.data.about.skills.map(function (s) {
        return '<span class="chip chip-static">' + s + "</span>";
      }).join("");
    }
    var awards = document.getElementById("about-awards");
    if (awards) {
      awards.innerHTML = (PF.data.about.awardGroups || []).map(function (g) {
        return '<div class="award-block"><h3>' + L(g.group) + '</h3><div class="award-row">' +
          g.items.map(function (a) {
            var hi = a.hi ? ' chip-hi chip-hi-' + a.hi : '';
            return '<span class="chip chip-static' + hi + '">' + L(a) + "</span>";
          }).join("") +
          "</div></div>";
      }).join("");
    }
    var eduExtra = document.getElementById("about-edu-extra");
    if (eduExtra) {
      eduExtra.innerHTML = (PF.data.about.eduExtra || []).map(function (b) {
        return '<div class="edu-extra-block">' +
          '<div class="edu-extra-subhead" data-i18n="about.edu.extra.title"></div>' +
          '<h3>' + L(b.role) + '</h3>' +
          '<ol class="edu-extra-list">' +
          b.items.map(function (it) { return '<li>' + L(it) + "</li>"; }).join("") +
          "</ol></div>";
      }).join("");
    }
  }

  /* ---------- coding 页 ---------- */
  function renderProjects() {
    var box = document.getElementById("proj-list");
    if (!box) return;
    box.innerHTML = PF.data.coding.projects.map(function (p) {
      var title = L({ zh: p.zh.t, en: p.en.t });
      var swatch = p.img
        ? '<a class="swatch swatch-img" href="' + p.url + '" target="_blank" rel="noopener" aria-label="' + title + '"><img src="' + p.img + '" alt="" loading="lazy"></a>'
        : '<div class="swatch" style="--sw-a:' + p.a + ";--sw-b:" + p.b + '" aria-hidden="true"></div>';
      var head = p.url
        ? '<h3><a class="proj-link" href="' + p.url + '" target="_blank" rel="noopener">' + title + '<span class="pl-arr" aria-hidden="true">↗</span></a></h3>'
        : "<h3>" + title + "</h3>";
      return '<article class="proj-item" data-cat="' + p.cat + '">' +
        swatch +
        "<div>" + head +
        '<div class="stack">' + p.stack.map(function (s) { return '<span class="chip chip-static">' + s + "</span>"; }).join("") + "</div>" +
        (p.zh.s || p.en.s ? '<p class="proj-slogan">' + L({ zh: p.zh.s, en: p.en.s }) + "</p>" : "") +
        "<p>" + L({ zh: p.zh.d, en: p.en.d }) + "</p></div>" +
        '<div class="metrics"><span class="chip chip-hl chip-static">' + L(p.badge) + "</span><span>" + p.year + "</span></div></article>";
    }).join("");
    applyFilter(document.querySelector(".coding-side .chip[data-active='true']"));
  }
  function applyFilter(activeChip) {
    var f = activeChip ? activeChip.dataset.filter : "all";
    document.querySelectorAll(".proj-item").forEach(function (el) {
      el.hidden = f !== "all" && el.dataset.cat !== f;
    });
  }
  PF.initCoding = function () {
    var side = document.querySelector(".coding-side");
    if (!side) return;
    side.innerHTML = PF.data.coding.filters.map(function (f, i) {
      var label = f.k ? PF.t(f.k) : L({ zh: f.zh, en: f.en });
      return '<button class="chip" data-filter="' + f.id + '" data-active="' + (i === 0) + '">' + label + "</button>";
    }).join("");
    side.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      side.querySelectorAll(".chip").forEach(function (c) { c.dataset.active = "false"; });
      chip.dataset.active = "true";
      applyFilter(chip);
    });
    renderProjects();
  };

  /* ---------- 空间设计翻阅器 ---------- */
  PF.initReader = function () {
    var reader = document.querySelector(".reader");
    if (!reader) return;
    var cfg = PF.portfolio;
    var track = reader.querySelector(".track");
    var ind = reader.querySelector(".page-ind");
    var mini = reader.querySelector(".mini-progress");
    var prev = reader.querySelector('[data-r="-1"]');
    var next = reader.querySelector('[data-r="1"]');
    var fsBtn = reader.querySelector(".fs-side");
    var cur = 0, total = 0, pdfDoc = null, renderTasks = {};

    function buildMini() {
      mini.innerHTML = "";
      for (var i = 0; i < total; i++) mini.appendChild(document.createElement("i"));
    }
    function syncUI() {
      ind.textContent = String(cur + 1).padStart(2, "0") + " " + PF.t("spatial.page.of") + " " + total;
      prev.disabled = cur <= 0;
      next.disabled = cur >= total - 1;
      Array.prototype.forEach.call(mini.children, function (seg, i) {
        seg.classList.toggle("on", i <= cur);
      });
      track.style.transform = "translateX(" + (-cur * 100) + "%)";
      if (pdfDoc) { renderPage(cur); renderPage(cur + 1); renderPage(cur - 1); }
    }
    function go(n) {
      var t = Math.max(0, Math.min(total - 1, n));
      if (t === cur) return;
      cur = t;
      syncUI();
    }
    /* 外部跳转入口：轴线标签 / 首页卡片 #p=N（1 起页码） */
    PF.readerGo = function (n1) { go(n1 - 1); };
    function jumpFromHash() {
      var m = /[#&]p=(\d+)/.exec(location.hash || "");
      if (m) go(parseInt(m[1], 10) - 1);
    }
    window.addEventListener("hashchange", jumpFromHash);

    /* --- placeholder 模式 --- */
    function buildPlaceholder() {
      total = cfg.placeholderPages;
      track.innerHTML = "";
      for (var i = 0; i < total; i++) {
        var page = document.createElement("div");
        page.className = "page";
        page.innerHTML = '<div class="sheet"><div class="ph-page">' +
          '<span class="pg-no">' + String(i + 1).padStart(2, "0") + "</span>" +
          '<span class="pg-note">' + PF.t("spatial.ph.note") + "</span></div></div>";
        track.appendChild(page);
      }
      buildMini();
      syncUI();
      jumpFromHash();
    }

    /* --- pdf 模式（需 http(s)，动态加载 pdf.js ESM） --- */
    function dprScale(viewport) {
      var sheetEl = track.children[cur] && track.children[cur].querySelector(".sheet");
      var sheetW = sheetEl && sheetEl.clientWidth ? sheetEl.clientWidth : Math.min(1080, reader.clientWidth - 48);
      var scale = (sheetW / viewport.width) * (window.devicePixelRatio || 1) * 2.0;
      return Math.max(1, Math.min(scale, 4000 / viewport.width)); // canvas 宽上限 4000px
    }
    function showLoading() {
      track.innerHTML = '<div class="page"><div class="sheet"><div class="ph-page">' +
        '<span class="pg-note">' + PF.t("spatial.loading") + "</span></div></div></div>";
      ind.textContent = "";
      prev.disabled = next.disabled = true;
    }
    function renderPage(i) {
      if (!pdfDoc || i < 0 || i >= total) return;
      var canvas = track.children[i] && track.children[i].querySelector("canvas");
      if (!canvas || canvas.dataset.done === "1") return;
      if (renderTasks[i]) renderTasks[i].cancel();
      pdfDoc.getPage(i + 1).then(function (page) {
        var base = page.getViewport({ scale: 1 });
        var vp = page.getViewport({ scale: dprScale(base) });
        canvas.width = vp.width;
        canvas.height = vp.height;
        var task = page.render({ canvasContext: canvas.getContext("2d"), viewport: vp });
        renderTasks[i] = task;
        task.promise.then(function () {
          canvas.dataset.done = "1";
          delete renderTasks[i];
        }).catch(function () { delete renderTasks[i]; });
      });
    }
    function buildPdf() {
      showLoading();
      import(cfg.pdfjs).then(function (pdfjs) {
        pdfjs.GlobalWorkerOptions.workerSrc = cfg.pdfjsWorker;
        return pdfjs.getDocument(cfg.src).promise;
      }).then(function (doc) {
        pdfDoc = doc;
        total = doc.numPages;
        track.innerHTML = "";
        for (var i = 0; i < total; i++) {
          var page = document.createElement("div");
          page.className = "page";
          page.innerHTML = '<div class="sheet"><canvas></canvas></div>';
          track.appendChild(page);
        }
        buildMini();
        syncUI();
        jumpFromHash();
      }).catch(function (err) {
        console.error("PDF 加载失败，回退占位模式：", err);
        buildPlaceholder();
      });
    }

    /* --- 交互 --- */
    prev.addEventListener("click", function () { go(cur - 1); });
    next.addEventListener("click", function () { go(cur + 1); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(cur - 1);
      else if (e.key === "ArrowRight") go(cur + 1);
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(total - 1);
    });
    reader.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 24) {
        e.preventDefault();
        go(cur + (e.deltaX > 0 ? 1 : -1));
      }
    }, { passive: false });
    // 触屏 swipe
    var sx = null;
    track.addEventListener("pointerdown", function (e) { sx = e.clientX; });
    track.addEventListener("pointerup", function (e) {
      if (sx == null) return;
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 60) go(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
    // 双击页面 → 全屏
    reader.querySelector(".viewport").addEventListener("dblclick", function () { fsBtn.click(); });
    // 防下载：禁右键菜单 / 拖拽
    reader.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    reader.addEventListener("dragstart", function (e) { e.preventDefault(); });

    /* --- 全屏 --- */
    var idleTimer = null;
    function refreshRender() { // 进出全屏后按新宽度重渲，保证清晰度
      if (!pdfDoc) return;
      Array.prototype.forEach.call(track.querySelectorAll("canvas"), function (c) { delete c.dataset.done; });
      renderPage(cur); renderPage(cur + 1); renderPage(cur - 1);
    }
    function wake() {
      reader.classList.remove("ui-idle");
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () { reader.classList.add("ui-idle"); }, 2200);
    }
    function inFs() { return document.fullscreenElement === reader || reader.classList.contains("fs-mode"); }
    fsBtn.addEventListener("click", function () {
      if (inFs()) {
        if (document.fullscreenElement) document.exitFullscreen();
        reader.classList.remove("fs-mode");
        refreshRender();
      } else if (reader.requestFullscreen) {
        reader.requestFullscreen().then(wake).catch(function () {
          reader.classList.add("fs-mode");
          wake();
          refreshRender();
        });
      } else {
        reader.classList.add("fs-mode");
        wake();
        refreshRender();
      }
    });
    document.addEventListener("fullscreenchange", function () {
      if (!document.fullscreenElement) reader.classList.remove("fs-mode", "ui-idle");
      else wake();
      refreshRender();
    });
    reader.addEventListener("pointermove", function () { if (inFs()) wake(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && reader.classList.contains("fs-mode")) reader.classList.remove("fs-mode");
    });

    if (cfg.mode === "pdf" && location.protocol.indexOf("http") === 0) buildPdf();
    else buildPlaceholder();
  };

  /* ---------- 空间设计：作品索引竖向轴线 ---------- */
  function renderWorksAxis() {
    var box = document.getElementById("works-axis");
    if (!box) return;
    box.innerHTML = (PF.data.works || []).map(function (w) {
      var title = L({ zh: w.zh.title, en: w.en.title });
      var space = L({ zh: w.zh.space, en: w.en.space });
      var award = L({ zh: w.zh.award, en: w.en.award });
      return '<li><button type="button" class="axis-item" data-page="' + w.page + '">' +
        '<span class="axis-dot" aria-hidden="true"></span>' +
        '<span class="axis-thumb"><img src="' + w.img + '" alt="" loading="lazy"></span>' +
        '<span class="axis-meta"><b>' + title + '</b>' +
        '<span class="axis-space">' + space + '</span>' +
        (award ? '<span class="axis-award">' + award + '</span>' : '') +
        '</span>' +
        '<span class="axis-pg">P.' + String(w.page).padStart(2, "0") + ' →</span>' +
        '</button></li>';
    }).join("");
  }
  /* 轴线点击 → 翻阅器跳到作品起始页（事件委托，只绑一次） */
  document.addEventListener("click", function (e) {
    var it = e.target.closest(".axis-item");
    if (!it) return;
    var n = parseInt(it.dataset.page, 10);
    if (PF.readerGo) PF.readerGo(n);
    var reader = document.querySelector(".reader");
    if (reader && reader.scrollIntoView) reader.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* ---------- footer 社交（静态展示，无跳转） ---------- */
  function renderFooter() {
    var box = document.getElementById("foot-social");
    if (!box) return;
    box.innerHTML = (PF.data.social || []).map(function (s) {
      return "<li><a>" + L({ zh: s.zh, en: s.en }) + "</a></li>";
    }).join("");
  }

  /* ---------- 语言切换时的重渲染注册 ---------- */
  PF.rerender = function () {
    renderDeckCaptions();
    renderExp();
    renderAbout();
    renderProjects();
    renderWorksAxis();
    renderFooter();
    // coding 筛选标签
    var side = document.querySelector(".coding-side");
    if (side) {
      side.querySelectorAll(".chip").forEach(function (chip, i) {
        var f = PF.data.coding.filters[i];
        if (f) chip.textContent = f.k ? PF.t(f.k) : L({ zh: f.zh, en: f.en });
      });
    }
  };

  PF.initDataViews = function () {
    PF.initDeck();
    renderExp();
    renderAbout();
    renderFooter();
    PF.initCoding();
    renderWorksAxis();
  };
})();
