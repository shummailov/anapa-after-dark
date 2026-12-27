(() => {
  const menu = document.querySelector(".mobile-nav");
  if (menu) {
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => menu.removeAttribute("open"));
    });
  }

  const siteUrl = (window.AAD_SITE_URL || "").trim().replace(/\/+$/, "");
  if (siteUrl) {
    const pagePath = window.location.pathname.endsWith("/")
      ? window.location.pathname
      : window.location.pathname + "/";
    const pageUrl = siteUrl + pagePath;
    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = pageUrl;
    if (!canonical.parentNode) document.head.appendChild(canonical);
    const socialUrl = document.querySelector('meta[property="og:url"]');
    if (socialUrl) socialUrl.content = pageUrl;
    const socialImage = document.querySelector('meta[property="og:image"]');
    if (socialImage) socialImage.content = siteUrl + "/public/images/social-cover.jpg";
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.content = siteUrl + "/public/images/social-cover.jpg";
  }

  const mobileJoin = document.querySelector(".mobile-telegram-cta");
  const heroActions = document.querySelector(".hero__actions");
  const closingAction = document.querySelector("#join .button--large");
  const footer = document.querySelector(".site-footer");
  const mobileLayout = window.matchMedia("(max-width: 760px)");
  if (mobileJoin && heroActions && closingAction && footer && "IntersectionObserver" in window) {
    const visibility = new Map();
    let finalActionReached = false;
    const updateMobileJoin = () => {
      const heroIsVisible = visibility.get(heroActions)?.isIntersecting ?? true;
      if (heroIsVisible) finalActionReached = false;
      if (visibility.get(closingAction)?.isIntersecting || visibility.get(footer)?.isIntersecting) finalActionReached = true;
      mobileJoin.classList.toggle("is-visible", mobileLayout.matches && !heroIsVisible && !finalActionReached);
    };
    const joinObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visibility.set(entry.target, entry));
      updateMobileJoin();
    }, { threshold: 0.06 });
    [heroActions, closingAction, footer].forEach((section) => joinObserver.observe(section));
    const handleLayoutChange = () => {
      if (!mobileLayout.matches) mobileJoin.classList.remove("is-visible");
      else updateMobileJoin();
    };
    if (typeof mobileLayout.addEventListener === "function") mobileLayout.addEventListener("change", handleLayoutChange);
    else mobileLayout.addListener(handleLayoutChange);
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    document.documentElement.classList.add("js-motion");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }
})();

// Аналитика: впишите номер счётчика Яндекс Метрики
(() => {
  const ID = 0;
  if (!ID) return;
  window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.appendChild(tag);
  ym(ID, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true });
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="https://t.me/"]');
    if (a) ym(ID, "reachGoal", a.href.includes("/+") ? "tg_chat" : "tg_channel");
  });
})();
