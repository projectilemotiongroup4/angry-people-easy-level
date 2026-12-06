(function () {
  var NEXT_STAGE_URL = "https://projectilemotiongr.wixsite.com/group4projectilemoti/about-1-1";
  var WIX_RETURN_URL = "https://projectilemotiongr.wixsite.com/group4projectilemoti/blank-2";
  var unlocked = false;

  // Create the hidden link element on the page
  var banner = document.createElement("div");
  banner.id = "next-stage-unlock-banner";
  banner.style.cssText = [
    "display: none;",
    "position: fixed;",
    "bottom: 20px;",
    "right: 20px;",
    "z-index: 999999;",
    "background: #16a34a;",
    "padding: 12px 18px;",
    "border-radius: 8px;",
    "box-shadow: 0 6px 18px rgba(0,0,0,0.25);",
    "font-family: sans-serif;"
  ].join("");

  var link = document.createElement("a");
  link.href = NEXT_STAGE_URL;
  link.target = "_top";
  link.rel = "noopener noreferrer";
  link.textContent = "Stage Cleared — Go to Next Wix Stage";
  link.style.cssText = "color: #ffffff; text-decoration: none; font-weight: 600; font-size: 15px;";

  banner.appendChild(link);

  function attachBanner() {
    if (document.body && !document.getElementById(banner.id)) {
      document.body.appendChild(banner);
    }
  }

  function showNextStageLink() {
    if (unlocked) return;
    unlocked = true;
    attachBanner();
    banner.style.display = "block";
    try {
      window.localStorage.setItem("wix_stage1_cleared", "true");
    } catch (e) {}
  }

  // Expose a helper you can call anywhere if needed
  window.unlockNextWixStage = showNextStageLink;

  // Also support ?completed=stage1 in the URL
  if (new URLSearchParams(window.location.search).get("completed") === "stage1") {
    showNextStageLink();
  }

  // Watch page text for "LEVEL CLEARED"
  var observer = new MutationObserver(function () {
    var pageText = document.body ? document.body.innerText : "";
    if (pageText.indexOf("LEVEL CLEARED") !== -1) {
      observer.disconnect();
      showNextStageLink();
    }
  });

  function startWatching() {
    attachBanner();
    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startWatching);
  } else {
    startWatching();
  }

  // Optional helper if you want to jump straight back to Wix with ?completed=stage1
  window.returnToWixWithCompletion = function () {
    try {
      window.top.location.href = WIX_RETURN_URL;
    } catch (e) {
      window.location.href = WIX_RETURN_URL;
    }
  };
})();
