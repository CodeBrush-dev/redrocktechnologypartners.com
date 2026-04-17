// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.redrocktechnologypartners.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.redrocktechnologypartners.com/","title_tag":"Technology transformation Las Vegas | Red Rock Technology","meta_description":"Consulting services, digital strategy and modernization initiatives in Las Vegas. Trusted guidance and technology leadership for regulated, high-impact industries."},{"page_url":"https://www.redrocktechnologypartners.com/about-4","title_tag":"Consulting services Las Vegas | Red Rock Technology","meta_description":"Decades of experience leading modernization initiatives and digital strategy in Las Vegas. People-first technology leadership and trusted guidance for complex change."},{"page_url":"https://www.redrocktechnologypartners.com/blank","title_tag":"Trusted guidance Las Vegas | Red Rock Technology","meta_description":"Privacy Policy for Red Rock Technology Partners, a trusted technology consulting and leadership firm supporting organizations through complex change in Las Vegas."},{"page_url":"https://www.redrocktechnologypartners.com/blank-1","title_tag":"Technology leadership Las Vegas | Red Rock Technology","meta_description":"Accessibility Statement for Red Rock Technology Partners, a technology leadership and consulting firm supporting inclusive, people-centered digital strategy in Las Vegas."},{"page_url":"https://www.redrocktechnologypartners.com/blank-2","title_tag":"Digital strategy Las Vegas | Red Rock Technology","meta_description":"Terms & Conditions for Red Rock Technology Partners, a Las Vegas consulting firm providing technology leadership, digital strategy and modernization initiatives."},{"page_url":"https://www.redrocktechnologypartners.com/blank-3","title_tag":"Modernization initiatives Las Vegas | Red Rock Technology","meta_description":"Refund Policy for Red Rock Technology Partners, supporting technology transformation, consulting services, and trusted guidance for organizations in Las Vegas."}],"keywords":["technology transformation las vegas","consulting services las vegas","modernization initiatives las vegas","digital strategy las vegas","technology leadership las vegas","organizational insight las vegas","healthcare technology consulting las vegas","educational technology solutions las vegas","energy sector consulting las vegas","trusted guidance las vegas"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.redrocktechnologypartners.com/#localbusiness",
  "name": "Red Rock Technology Partners",
  "url": "https://www.redrocktechnologypartners.com/",
  "description": "Red Rock Technology Partners provides consulting and fractional technology leadership, helping organizations navigate technology transformation, modernization, and regulatory change with a human-centered approach.",
  "telephone": "+1-530-202-8380",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "11493 Vibrant Heights Dr",
    "addressLocality": "Las Vegas",
    "addressRegion": "Nevada",
    "postalCode": "89135",
    "addressCountry": "US"
  },
  "image": [
    "https://static.wixstatic.com/media/a2c6a1_1a46609af3a340dd815b20431bec622a~mv2.png/v1/crop/x_131,y_129,w_1253,h_705/fill/w_314,h_148,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/a2c6a1_1a46609af3a340dd815b20431bec622a~mv2.png",
    "https://static.wixstatic.com/media/cba70e5cb55249da9c15e20333071cc0.jpg/v1/fill/w_94,h_61,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/cba70e5cb55249da9c15e20333071cc0.jpg",
    "https://static.wixstatic.com/media/a2c6a1_3786b903e49f462b9748943caa4fe81f~mv2.jpg"
  ],
  "sameAs": [
    "https://static.wixstatic.com/media/64a918_d9471de294d741f48b2e2b25d078e7a8~mv2.png/v1/fill/w_24,h_24,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/64a918_d9471de294d741f48b2e2b25d078e7a8~mv2.png",
    "https://static.wixstatic.com/media/64a918_8f522ffdce4e48b09136b1486bb2822a~mv2.png/v1/fill/w_24,h_24,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/64a918_8f522ffdce4e48b09136b1486bb2822a~mv2.png",
    "https://static.wixstatic.com/media/2e2a49_e38ff9c38b8e41bb8422e115dc67df4a~mv2.png/v1/fill/w_24,h_24,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/2e2a49_e38ff9c38b8e41bb8422e115dc67df4a~mv2.png",
    "https://static.wixstatic.com/media/2e2a49_aaa72a7b672b4ade9ee8643cee872256~mv2.png/v1/fill/w_24,h_24,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/2e2a49_aaa72a7b672b4ade9ee8643cee872256~mv2.png"
  ],
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Nevada"
    },
    {
      "@type": "Country",
      "name": "United States"
    }
  ],
  "foundingDate": "2035",
  "slogan": "Empowering leaders and teams to navigate technology transformation with confidence.",
  "knowsAbout": [
    "technology transformation consulting",
    "fractional technology leadership",
    "IT modernization",
    "digital strategy",
    "regulated industries technology consulting",
    "change management for technology initiatives"
  ],
  "paymentAccepted": "Contact for details",
  "priceRange": "Contact for pricing",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-530-202-8380",
    "contactType": "sales",
    "availableLanguage": [
      "en"
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
