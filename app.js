/* data.js 의 내용으로 페이지를 그립니다. 보통 이 파일은 고칠 필요가 없습니다. */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const p = SITE.profile || {};
  document.title = p.ogTitle || document.title;
  $("heroName").textContent = p.name || "";
  $("heroTitle").textContent = p.title || "";
  $("heroIntro").textContent = p.intro || "";
  if (p.photo) { $("photo").src = p.photo; $("photo").alt = (p.name || "") + " 프로필 사진"; }
  const setMeta = (sel, val) => { const m = document.querySelector(sel); if (m && val) m.setAttribute("content", val); };
  setMeta('meta[property="og:title"]', p.ogTitle);
  setMeta('meta[property="og:description"]', p.ogDescription);
  setMeta('meta[property="og:image"]', p.ogImage);

  // 소속·자격
  $("affilList").innerHTML = (SITE.affiliations || []).map((a) => "<li>" + esc(a) + "</li>").join("");

  // 강의 전문 분야
  const f = SITE.fields || {};
  $("audienceChips").innerHTML = (f.audiences || []).map((a) => '<span class="chip">' + esc(a) + "</span>").join("");
  $("topicChips").innerHTML = (f.topics || [])
    .map((t, i) => '<span class="chip' + (i === 0 ? " feature" : "") + '">' + esc(t) + "</span>")
    .join("");

  // 출강 이력 (연도 최신순)
  const years = (SITE.history || []).slice().sort((a, b) => String(b.year).localeCompare(String(a.year)));
  const total = years.reduce((n, y) => n + (y.items || []).length, 0);
  $("historyTotal").textContent = "외 다수";

  // 월별로 묶어서 보여 주기 (period 앞의 "연도.월"로 자동 분류 — data.js 형식은 그대로)
  const monthOf = (p) => { const m = String(p || "").match(/\.(\d{1,2})/); return m ? parseInt(m[1], 10) : 0; };
  const renderItem = (it) => {
    const range = String(it.period || "").includes("~") ? '<span class="m-range">' + esc(it.period) + "</span>" : "";
    let place = '<span class="m-place">' + esc(it.place) + "</span>";
    if (it.schools && it.schools.length) {
      place =
        '<details class="schools"><summary><span class="lbl-open">' + esc(it.place) + ' 목록 보기 ▾</span><span class="lbl-close">' + esc(it.place) + ' 목록 접기 ▴</span></summary>' +
        '<ul class="school-list">' + it.schools.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ul></details>";
    }
    return '<li class="m-item"><span class="m-title">' + esc(it.title) + "</span>" + place + range + "</li>";
  };
  // 연도 탭: 한 번에 한 해만 보여 주고, 연도가 늘어나면 탭 줄이 옆으로 넘어갑니다.
  const yearBody = (y) => {
    const groups = {};
    (y.items || []).forEach((it) => { const k = monthOf(it.period); (groups[k] = groups[k] || []).push(it); });
    const months = Object.keys(groups).map(Number).sort((a, b) => b - a);
    const html = months.map((m) =>
      '<div class="month"><div class="month-label">' + (m ? m + "월" : "") + '</div><ul class="month-list">' +
      groups[m].map(renderItem).join("") + "</ul></div>");
    if (html.length <= 4) return html.join("");
    return html.slice(0, 4).join("") +
      '<details class="more-months"><summary><span class="lbl-open">이전 달 더 보기 ▾</span><span class="lbl-close">접기 ▴</span></summary>' +
      html.slice(4).join("") + "</details>";
  };
  $("historyList").innerHTML =
    '<div class="year-tabs" role="tablist">' +
    years.map((y, i) => '<button type="button" role="tab" class="year-tab' + (i === 0 ? " on" : "") + '" data-i="' + i + '">' + esc(y.year) + '<small>' + (y.items || []).length + "</small></button>").join("") +
    '</div><div class="year-panel card"><div class="months" id="yearPanel">' + (years[0] ? yearBody(years[0]) : "") + "</div></div>";
  document.querySelectorAll(".year-tab").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".year-tab").forEach((x) => x.classList.toggle("on", x === b));
      $("yearPanel").innerHTML = yearBody(years[+b.dataset.i]);
    }));

  // 강의 의뢰 버튼
  const c = SITE.contact || {};
  const icons = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    sms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    kakao: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.6c-.1.3.3.6.6.4l4.3-2.8c.5.1.9.1 1.4.1 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/></svg>',
    blog: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm2.5 4v2.2h2.2c.6 0 .9.3.9.7s-.3.7-.9.7H6.5v2.3h2.4c.7 0 1.1.3 1.1.8s-.4.8-1.1.8H6.5V17h3c1.9 0 3.2-1 3.2-2.5 0-1-.5-1.8-1.4-2.2.6-.4 1-1 1-1.8C12.3 9 11.1 8 9.4 8H6.5zm8.3 0 2 6.2L18.8 8h2.1l-2.9 8.4c-.3.8-.9 1.2-1.8 1.2h-.9v-1.7h.5c.4 0 .6-.1.7-.5l.1-.3L14.6 8h2.2z"/></svg>',
  };
  const digits = (v) => String(v || "").replace(/[^0-9+]/g, "");
  const hrefFor = {
    phone: (x) => "tel:" + digits(x.value),
    sms: (x) => "sms:" + digits(x.value),
    email: (x) => "mailto:" + x.value,
    kakao: (x) => x.url || "#contact",
    blog: (x) => x.url,
  };
  const order = ["phone", "sms", "email", "kakao", "blog"];
  // example: true 인 연락처(예시 번호)는 공개하지 않고 숨깁니다.
  // 실제 연락처를 넣을 때는 data.js 에서 값을 바꾸고 example: false 로 바꾸면 다시 보입니다.
  const visible = order.filter((k) => c[k] && !c[k].example);
  const hasRealContact = visible.some((k) => k !== "blog");
  // 전화·이메일은 한눈에 보이는 텍스트로, 블로그만 버튼으로
  const textKeys = visible.filter((k) => k === "phone" || k === "email");
  const textHtml = textKeys.length
    ? '<ul class="contact-text">' + textKeys.map((k) => {
        const x = c[k];
        return '<li><span class="ct-lbl">' + esc(x.label) + '</span><a class="ct-val" href="' + esc(hrefFor[k](x)) + '">' + esc(x.value) + "</a></li>";
      }).join("") + "</ul>"
    : "";
  const btnHtml = visible.filter((k) => k === "blog" || k === "kakao")
    .map((k) => {
      const x = c[k];
      return (
        '<a class="contact-btn ' + k + '" href="' + esc(hrefFor[k](x)) + '" target="_blank" rel="noopener">' +
        '<span class="ico" aria-hidden="true">' + icons[k] + "</span>" +
        '<span class="lbl">' + esc(x.label) + "</span>" +
        '<span class="val">' + esc(x.value) + "</span></a>"
      );
    })
    .join("");
  $("contactGrid").innerHTML = textHtml + btnHtml;
  $("contactNote").textContent = "";
  const lead = document.querySelector("#contact .contact-lead");
  if (lead && !hasRealContact) lead.textContent = "강의·상담 문의 연락처는 곧 안내됩니다.";


  // 활동 사진
  const gallery = SITE.gallery || [];
  const grid = $("galleryGrid");
  if (grid) {
    grid.innerHTML = gallery.map((g, i) =>
      '<button class="gallery-item" type="button" data-i="' + i + '" aria-label="' + esc(g.caption || "활동 사진") + '">' +
      '<img src="' + esc(g.thumb || g.src) + '" alt="' + esc(g.caption || "활동 사진") + '" loading="lazy" />' +
      "</button>"
    ).join("");
    // 처음엔 8장만 보여 주고, 나머지는 '더보기'로 펼치기
    const LIMIT = 8;
    if (gallery.length > LIMIT) {
      grid.classList.add("collapsed");
      const more = document.createElement("button");
      more.type = "button";
      more.className = "gallery-more";
      more.textContent = "사진 더보기 (" + (gallery.length - LIMIT) + "장) ▾";
      more.addEventListener("click", () => {
        const open = grid.classList.toggle("collapsed") === false;
        more.textContent = open ? "접기 ▴" : "사진 더보기 (" + (gallery.length - LIMIT) + "장) ▾";
        if (!open) document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
      });
      grid.after(more);
    }
  }

  const lb = $("lightbox");
  let lbIndex = 0;
  let touchX = null;
  function showLb(i) {
    if (!gallery.length) return;
    lbIndex = (i + gallery.length) % gallery.length;
    const g = gallery[lbIndex];
    $("lbImg").src = g.src;
    $("lbImg").alt = g.caption || "활동 사진";
    $("lbCap").textContent = g.caption || "";
    lb.hidden = false;
    document.body.classList.add("lb-open");
  }
  function closeLb() {
    lb.hidden = true;
    document.body.classList.remove("lb-open");
  }
  if (grid) {
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".gallery-item");
      if (btn) showLb(Number(btn.dataset.i));
    });
  }
  if (lb) {
    $("lbClose").addEventListener("click", closeLb);
    $("lbPrev").addEventListener("click", (e) => { e.stopPropagation(); showLb(lbIndex - 1); });
    $("lbNext").addEventListener("click", (e) => { e.stopPropagation(); showLb(lbIndex + 1); });
    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.classList.contains("lb-figure")) closeLb();
    });
    lb.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (touchX == null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 40) return;
      showLb(lbIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showLb(lbIndex - 1);
      if (e.key === "ArrowRight") showLb(lbIndex + 1);
    });
  }

  $("footer").textContent = "© " + (SITE.footer || "");
})();
