(function () {
  "use strict";

  // document.currentScript is only reliable during this script's own initial
  // synchronous execution — grab everything from it up front.
  var scriptEl = document.currentScript;
  if (!scriptEl) return;

  var botSlug = scriptEl.getAttribute("data-bot");
  var apiKey = scriptEl.getAttribute("data-key");
  if (!botSlug || !apiKey) return;

  // The loader is served from the same origin as the widget page itself
  // (Frontend/public/widget-loader.js -> {frontend origin}/widget/:botSlug),
  // so the frontend's origin can be derived from where this very file was
  // loaded from instead of being hardcoded.
  var origin = new URL(scriptEl.src).origin;

  var COLLAPSED = { width: "64px", height: "64px" };
  var EXPANDED = { width: "min(360px, 92vw)", height: "min(560px, 80vh)" };
  var MARGIN = "20px";

  var wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.bottom = MARGIN;
  wrapper.style.right = MARGIN; // default corner until the widget reports its configured one
  wrapper.style.zIndex = "2147483647";
  wrapper.style.width = COLLAPSED.width;
  wrapper.style.height = COLLAPSED.height;
  wrapper.style.transition = "width 0.15s ease, height 0.15s ease";
  wrapper.style.boxShadow = "0 8px 30px rgba(0,0,0,0.16)";
  wrapper.style.borderRadius = "16px";
  wrapper.style.overflow = "hidden";
  wrapper.style.background = "transparent";

  var iframe = document.createElement("iframe");
  iframe.src = origin + "/widget/" + encodeURIComponent(botSlug) + "?key=" + encodeURIComponent(apiKey);
  iframe.title = "Chat widget";
  iframe.style.border = "0";
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.colorScheme = "normal";
  // Permissions delegated to the widget: microphone + autoplay are required for
  // voice calls with an agent (browsers block getUserMedia in iframes otherwise).
  iframe.allow = "clipboard-write; microphone; autoplay";

  wrapper.appendChild(iframe);

  function mount() {
    document.body.appendChild(wrapper);
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  window.addEventListener("message", function (event) {
    if (event.source !== iframe.contentWindow) return;
    var data = event.data;
    if (!data || data.source !== "nexus-widget") return;

    if (data.type === "config" && (data.position === "bottom-left" || data.position === "bottom-right")) {
      if (data.position === "bottom-left") {
        wrapper.style.left = MARGIN;
        wrapper.style.right = "";
      } else {
        wrapper.style.right = MARGIN;
        wrapper.style.left = "";
      }
    }

    if (data.type === "toggle") {
      var size = data.open ? EXPANDED : COLLAPSED;
      wrapper.style.width = size.width;
      wrapper.style.height = size.height;
      wrapper.style.borderRadius = data.open ? "16px" : "50%";
    }
  });
})();
