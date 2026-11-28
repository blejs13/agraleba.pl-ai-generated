const i18n = window.SITE_I18N || { defaultLanguage: "pl", languages: { pl: {} } };
const defaultLanguage = i18n.defaultLanguage;
const language = pickLanguage();
const languageSettings = i18n.languages[language];
const ui = { ...i18n.languages[defaultLanguage].ui, ...languageSettings.ui };
const config = mergeContent(window.SITE_CONFIG, languageSettings.content, "content");

function pickLanguage() {
  const available = Object.keys(i18n.languages);
  const requested = new URLSearchParams(window.location.search).get("lang");
  let stored = null;
  try {
    if (available.includes(requested)) localStorage.setItem("language", requested);
    stored = localStorage.getItem("language");
  } catch {}
  if (available.includes(requested)) return requested;
  return available.includes(stored) ? stored : defaultLanguage;
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function mergeContent(base, override, path) {
  if (override === undefined) return base;
  if (Array.isArray(base) && Array.isArray(override) && base.every(isPlainObject)) {
    if (override.length !== base.length) {
      console.warn(`[i18n] ${language}.${path}: ${override.length} entries, expected ${base.length}.`);
    }
    return base.map((item, index) => mergeContent(item, override[index], `${path}[${index}]`));
  }
  if (isPlainObject(base) && isPlainObject(override)) {
    const merged = { ...base };
    Object.keys(override).forEach((key) => {
      merged[key] = mergeContent(base[key], override[key], `${path}.${key}`);
    });
    return merged;
  }
  return override;
}

function t(key, values = {}) {
  const text = ui[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    if (ui[element.dataset.i18n] !== undefined) element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attribute, key] = pair.split("=");
      if (ui[key] !== undefined) element.setAttribute(attribute, t(key));
    });
  });

  const pageUrl = new URL(document.querySelector('link[rel="canonical"]').href);
  pageUrl.search = language === defaultLanguage ? "" : `?lang=${language}`;
  const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute("content", value);
  document.title = t("meta.title");
  document.querySelector('link[rel="canonical"]').href = pageUrl.href;
  setMeta('meta[name="description"]', t("meta.description"));
  ["og", "twitter"].forEach((prefix) => {
    const attribute = prefix === "og" ? "property" : "name";
    setMeta(`meta[${attribute}="${prefix}:title"]`, t("meta.title"));
    setMeta(`meta[${attribute}="${prefix}:description"]`, t("meta.description"));
    setMeta(`meta[${attribute}="${prefix}:image:alt"]`, t("meta.imageAlt"));
  });
  setMeta('meta[property="og:url"]', pageUrl.href);
  if (languageSettings.ogLocale) setMeta('meta[property="og:locale"]', languageSettings.ogLocale);

  const visibleUrl = new URL(window.location.href);
  visibleUrl.searchParams.delete("lang");
  if (language !== defaultLanguage) visibleUrl.searchParams.set("lang", language);
  if (visibleUrl.href !== window.location.href) history.replaceState(null, "", visibleUrl);

  document.querySelectorAll("[data-language]").forEach((link) => {
    if (link.dataset.language === language) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
    link.addEventListener("click", () => {
      link.href = `?lang=${link.dataset.language}${window.location.hash}`;
    });
  });
}

function getValue(path) {
  return path.split(".").reduce((value, key) => value?.[key], config);
}

function bindContent() {
  document.querySelectorAll("[data-bind]").forEach((element) => {
    const value = getValue(element.dataset.bind);
    if (value !== undefined) {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-link]").forEach((element) => {
    const value = getValue(element.dataset.link);
    if (value) {
      element.href = value;
    } else {
      element.hidden = true;
    }
  });

  document.querySelectorAll("[data-image]").forEach((element) => {
    const value = getValue(element.dataset.image);
    if (value) element.src = value;
  });

  const phoneHref = `tel:${config.booking.phone.replace(/[^+\d]/g, "")}`;
  document.querySelectorAll("[data-phone-link]").forEach((element) => {
    element.href = phoneHref;
  });
}

