(function () {
  const P = window.PAPER;
  const app = document.getElementById("app");

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const fmtDate = (iso, opts) =>
    new Date(iso).toLocaleDateString("en-US", opts || { year: "numeric", month: "long", day: "numeric" });

  const sectionLabel = (slug) => (P.sections.find((s) => s.slug === slug) || {}).label || slug;

  function masthead(active) {
    const today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    return `
      <header class="masthead">
        <div class="wrap">
          <div class="mast-top"><span>${today}</span><span class="edition">The science of sport</span></div>
          <a class="brand" href="#">${esc(P.name)}</a>
          ${P.tagline ? `<p class="tagline">${esc(P.tagline)}</p>` : ""}
          ${P.motto ? `<p class="motto">${esc(P.motto)}</p>` : ""}
        </div>
        <nav class="nav" aria-label="Sections"><div class="wrap"><ul>
          ${P.sections
            .map((s) => `<li><a href="#section-${s.slug}" class="${s.slug === active ? "active" : ""}">${esc(s.label)}</a></li>`)
            .join("")}
        </ul></div></nav>
      </header>`;
  }

  const card = (a) => `
    <article class="card">
      <a href="#article-${a.slug}">
        ${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.imageAlt || "")}" loading="lazy" style="aspect-ratio:16/9;object-fit:cover;width:100%;margin-bottom:10px" />` : ""}
        <div class="kicker">${esc(a.kicker || sectionLabel(a.section))}</div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.dek || "")}</p>
      </a>
    </article>`;

  function home() {
    const sorted = [...P.articles].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    const lead = sorted.find((a) => a.lead) || sorted[0];
    const rest = sorted.filter((a) => a !== lead);
    const leadHtml = lead
      ? `<section class="lead-story">
          <a href="#article-${lead.slug}"><img src="${esc(lead.image)}" alt="${esc(lead.imageAlt || "")}" /></a>
          <div>
            <div class="kicker">${esc(sectionLabel(lead.section))} · ${esc(lead.kicker || "")}</div>
            <h2><a href="#article-${lead.slug}">${esc(lead.title)}</a></h2>
            <p class="dek">${esc(lead.dek)}</p>
            <div class="meta">By ${esc(lead.byline)} · ${fmtDate(lead.publishedAt)}</div>
          </div>
        </section>`
      : "";
    const more = rest.length
      ? `<section class="section-strip"><h2 class="strip-title">More Stories</h2><div class="grid">${rest.map(card).join("")}</div></section>`
      : "";
    return `${masthead()}<main class="wrap front">${leadHtml}${more}</main>`;
  }

  function section(slug) {
    const list = P.articles
      .filter((a) => a.section === slug)
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    return `${masthead(slug)}
      <main class="wrap">
        <div class="section-head"><h1>${esc(sectionLabel(slug))}</h1></div>
        ${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty">No stories in ${esc(sectionLabel(slug))} yet.</div>`}
        <a class="back" href="#">← Back to front page</a>
      </main>`;
  }

  function block(b) {
    switch (b.type) {
      case "p": return `<p>${esc(b.text)}</p>`;
      case "h2": return `<h2>${esc(b.text)}</h2>`;
      case "h3": return `<h3>${esc(b.text)}</h3>`;
      case "math": {
        try { return `<div class="math-block">${katex.renderToString(b.text, { displayMode: true, throwOnError: false })}</div>`; }
        catch (e) { return `<pre>${esc(b.text)}</pre>`; }
      }
      case "pre": return `<pre>${esc(b.text)}</pre>`;
      case "figure":
        return `<figure class="fig"><img src="${esc(b.src)}" alt="${esc(b.alt || "")}" loading="lazy" width="800" height="450" />${
          b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`;
      case "analysis":
        return `<aside class="analysis"><p class="analysis-label">${esc(b.label)}</p>${b.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("")}</aside>`;
      case "table":
        return `<div class="table-wrap"><table><thead><tr>${b.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "terms":
        return `<dl class="terms">${b.items.map((t) => `<dt id="${esc(t.id)}">${esc(t.term)}</dt><dd>${esc(t.definition)}</dd>`).join("")}</dl>`;
      case "refs":
        return `<ol class="refs">${b.items.map((r) => `<li>${r.url
          ? `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>`
          : esc(r.title)}</li>`).join("")}</ol>`;
      case "list": {
        const tag = b.ordered ? "ol" : "ul";
        return `<${tag} class="prose-list">${b.items.map((it) => `<li>${
          it.lead ? `<strong>${esc(it.lead)}</strong> ` : ""}${esc(it.text)}</li>`).join("")}</${tag}>`;
      }
      case "gallery":
        return `<section class="gallery" aria-label="${esc(b.label || "Gallery")}">
          <div class="gallery-head">
            <span class="gallery-label">${esc(b.label || "")}</span>
            <span class="gallery-count" aria-live="polite">1 / ${b.images.length}</span>
            <button type="button" class="gallery-btn" data-dir="-1" aria-label="Previous card">←</button>
            <button type="button" class="gallery-btn" data-dir="1" aria-label="Next card">→</button>
          </div>
          <div class="gallery-track" tabindex="0">${b.images.map((im, i) =>
            `<figure class="gallery-slide"><img src="${esc(im.src)}" alt="${esc(im.alt || "")}" width="1080" height="1350" loading="${i < 2 ? "eager" : "lazy"}" /></figure>`).join("")}</div>
        </section>`;
      case "keywords":
        return `<div class="keywords"><span>Keywords</span> ${b.items.map(esc).join(" · ")}</div>`;
      default: return "";
    }
  }

  function article(slug) {
    const a = P.articles.find((x) => x.slug === slug);
    if (!a) return notFound();
    document.title = `${a.title} — ${P.name}`;
    return `${masthead(a.section)}
      <main class="wrap article">
        <header class="article-head">
          <div class="kicker"><a href="#section-${a.section}" style="text-decoration:none">${esc(sectionLabel(a.section))}</a>${a.kicker ? " · " + esc(a.kicker) : ""}</div>
          <h1>${esc(a.title)}</h1>
          <p class="dek">${esc(a.dek)}</p>
          <div class="byline">By <strong>${esc(a.byline)}</strong> · <time datetime="${a.publishedAt}">${fmtDate(a.publishedAt)}</time></div>
        </header>
        ${a.image ? `<figure class="hero"><img src="${esc(a.image)}" alt="${esc(a.imageAlt || "")}" />${a.imageCaption ? `<figcaption>${esc(a.imageCaption)}</figcaption>` : ""}</figure>` : ""}
        <div class="prose">
          ${a.body.map(block).join("")}
          <a class="back" href="#">← Back to front page</a>
        </div>
      </main>`;
  }

  function notFound() {
    return `${masthead()}<main class="wrap"><div class="section-head"><h1>Page not found</h1></div><a class="back" href="#">← Back to front page</a></main>`;
  }

  function render() {
    const h = decodeURIComponent(location.hash.replace(/^#/, ""));
    document.title = P.name;
    let html;
    if (!h) html = home();
    else if (h.startsWith("section-")) html = section(h.slice(8));
    else if (h.startsWith("article-")) html = article(h.slice(8));
    else html = notFound();
    app.innerHTML = html;
    if (window.renderMathInElement) {
      renderMathInElement(app, {
        delimiters: [{ left: "$", right: "$", display: false }],
        ignoredClasses: ["math-block"],
        throwOnError: false,
      });
    }
    app.querySelectorAll(".gallery").forEach(wireGallery);
    window.scrollTo(0, 0);
  }

  function wireGallery(g) {
    const track = g.querySelector(".gallery-track");
    const slides = [...track.children];
    const count = g.querySelector(".gallery-count");
    const current = () => {
      const left = track.scrollLeft;
      let best = 0;
      slides.forEach((s, i) => {
        if (Math.abs(s.offsetLeft - track.offsetLeft - left) < Math.abs(slides[best].offsetLeft - track.offsetLeft - left)) best = i;
      });
      return best;
    };
    const go = (dir) => {
      const i = Math.max(0, Math.min(slides.length - 1, current() + dir));
      count.textContent = `${i + 1} / ${slides.length}`;
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: "smooth" });
    };
    g.querySelectorAll(".gallery-btn").forEach((b) => b.addEventListener("click", () => go(Number(b.dataset.dir))));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
    let t;
    track.addEventListener("scroll", () => {
      clearTimeout(t);
      t = setTimeout(() => { count.textContent = `${current() + 1} / ${slides.length}`; }, 60);
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  window.addEventListener("hashchange", render);
  render();
})();
