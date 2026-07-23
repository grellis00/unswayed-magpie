// Unswayed Magpie — force the Facebook home feed into chronological ("Most Recent") mode.
// The algorithmic feed lives at facebook.com/ with no chronological marker.
// The chronological feed is the same path with ?sk=h_chr. We detect the former
// and redirect to the latter. Runs at document_start so the algo feed barely paints.

(function () {
  "use strict";

  const DEFAULTS = {
    enabled: true,
    destination: "https://www.facebook.com/?filter=all&sk=h_chr"
  };

  let settings = { ...DEFAULTS };

  function isFacebookHost(hostname) {
    return /(^|\.)facebook\.com$/.test(hostname);
  }

  // Is this URL the *home* page at all (algorithmic or chronological)?
  function isHomePath(u) {
    const path = u.pathname.replace(/\/+$/, "");
    return path === "" || path === "/home.php";
  }

  // Does this URL already carry the chronological marker?
  function isChronological(u) {
    return u.searchParams.get("sk") === "h_chr";
  }

  // The thing we want to escape: home page that is NOT chronological.
  function isAlgorithmicFeed(url) {
    let u;
    try {
      u = new URL(url);
    } catch (e) {
      return false;
    }
    if (!isFacebookHost(u.hostname)) return false;
    if (!isHomePath(u)) return false;
    return !isChronological(u);
  }

  function maybeRedirect() {
    if (!settings.enabled) return;
    if (!settings.destination) return;
    if (!isAlgorithmicFeed(location.href)) return;

    // Don't fire if we're somehow already sitting on the exact destination.
    try {
      const dest = new URL(settings.destination, location.href);
      if (dest.href === location.href) return;
    } catch (e) {
      return;
    }

    location.replace(settings.destination);
  }

  // --- Catch client-side (SPA) navigation back to the algorithmic feed ---
  // Clicking the FB logo routes internally to "/", so a load-time check isn't enough.
  function patchHistory(method) {
    const original = history[method];
    history[method] = function () {
      const result = original.apply(this, arguments);
      queueMicrotask(maybeRedirect);
      return result;
    };
  }

  patchHistory("pushState");
  patchHistory("replaceState");
  window.addEventListener("popstate", maybeRedirect);

  // Fallback poll — some FB transitions don't fire the patched methods cleanly.
  let lastHref = location.href;
  setInterval(function () {
    if (location.href !== lastHref) {
      lastHref = location.href;
      maybeRedirect();
    }
  }, 400);

  // --- Load settings, then act ---
  function applySettings(stored) {
    settings = { ...DEFAULTS, ...stored };
    maybeRedirect();
  }

  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(DEFAULTS, function (stored) {
      applySettings(stored || {});
    });
    chrome.storage.onChanged.addListener(function (changes, area) {
      if (area !== "sync") return;
      for (const key in changes) settings[key] = changes[key].newValue;
      maybeRedirect();
    });
  } else {
    maybeRedirect();
  }

  // First-load check in case storage is slow and we already loaded the algo feed.
  maybeRedirect();
})();