function toggleSections() {
  document.querySelectorAll("[data-section]").forEach((section) => {
    const isEnabled = getValue(`${section.dataset.section}.enabled`) === true;
    section.hidden = !isEnabled;
  });

  syncSectionLinks();
}

function syncSectionLinks() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const target = document.getElementById(link.getAttribute("href").slice(1));
    link.hidden = !target || Boolean(target.closest("[hidden]"));
  });
}

function renderGarden() {
  const images = config.garden?.images;
  if (!config.garden?.enabled || !Array.isArray(images) || !images.length) {
    document.querySelector("#ogrod").hidden = true;
    return;
  }
  images.forEach((entry) => {
    const figure = document.createElement("figure");
    const picture = createPicture(entry);
    const image = picture.querySelector("img");
    image.width = 400;
    image.height = 600;
    const caption = document.createElement("figcaption");
    caption.textContent = entry.caption;
    figure.append(picture, caption);
    document.querySelector("#garden-images").append(figure);
  });
}

function setupPayment() {
  const input = document.querySelector("#bank-account");
  const account = config.payment?.account;
  if (!config.payment?.enabled || typeof account !== "string" || !/^\d{26}$/.test(account.replace(/\s/g, ""))) {
    document.querySelector("#przelew").hidden = true;
    return;
  }
  input.value = account;
  document.querySelector("#copy-account").addEventListener("click", async () => {
    const status = document.querySelector("#copy-status");
    try {
      await navigator.clipboard.writeText(account.replace(/\s/g, ""));
      status.textContent = t("copied");
    } catch {
      input.focus();
      input.select();
      status.textContent = t("copyFallback");
    }
  });
}

function setupMap() {
  let url;
  try {
    url = new URL(config.map?.embedUrl);
    if (url.protocol !== "https:" || !["maps.google.com", "www.google.com"].includes(url.hostname)) throw new Error("Invalid map URL");
  } catch {
    document.querySelector("#mapa").hidden = true;
    return;
  }
  if (!config.map?.enabled) return;
  url.searchParams.set("hl", language);
  const frame = document.createElement("iframe");
  frame.title = t("mapTitle");
  frame.src = url.href;
  frame.referrerPolicy = "no-referrer-when-downgrade";
  frame.allowFullscreen = true;
  document.querySelector("#map-frame").replaceChildren(frame);
}

function setupReveals() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;
  let pending = [...document.querySelectorAll("main > section:not(.hero)")].filter((section) => !section.hidden);
  pending.forEach((section) => section.classList.add("reveal", "reveal-pending"));
  let frame = 0;

  // Reveal every section that is in view or already scrolled past; fast flicks on
  // mobile can skip intersection events, which would leave sections invisible.
  function reveal(all = false) {
    frame = 0;
    const limit = window.innerHeight - 80;
    pending = pending.filter((section) => {
      if (all || section.getBoundingClientRect().top < limit) {
        section.classList.remove("reveal-pending");
        return false;
      }
      return true;
    });
    if (!pending.length) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(() => reveal());
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  document.addEventListener("focusin", (event) => event.target.closest(".reveal")?.classList.remove("reveal-pending"));
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) reveal(true);
  });
  reveal();
}

