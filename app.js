const categories = ["All", "Top Stories", "World", "Business", "Tech", "Sports", "Local"];
const $ = selector => document.querySelector(selector);
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const readStore = key => { try { return localStorage.getItem(key); } catch { return null; } };
const writeStore = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Storage may be unavailable. */ } };
const started = Date.now();
const timeOf = article => article.date ? new Date(article.date) : new Date(started - article.minutesAgo * 60000);
const timeLabel = article => timeOf(article).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const photo = article => article.imageUrl || `https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=1400&q=85`;
const state = { category: "All", query: "", ticker: 0 };
let lastFocus;
let tickerTimer;

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("#theme").textContent = theme === "dark" ? "☀ Light" : "☾ Dark";
  $("#theme").setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  writeStore("ledger-theme", theme);
}
setTheme(readStore("ledger-theme") === "dark" ? "dark" : "light");
$("#theme").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
$("#today").dateTime = new Date().toISOString();
$("#today").textContent = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });

function setCategory(category, scroll = false) {
  state.category = category;
  document.querySelectorAll("[data-category]").forEach(button => {
    const active = button.dataset.category === category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  closeMenu();
  renderFeed();
  if (scroll && category !== "All") $("#feed-title").scrollIntoView({ behavior: "smooth" });
}
categories.forEach(category => {
  [$("#categories"), $("#footer-categories")].forEach((parent, index) => {
    const button = el("button", index ? "footer-link" : "nav-tab", category);
    button.type = "button";
    button.dataset.category = category;
    button.addEventListener("click", () => setCategory(category, true));
    parent.append(button);
  });
});
function closeMenu() {
  $("#navigation").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
}
$("#menu").addEventListener("click", () => {
  const open = $("#navigation").classList.toggle("open");
  $("#menu").setAttribute("aria-expanded", String(open));
});
$("#search").addEventListener("input", event => {
  state.query = event.target.value.trim().toLowerCase();
  renderFeed();
});
$("#subscribe").addEventListener("click", () => {
  closeMenu();
  $("#footer").scrollIntoView({ behavior: "smooth" });
  $("#email").focus({ preventScroll: true });
});
$("#newsletter").addEventListener("submit", event => {
  event.preventDefault();
  writeStore("ledger-newsletter", $("#email").value);
  $("#confirmation").textContent = "✓ You’re signed up on this device.";
  event.currentTarget.reset();
});

function openReader(article, updateHash = true) {
  const dialog = $("#reader");
  if (!dialog.open) lastFocus = document.activeElement;
  const content = $("#reader-content");
  content.replaceChildren();
  const tag = el("span", "tag", article.category);
  const title = el("h1", "", article.title);
  title.id = "reader-title";
  const meta = el("p", "mono reader-meta", `${article.source} · ${timeLabel(article)} · ${article.readTime} min read`);
  const image = el("div", "reader-image");
  image.style.backgroundImage = `url("${photo(article)}")`;
  const brief = el("aside", "brief");
  brief.append(el("h2", "", "AI Smart Brief"));
  const list = el("ul");
  article.bullets.forEach(bullet => list.append(el("li", "", bullet)));
  brief.append(list);
  const body = el("div", "reader-body");
  article.body.forEach(paragraph => body.append(el("p", "", paragraph)));
  const sources = el("aside", "sources");
  const link = el("a", "", `${article.source} ↗`);
  link.href = article.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  sources.append(el("h2", "", "Original Sources Cited"), link);
  const share = el("button", "primary share", "Share / Copy Link");
  share.type = "button";
  share.addEventListener("click", async () => {
    const url = new URL(location.href);
    url.hash = `article=${article.id}`;
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(url.href);
      share.textContent = "Link copied ✓";
    } catch {
      window.prompt("Copy this article link:", url.href);
    }
  });
  content.append(tag, title, meta, image, brief, body, sources, share);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $("#progress-bar").style.width = "0%";
  document.body.classList.add("reading");
  if (updateHash) history.replaceState(null, "", `#article=${article.id}`);
}
function closeReader() { $("#reader").close(); }
$("#close-reader").addEventListener("click", closeReader);
$("#reader").addEventListener("click", event => { if (event.target === $("#reader")) closeReader(); });
$("#reader").addEventListener("close", () => {
  document.body.classList.remove("reading");
  if (location.hash.startsWith("#article=")) history.replaceState(null, "", location.pathname + location.search);
  if (lastFocus instanceof HTMLElement) lastFocus.focus();
});
$("#reader").addEventListener("scroll", event => {
  const box = event.currentTarget;
  const range = box.scrollHeight - box.clientHeight;
  $("#progress-bar").style.width = `${range > 0 ? box.scrollTop / range * 100 : 0}%`;
});
function storyButton(article, className, text) {
  const button = el("button", className, text);
  button.type = "button";
  button.addEventListener("click", () => openReader(article));
  return button;
}
function renderHero() {
  const lead = articles[0];
  const feature = el("article", "feature");
  const image = storyButton(lead, "feature-image", "");
  image.style.backgroundImage = `url("${photo(lead)}")`;
  image.setAttribute("aria-label", `Read ${lead.title}`);
  const imageLabel = el("span", "image-label", "FEATURED STORY");
  image.append(imageLabel);
  const text = el("div", "feature-text");
  text.append(el("span", "tag", lead.category), storyButton(lead, "feature-title", lead.title),
    el("p", "feature-summary", lead.summary), el("p", "mono feature-meta", `Source: ${lead.source}  ·  ${timeLabel(lead)}  ·  ${lead.readTime} min read`));
  feature.append(image, text);
  const wire = el("aside", "wire");
  const heading = el("div", "wire-heading");
  heading.append(el("h2", "", "Latest Wire"), el("span", "live", "Auto-Updated Feed"));
  wire.append(heading);
  articles.slice(1, 6).forEach(article => {
    const item = el("div", "wire-item");
    item.append(el("span", "mono", timeLabel(article)), storyButton(article, "wire-title", article.title));
    wire.append(item);
  });
  $("#hero").replaceChildren(feature, wire);
}
function renderTrending() {
  const parent = $("#trending");
  if (parent.querySelector(".trend-card")) return;
  articles.filter(article => article.trending).slice(0, 4).forEach((article, index) => {
    const card = storyButton(article, "trend-card", "");
    card.append(el("span", "trend-number", String(index + 1).padStart(2, "0")),
      el("span", "trend-title", article.title), el("span", "mono trend-category", article.category));
    parent.append(card);
  });
}
function renderFeed() {
  const matches = articles.filter(article =>
    (state.category === "All" || article.category === state.category) &&
    (!state.query || [article.title, article.summary, article.category, article.source].join(" ").toLowerCase().includes(state.query)));
  $("#result-count").textContent = `${matches.length} STORIES`;
  const feed = $("#feed");
  if (feed.dataset.prerendered === "true") {
    const ids = new Set(matches.map(article => article.id));
    feed.querySelectorAll("[data-story-id]").forEach(card => {
      card.style.display = ids.has(card.dataset.storyId) ? "" : "none";
    });
    let empty = feed.querySelector(".empty");
    if (!matches.length && !empty) {
      empty = el("p", "empty", "No stories found. Try another search or category.");
      feed.append(empty);
    } else if (matches.length && empty) {
      empty.remove();
    }
    return;
  }
  feed.replaceChildren();
  if (!matches.length) {
    feed.append(el("p", "empty", "No stories found. Try another search or category."));
    return;
  }
  matches.forEach(article => {
    const card = $("#card-template").content.firstElementChild.cloneNode(true);
    const image = card.querySelector(".card-image");
    image.style.backgroundImage = `url("${photo(article)}")`;
    card.querySelector(".tag").textContent = article.category;
    card.querySelector("h3").textContent = article.title;
    card.querySelector(".card-open").addEventListener("click", () => openReader(article));
    const toggle = card.querySelector(".takeaways");
    const bullets = card.querySelector(".bullets");
    article.bullets.forEach(bullet => bullets.append(el("li", "", bullet)));
    toggle.addEventListener("click", () => {
      bullets.hidden = !bullets.hidden;
      toggle.setAttribute("aria-expanded", String(!bullets.hidden));
      toggle.querySelector("span").textContent = bullets.hidden ? "＋" : "−";
    });
    const source = el("a", "", `${article.source} ↗`);
    source.href = article.url;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    card.querySelector(".card-meta").append(el("span", "", `${article.readTime} min read`), source);
    feed.append(card);
  });
}
function updateTicker() {
  const article = articles[state.ticker % articles.length];
  const button = $("#ticker-story");
  button.textContent = article.title;
  button.onclick = () => openReader(article);
  state.ticker++;
}
updateTicker();
tickerTimer = setInterval(updateTicker, 6500);
$(".ticker").addEventListener("mouseenter", () => clearInterval(tickerTimer));
$(".ticker").addEventListener("mouseleave", () => { tickerTimer = setInterval(updateTicker, 6500); });
renderHero();
renderTrending();
setCategory("All");
function openFromHash() {
  const id = new URLSearchParams(location.hash.slice(1)).get("article");
  const article = articles.find(item => item.id === id);
  if (article) openReader(article, false);
}
window.addEventListener("hashchange", openFromHash);
openFromHash();
