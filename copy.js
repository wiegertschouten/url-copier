(() => {
  function removeTrackingParameters(href) {
    const url = new URL(href);
    if (!url.search) return href;
    const trackers = new Set([
      "gclid", "dclid", "gbraid", "wbraid", "gad_source", "gad_campaignid",
      "gclsrc", "fbclid", "msclkid", "ttclid", "twclid", "li_fat_id",
      "srsltid", "yclid", "igshid", "igsh", "mc_cid", "mc_eid", "mkt_tok",
      "_ga", "_gl", "_hsenc", "_hsmi", "epik", "s_cid", "vero_id"
    ]);
    if (/(^|\.)(youtube\.com|youtu\.be|spotify\.com)$/.test(url.hostname)) trackers.add("si");

    // Preserve the exact encoding, order and duplicates of functional parameters.
    const parts = url.search.slice(1).split("&");
    const kept = parts.filter(part => {
      let key;
      try { key = decodeURIComponent(part.split("=", 1)[0]).toLowerCase(); }
      catch { return true; }
      return !key.startsWith("utm_") && !trackers.has(key);
    });
    if (parts.length === kept.length) return href;
    const query = kept.join("&");
    return href.slice(0, href.indexOf("?")) + (query ? "?" + query : "") +
      (href.includes("#") ? href.slice(href.indexOf("#")) : "");
  }

  function notify(ok) {
    globalThis.urlCopierToast?.remove();
    const host = document.createElement("div");
    globalThis.urlCopierToast = host;
    host.popover = "manual";
    host.style.cssText = "all:initial!important;position:fixed!important;inset:20px auto auto 50%!important;transform:translateX(-50%)!important;pointer-events:none!important;overflow:visible!important";
    const root = host.attachShadow({mode: "closed"});
    root.innerHTML = `
      <style>
        div { display:flex; align-items:center; gap:9px; white-space:nowrap;
          background:#202124; color:white; border:1px solid #ffffff25;
          padding:11px 17px 11px 13px; border-radius:30px;
          font:500 14px/20px -apple-system,system-ui,sans-serif;
          box-shadow:0 4px 18px #0003,0 1px 3px #0002 }
      </style>
      <div role="status" lang="en" dir="ltr">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="${ok ? "#80edb9" : "#ffa69c"}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="10" cy="10" r="8.5"/>
          <path d="${ok ? "M6 10l2.7 2.7L14 7.4" : "M7 7l6 6M13 7l-6 6"}"/>
        </svg>
        ${ok ? "URL copied" : "Failed to copy URL"}
      </div>`;
    document.documentElement.append(host);
    host.showPopover();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.querySelector("div").animate([
        {opacity:0, transform:"translateY(-8px)"},
        {opacity:1, transform:"none", offset:0.1},
        {opacity:1, offset:0.88},
        {opacity:0}
      ], {duration:1800, fill:"forwards"});
    }
    setTimeout(() => {
      host.remove();
      if (globalThis.urlCopierToast === host) delete globalThis.urlCopierToast;
    }, 1800);
  }

  async function copy() {
    const text = removeTrackingParameters(location.href);
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // Plain HTTP pages have no Clipboard API.
    let copied = false;
    function write(event) {
      event.stopImmediatePropagation();
      event.preventDefault();
      event.clipboardData.setData("text/plain", text);
      copied = true;
    }
    window.addEventListener("copy", write, true);
    try {
      if (!document.execCommand("copy") || !copied) throw Error();
    } finally {
      window.removeEventListener("copy", write, true);
    }
  }
  copy().then(() => notify(true), () => notify(false));
})();