function setupReviews() {
  const section = document.querySelector("#opinie");
  const stage = document.querySelector("#review-stage");
  const settings = config.reviews;
  const hasScore = (item) => Number.isFinite(item.score) && Number.isFinite(item.maxScore) &&
    item.maxScore > 0 && item.score >= 0 && item.score <= item.maxScore;
  const items = Array.isArray(settings?.items) ? settings.items.filter((item) =>
    item && typeof item.text === "string" && item.text.trim() &&
    typeof item.source === "string" && item.source.trim() &&
    (hasScore(item) || (Number.isInteger(item.stars) && item.stars >= 1 && item.stars <= 5))
  ) : [];
  if (!settings?.enabled || !items.length) {
    section.hidden = true;
    return;
  }
  const summary = settings.summary;
  const summaryElement = document.querySelector("#reviews-summary");
  const formatScore = (value) => value.toLocaleString(languageSettings.locale || language);
  if (summary && hasScore(summary) && Number.isInteger(summary.count) && summary.count > 0 &&
    typeof summary.source === "string" && summary.source.trim()) {
    summaryElement.textContent = t("reviewsSummary", { source: summary.source, score: formatScore(summary.score), max: formatScore(summary.maxScore), count: summary.count });
    summaryElement.hidden = false;
  }
  const interval = Number.isFinite(settings.intervalMs) ? Math.max(3000, settings.intervalMs) : 3000;

  const slides = items.map((item) => {
    const slide = document.createElement("figure");
    slide.className = "review-slide";
    const stars = document.createElement("div");
    if (hasScore(item)) {
      stars.className = "review-score";
      stars.textContent = `${formatScore(item.score)}/${formatScore(item.maxScore)}`;
      stars.setAttribute("aria-label", t("reviewScore", { score: formatScore(item.score), max: formatScore(item.maxScore) }));
      const icon = document.createElement("img");
      icon.src = "assets/icons/star.svg";
      icon.alt = "";
      icon.width = 22;
      icon.height = 22;
      stars.prepend(icon);
    } else {
      stars.className = "review-stars";
      stars.setAttribute("role", "img");
      stars.setAttribute("aria-label", t("reviewStars", { stars: item.stars }));
      stars.textContent = "★".repeat(item.stars) + "☆".repeat(5 - item.stars);
    }
    const quote = document.createElement("blockquote");
    quote.textContent = item.text;
    const caption = document.createElement("figcaption");
    const author = typeof item.author === "string" ? item.author.trim() : "";
    caption.textContent = [author, item.source, t("reviewTranslated")].filter(Boolean).join(" · ");
    slide.append(stars, quote, caption);
    stage.append(slide);
    return slide;
  });

  let current = Math.floor(Math.random() * slides.length);

  function show(index) {
    current = index;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
  }

  show(current);
  if (slides.length > 1) {
    setInterval(() => {
      if (!document.hidden) show((current + 1) % slides.length);
    }, interval);
  }
}

function createPicture(entry) {
  const picture = document.createElement("picture");
  if (entry.mobileSrc) {
    const source = document.createElement("source");
    source.media = "(max-width: 700px)";
    source.srcset = entry.mobileSrc;
    picture.append(source);
  }
  const image = document.createElement("img");
  image.src = entry.src;
  image.alt = entry.alt;
  image.width = 900;
  image.height = 600;
  image.loading = "lazy";
  image.decoding = "async";
  picture.append(image);
  return picture;
}

function renderRooms() {
  if (!config.rooms?.enabled) return;
  const images = (config.rooms.images || []).filter((image) => image?.src);
  if (images.length) {
    setupCarousel(document.querySelector("#room-carousel"), images);
  } else {
    document.querySelector("#room-carousel").hidden = true;
  }
  config.rooms.amenityGroups.forEach((group) => {
    const container = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = group.heading;
    const list = document.createElement("ul");
    list.className = "amenity-list";
    group.items.forEach((amenity) => {
      const item = document.createElement("li");
      item.textContent = amenity;
      list.append(item);
    });
    container.append(heading, list);
    document.querySelector("#amenity-groups").append(container);
  });
}

function renderPrices() {
  const priceList = document.querySelector("#price-list");
  config.pricing.rows.forEach((row) => {
    const item = document.createElement("div");
    item.className = "price-row";
    item.innerHTML = `<span>${row.name}</span><strong>${row.price}<small>${row.unit}</small></strong>`;
    priceList.append(item);
  });
}

