/* Builds the pages from content.js.
   You normally don't need to edit this file.
   - index.html   -> home page
   - project.html -> one project's own page (project.html?id=PROJECT_ID) */
(function () {
  "use strict";

  var S = window.SITE;
  if (!S) {
    document.getElementById("app").textContent = "content.js did not load.";
    return;
  }

  var MODE = document.body.getAttribute("data-page") || "home"; // "home" | "project"
  var HASH = window.PORTFOLIO_HASH_PAGES === true;               // single-file preview only
  var THEMES = ["navy", "slate", "steel", "sky", "charcoal"];
  function theme(c) { return "theme-" + (THEMES.indexOf(c) > -1 ? c : "navy"); }

  /* ---------- tiny DOM helper ---------- */
  function h(tag, props) {
    var el = document.createElement(tag);
    var p = props || {};
    Object.keys(p).forEach(function (k) {
      var v = p[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") el.className = v;
      else if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { append(el, x); }); return; }
    el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function setHash(v) { try { history.replaceState(null, "", v); } catch (e) {} }

  /* ---------- links between pages ---------- */
  function homeHref(frag) { return ((MODE === "project" && !HASH) ? "index.html" : "") + (frag || ""); }
  function projectHref(id) { return HASH ? "#page-" + encodeURIComponent(id) : "project.html?id=" + encodeURIComponent(id); }

  /* ---------- images ---------- */
  function norm(list) {
    return (list || []).map(function (i) { return typeof i === "string" ? { src: i } : i; });
  }

  /* A photo that shows a labelled placeholder if the file is missing */
  function pic(im, alt, opts) {
    opts = opts || {};
    im = im || {};
    var wrap = h("div", { class: "pic " + (opts.cls || "") });
    function placeholder() {
      wrap.appendChild(h("div", { class: "ph" },
        h("span", { class: "ph-title" }, "Add a photo here"),
        h("code", {}, im.src || "(no path set in content.js)")));
    }
    if (!im.src) { placeholder(); return wrap; }
    var img = h("img", {
      src: (window.PORTFOLIO_IMAGES && window.PORTFOLIO_IMAGES[im.src]) || im.src, // map is only used by the single-file preview
      alt: im.alt || im.caption || alt || "",
      decoding: "async",
      loading: opts.eager ? "eager" : "lazy"
    });
    if (im.position) img.style.objectPosition = im.position;
    img.addEventListener("error", function () { img.remove(); placeholder(); }, { once: true });
    wrap.appendChild(img);
    return wrap;
  }

  /* ---------- small pieces ---------- */
  function tagsEl(tags) {
    if (!tags || !tags.length) return null;
    return h("ul", { class: "tags" }, tags.map(function (t) { return h("li", { class: "tag" }, t); }));
  }
  function section(id, cls, inner) { return h("section", { class: "section " + (cls || ""), id: id }, h("div", { class: "wrap" }, inner)); }
  function head(title, intro) { return h("div", { class: "section-head" }, h("h2", {}, title), intro ? h("p", {}, intro) : null); }

  /* ---------- photo viewer (used in pop-ups and on project pages) ---------- */
  var currentViewer = null;

  function viewer(images, start, label) {
    images = norm(images);
    if (!images.length) images = [{ src: "" }];
    var i = start || 0;
    var stage = h("div", { class: "stage" });
    var cap = h("p", { class: "caption", "aria-live": "polite" });
    var thumbs = h("div", { class: "thumbs" }, images.map(function (im, idx) {
      return h("button", { class: "thumb", type: "button", "aria-label": "Show photo " + (idx + 1), onclick: function () { go(idx); } },
        pic(im, label));
    }));
    var prev = h("button", { class: "arrow prev", type: "button", "aria-label": "Previous photo", onclick: function () { step(-1); } }, "\u2039");
    var next = h("button", { class: "arrow next", type: "button", "aria-label": "Next photo", onclick: function () { step(1); } }, "\u203A");
    stage.appendChild(prev);
    stage.appendChild(next);
    var el = h("div", { class: "viewer" + (images.length < 2 ? " single" : "") }, stage, cap, thumbs);

    function go(n) {
      i = (n + images.length) % images.length;
      stage.querySelectorAll(".pic").forEach(function (p) { p.remove(); });
      stage.insertBefore(pic(images[i], label, { eager: true }), stage.firstChild);
      cap.textContent = images[i].caption || "";
      Array.prototype.forEach.call(thumbs.children, function (b, idx) {
        if (idx === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      });
    }
    function step(d) { go(i + d); }
    go(i);
    return { el: el, step: step };
  }

  function projectBody(p, asPage) {
    return h("div", { class: "pm-body" + (asPage ? " pp-body" : "") },
      asPage ? h("h1", {}, p.title) : h("h2", { id: "pm-title" }, p.title),
      h("p", { class: "meta" }, p.context ? h("span", { class: "pill" }, p.context) : null, p.date ? h("span", {}, p.date) : null),
      p.note ? h("p", { class: "note" }, p.note) : null,
      (p.sections || []).map(function (sec) {
        return h("div", { class: "pm-sec" },
          h("h3", {}, sec.title),
          (sec.paragraphs || []).map(function (t) { return h("p", {}, t); }),
          (sec.items && sec.items.length) ? h("ul", {}, sec.items.map(function (x) { return h("li", {}, x); })) : null);
      }),
      (p.details || []).map(function (t) { return h("p", {}, t); }),
      (p.lists || []).map(function (l) {
        return h("div", {}, h("h3", {}, l.title), h("ul", {}, (l.items || []).map(function (x) { return h("li", {}, x); })));
      }),
      tagsEl(p.tags),
      (p.links && p.links.length)
        ? h("div", { class: "pm-links" }, p.links.map(function (l) { return h("a", { class: "btn btn-ghost", href: l.href, target: "_blank", rel: "noopener" }, l.label); }))
        : null);
  }

  /* ---------- pop-up (featured projects, photo walls) ---------- */
  var dlg = $("#dialog");

  function closeButton() {
    return h("button", { class: "dlg-close", type: "button", "aria-label": "Close", onclick: function () { dlg.close(); } }, "\u00D7");
  }

  function openProject(id, idx) {
    if (!dlg) return;
    var p = (S.projects || []).filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var v = viewer(p.images, idx || 0, p.title);
    currentViewer = v;
    dlg.className = "dlg " + theme(p.color);
    dlg.setAttribute("aria-labelledby", "pm-title");
    dlg.replaceChildren(closeButton(), h("div", { class: "pm" }, h("div", { class: "pm-media" }, v.el), projectBody(p, false)));
    if (!dlg.open) dlg.showModal();
    setHash("#project-" + id);
    $(".dlg-close", dlg).focus();
  }

  function openLightbox(images, idx, label) {
    if (!dlg) return;
    var v = viewer(images, idx || 0, label);
    currentViewer = v;
    dlg.className = "dlg";
    dlg.setAttribute("aria-label", label || "Photo viewer");
    dlg.removeAttribute("aria-labelledby");
    dlg.replaceChildren(closeButton(), h("div", { class: "pm lb" }, h("div", { class: "pm-media" }, v.el)));
    if (!dlg.open) dlg.showModal();
  }

  if (dlg) {
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () {
      currentViewer = null;
      dlg.replaceChildren();
      if (location.hash.indexOf("#project-") === 0) setHash(location.pathname + location.search);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (!currentViewer) return;
    if (e.key === "ArrowRight") currentViewer.step(1);
    if (e.key === "ArrowLeft") currentViewer.step(-1);
  });
  function syncModal() {
    if (!dlg) return;
    var m = location.hash.match(/^#project-(.+)$/);
    if (m) openProject(decodeURIComponent(m[1]), 0);
    else if (dlg.open) dlg.close();
  }

  /* ---------- header ---------- */
  function renderHeader() {
    var links = [["Projects", "#projects"], ["Experience", "#experience"], ["About", "#about"], ["Skills", "#skills"]];
    (S.extraSections || []).forEach(function (x) { links.push([x.navLabel || x.title, "#" + x.id]); });
    links.push(["Contact", "#contact"]);

    var navLinks = h("div", { class: "nav-links", id: "nav-links" },
      links.map(function (l) { return h("a", { href: homeHref(l[1]) }, l[0]); }),
      S.resume ? h("a", { class: "btn", href: S.resume, target: "_blank", rel: "noopener" }, "Resume") : null);
    var btn = h("button", { class: "menu-btn", type: "button", "aria-expanded": "false", "aria-controls": "nav-links" }, "Menu");
    btn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { navLinks.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
    $("#top").appendChild(h("div", { class: "wrap nav" }, h("a", { class: "brand", href: homeHref("#top") }, S.name), btn, navLinks));
  }

  /* ---------- hero ---------- */
  function renderHero() {
    var hero = S.hero || {};
    var imgs = hero.images || [];
    function tile(cls, i) {
      var im = imgs[i] || {};
      return h("div", { class: cls + " " + theme(im.color) }, pic(im, "", { cls: "sticker", eager: true }));
    }
    return h("section", { class: "hero" }, h("div", { class: "wrap hero-grid" },
      h("div", {},
        hero.status ? h("p", { class: "status" }, hero.status) : null,
        h("h1", {}, hero.headline),
        h("p", { class: "lead" }, hero.title),
        h("div", { class: "hero-actions" },
          h("a", { class: "btn", href: "#projects" }, "See my projects"),
          S.resume ? h("a", { class: "btn btn-ghost", href: S.resume, target: "_blank", rel: "noopener" }, "View resume") : null)),
      h("div", { class: "collage" }, tile("tile-a", 0), tile("tile-b", 1), tile("tile-c", 2))));
  }

  /* ---------- about (with "Off the clock" tucked underneath the bio) ---------- */
  function renderAbout() {
    var a = S.about || {};
    var snaps = norm(a.offDutyPhotos);
    var off = snaps.length ? h("div", { class: "offduty" },
      h("h3", {}, a.offDutyTitle || "Off the clock"),
      a.offDutyText ? h("p", {}, a.offDutyText) : null,
      h("div", { class: "snaps" }, snaps.map(function (im, idx) {
        return h("figure", { class: "snap" },
          h("button", { type: "button", "aria-label": "Open photo " + (idx + 1), onclick: function () { openLightbox(snaps, idx, "Off the clock"); } }, pic(im, "Off the clock photo")),
          im.caption ? h("figcaption", {}, im.caption) : null);
      }))) : null;

    return section("about", "", h("div", { class: "about-grid" },
      h("div", { class: "portrait theme-steel" }, pic(a.portrait, "Portrait of " + S.name, { cls: "sticker portrait", eager: true })),
      h("div", { class: "about-text" },
        h("h2", {}, a.title || "About me"),
        (a.paragraphs || []).map(function (t) { return h("p", {}, t); }),
        off)));
  }

  /* ---------- skills (its own band, directly under About) ---------- */
  function renderSkills() {
    var a = S.about || {};
    if (!a.skills || !a.skills.length) return null;
    return section("skills", "band", [
      head(a.skillsTitle || "Skills"),
      h("div", { class: "skill-grid" }, a.skills.map(function (g) {
        return h("div", { class: "skill-group " + theme(g.color) },
          h("h4", {}, g.title),
          h("ul", { class: "chips" }, (g.items || []).map(function (x) { return h("li", { class: "chip" }, x); })));
      }))
    ]);
  }

  /* ---------- projects ---------- */
  function featureRow(p) {
    var imgs = norm(p.images);
    var href = projectHref(p.id);
    var media = h("div", { class: "feature-media" },
      h("a", { class: "fm-main", href: href, "aria-label": "Open " + p.title }, pic(imgs[0], p.title)),
      imgs.length > 1 ? h("div", { class: "fm-sub" }, imgs.slice(1, 3).map(function (im) {
        return h("a", { href: href, "aria-label": "Open " + p.title }, pic(im, p.title));
      })) : null);
    return h("article", { class: "feature " + theme(p.color) },
      media,
      h("div", {},
        h("p", { class: "meta" }, p.context ? h("span", { class: "pill" }, p.context) : null, p.date ? h("span", {}, p.date) : null),
        h("h3", {}, p.title),
        h("p", { class: "summary" }, p.summary),
        tagsEl((p.tags || []).slice(0, 5)),
        h("a", { class: "btn", href: href }, "View project")));
  }

  /* A small box: photo + blurb. Click opens that project's own page. */
  function miniCard(p) {
    var imgs = norm(p.images);
    return h("a", { class: "mini " + theme(p.color), href: projectHref(p.id) },
      pic(imgs[0], p.title),
      h("div", { class: "mini-body" },
        h("h4", {}, p.title),
        h("p", { class: "meta" }, [p.context, p.date].filter(Boolean).join(" \u2013 ")),
        h("p", { class: "blurb" }, p.summary),
        h("span", { class: "open" }, "Open project")));
  }

  /* Horizontally scrolling row of small boxes with arrow buttons */
  function rail(list, title, intro) {
    var track = h("div", { class: "rail", tabindex: "0", role: "region", "aria-label": title });
    list.forEach(function (p) { track.appendChild(miniCard(p)); });
    var prev = h("button", { class: "rail-btn", type: "button", "aria-label": "Scroll left", onclick: function () { by(-1); } }, "\u2039");
    var next = h("button", { class: "rail-btn", type: "button", "aria-label": "Scroll right", onclick: function () { by(1); } }, "\u203A");
    var btns = h("div", { class: "rail-btns" }, prev, next);
    function by(d) { track.scrollBy({ left: d * Math.max(290, track.clientWidth * 0.8), behavior: "smooth" }); }
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      btns.hidden = max <= 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
    }
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    setTimeout(update, 0);
    setTimeout(update, 400);
    return [
      h("div", { class: "rail-head" }, h("div", {}, h("h3", {}, title), intro ? h("p", {}, intro) : null), btns),
      track
    ];
  }

  function renderProjects() {
    var ps = S.projectsSection || {};
    var all = S.projects || [];
    var grid = h("div", { class: "proj-grid" }, all.map(function (p) { var c = miniCard(p); if (p.featured) c.classList.add("feat"); return c; }));
    return section("projects", "", [head(ps.title || "Projects", ps.intro), grid]);
  }

  /* ---------- experience ---------- */
  function renderExperience() {
    var e = S.experience;
    if (!e || !(e.items || []).length) return null;
    return section("experience", "band", [
      head(e.title || "Experience", e.intro),
      h("ol", { class: "timeline" }, e.items.map(function (x) {
        return h("li", { class: "tl-item " + theme(x.color) },
          h("div", { class: "tl-when" }, h("strong", {}, x.dates), x.place ? h("span", {}, x.place) : null),
          h("article", { class: "tl-card" },
            h("h3", {}, x.org),
            h("p", { class: "role" }, x.role),
            h("p", { class: "tl-story" }, x.text),
            (x.highlights && x.highlights.length) ? h("ul", { class: "wins" }, x.highlights.map(function (w) {
              return h("li", {}, h("strong", {}, w.big), h("span", {}, w.label));
            })) : null,
            (x.bullets && x.bullets.length) ? h("ul", { class: "tl-list" }, x.bullets.map(function (b) { return h("li", {}, b); })) : null,
            x.projectLink ? h("a", { class: "text-link", href: projectHref(x.projectLink.id) }, x.projectLink.label) : null));
      }))
    ]);
  }

  /* ---------- extra sections ---------- */
  function renderExtra(x) {
    var body;
    if (x.type === "gallery") {
      var ims = norm(x.images);
      body = h("div", { class: "gallery " + theme(x.color) }, ims.map(function (im, idx) {
        return h("button", { type: "button", "aria-label": "Open photo " + (idx + 1), onclick: function () { openLightbox(ims, idx, x.title); } },
          pic(im, x.title), im.caption ? h("small", {}, im.caption) : null);
      }));
    } else {
      body = h("div", { class: "card-grid " + theme(x.color) }, (x.items || []).map(function (it) {
        return h("article", { class: "xcard" },
          it.image ? pic(typeof it.image === "string" ? { src: it.image } : it.image, it.title) : null,
          h("h3", {}, it.title),
          it.subtitle ? h("p", { class: "sub" }, it.subtitle) : null,
          it.text ? h("p", {}, it.text) : null,
          it.link ? h("a", { class: "text-link", href: it.link.href, target: "_blank", rel: "noopener" }, it.link.label) : null);
      }));
    }
    return section(x.id, "", [head(x.title, x.intro), body]);
  }

  /* ---------- contact + footer ---------- */
  function renderContact() {
    var c = S.contact || {};
    var small = [];
    if (S.phone) small.push(h("a", { href: "tel:" + S.phone.replace(/[^+\d]/g, "") }, S.phone));
    if (S.github) small.push(h("a", { href: S.github, target: "_blank", rel: "noopener" }, "GitHub"));
    return h("section", { class: "contact", id: "contact" }, h("div", { class: "wrap" }, h("div", { class: "contact-band" },
      h("h2", {}, c.title || "Get in touch"),
      c.text ? h("p", {}, c.text) : null,
      h("div", { class: "contact-actions" },
        S.email ? h("a", { class: "btn btn-pale", href: "mailto:" + S.email }, "Email me") : null,
        S.linkedin ? h("a", { class: "btn btn-outline-light", href: S.linkedin, target: "_blank", rel: "noopener" }, "LinkedIn") : null,
        S.resume ? h("a", { class: "btn btn-outline-light", href: S.resume, target: "_blank", rel: "noopener" }, "Resume (PDF)") : null),
      S.email ? h("p", { class: "contact-small" }, h("a", { href: "mailto:" + S.email }, S.email), small) : null)));
  }

  function renderFooter() {
    $("#footer").appendChild(h("div", { class: "wrap" },
      h("span", {}, "\u00A9 " + new Date().getFullYear() + " " + S.name),
      h("a", { href: homeHref("#top") }, "Back to top")));
  }

  /* ---------- views ---------- */
  var app = $("#app");
  var view = null;

  function renderHome() {
    document.title = (S.meta && S.meta.title) || S.name;
    var parts = [renderHero(), renderProjects(), renderExperience(), renderAbout(), renderSkills()]
      .concat((S.extraSections || []).map(renderExtra))
      .concat([renderContact()]);
    app.replaceChildren();
    parts.forEach(function (n) { if (n) app.appendChild(n); });
    view = "home";
  }

  function renderProjectPage(id) {
    var all = S.projects || [];
    var p = all.filter(function (x) { return x.id === id; })[0];
    app.replaceChildren();
    if (!p) {
      document.title = "Project not found | " + S.name;
      app.appendChild(h("section", { class: "page-project" }, h("div", { class: "wrap" },
        h("a", { class: "back", href: homeHref("#projects") }, "\u2039 All projects"),
        h("h1", {}, "Project not found"),
        h("p", {}, "Check the link, or head back to the projects list."))));
      view = "project";
      return;
    }
    document.title = p.title + " | " + S.name;
    var v = viewer(p.images, 0, p.title);
    currentViewer = v;
    var others = all.filter(function (x) { return x.id !== p.id; });
    app.appendChild(h("section", { class: "page-project " + theme(p.color) }, h("div", { class: "wrap" },
      h("a", { class: "back", href: homeHref("#projects") }, "\u2039 All projects"),
      h("div", { class: "pp" },
        h("div", { class: "pp-media" }, v.el),
        projectBody(p, true)),
      others.length ? rail(others, "More projects", "Keep exploring.") : null)));
    view = "project";
  }

  function scrollToHash() {
    var id = decodeURIComponent((location.hash || "").slice(1));
    if (!id || id.indexOf("project-") === 0 || id.indexOf("page-") === 0) { return; }
    var el = document.getElementById(id);
    if (el) el.scrollIntoView();
  }

  function route() {
    if (MODE === "project" && !HASH) {
      if (view !== "project") renderProjectPage(new URLSearchParams(location.search).get("id"));
      return;
    }
    var pm = HASH && location.hash.match(/^#page-(.+)$/);
    if (pm) { renderProjectPage(decodeURIComponent(pm[1])); window.scrollTo(0, 0); return; }
    if (view !== "home") { currentViewer = null; renderHome(); scrollToHash(); }
    syncModal();
  }

  /* ---------- go ---------- */
  if (S.meta && S.meta.description) {
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", S.meta.description);
  }
  renderHeader();
  renderFooter();
  route();
  if (view === "home") scrollToHash();
  window.addEventListener("hashchange", route);
})();