function renderGallery() {
  const usedImages = new Set([
    ...(config.hero?.enabled ? [config.hero.image] : []),
    ...(config.rooms?.enabled ? (config.rooms.images || []).map((image) => image?.src) : []),
    ...(config.contact?.enabled ? [config.contact.image?.src] : []),
    ...(config.garden?.enabled ? config.garden.images.map((image) => image.src) : [])
  ]);
  const images = (config.gallery?.images || []).filter((image) => {
    if (!image?.src || usedImages.has(image.src)) return false;
    usedImages.add(image.src);
    return true;
  });
  if (!config.gallery?.enabled || !images.length) {
    document.querySelector("#galeria").hidden = true;
    return;
  }
  setupCarousel(document.querySelector("#gallery-carousel"), images);
}

function setupLightbox() {
  const lightbox = document.querySelector("#lightbox");
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
    }
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

function setupCarousel(root, images) {
  const track = root.querySelector(".gallery-track");
  const previous = root.querySelector(".gallery-prev");
  const next = root.querySelector(".gallery-next");
  const counter = root.querySelector(".gallery-counter");
  const caption = root.querySelector(".gallery-caption");
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = lightbox.querySelector(":scope > img");
  const lightboxCaption = lightbox.querySelector("p");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;

  const slides = images.map((image, index) => {
    const label = image.caption || image.alt;
    const button = document.createElement("button");
    button.className = "gallery-slide";
    button.type = "button";
    button.setAttribute("aria-label", t("gallerySlide", { index: index + 1, total: images.length, caption: label }));
    button.title = t("galleryEnlarge", { caption: label });
    button.append(createPicture(image));
    button.addEventListener("click", () => {
      lightboxImage.src = button.querySelector("img").currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = image.caption || "";
      lightboxCaption.hidden = !image.caption;
      lightbox.showModal();
    });
    track.append(button);
    return button;
  });

  function updateControls() {
    counter.textContent = `${current + 1} / ${images.length}`;
    if (caption) caption.textContent = images[current].caption || "";
    previous.disabled = current === 0;
    next.disabled = current === images.length - 1;
    slides.forEach((slide, index) => { slide.tabIndex = index === current ? 0 : -1; });
  }

  function goTo(index) {
    const target = Math.max(0, Math.min(images.length - 1, index));
    track.scrollTo({ left: target * track.clientWidth, behavior: reducedMotion.matches ? "instant" : "smooth" });
  }

  previous.addEventListener("click", () => goTo(current - 1));
  next.addEventListener("click", () => goTo(current + 1));
  track.addEventListener("scroll", () => {
    const index = Math.max(0, Math.min(images.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
    if (index !== current) {
      current = index;
      updateControls();
    }
  }, { passive: true });
  track.addEventListener("keydown", (event) => {
    const targets = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: images.length - 1 };
    if (Object.hasOwn(targets, event.key)) {
      event.preventDefault();
      track.focus({ preventScroll: true });
      goTo(targets[event.key]);
    }
  });
  new ResizeObserver(() => track.scrollTo({ left: current * track.clientWidth, behavior: "instant" })).observe(track);
  updateControls();
}

function renderDistances() {
  const distanceList = document.querySelector("#distance-list");
  config.location.distances.forEach((distance) => {
    const item = document.createElement("li");
    item.innerHTML = `<span>${distance.label}</span><strong>${distance.value}</strong>`;
    distanceList.append(item);
  });
}

function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  function setMenuOpen(isOpen) {
    const label = t(isOpen ? "menuClose" : "menuOpen");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    navigation.classList.toggle("is-open", isOpen);
  }
  toggle.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  navigation.addEventListener("click", () => setMenuOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) setMenuOpen(false);
  });
  window.matchMedia("(min-width: 1001px)").addEventListener("change", () => setMenuOpen(false));
}

applyLanguage();
bindContent();
toggleSections();
renderRooms();
if (config.contact?.enabled && config.contact.image?.src) {
  const contactPhoto = document.querySelector("#contact-photo");
  contactPhoto.append(createPicture(config.contact.image));
  contactPhoto.hidden = false;
}
renderPrices();
setupLightbox();
renderGallery();
renderDistances();
setupMenu();
renderGarden();
setupPayment();
setupMap();
setupReviews();
syncSectionLinks();
setupReveals();
document.querySelector("#current-year").textContent = new Date().getFullYear();