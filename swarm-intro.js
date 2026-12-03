/* Somil Design — cursor-swarm-build integration (MIT)
 * Plays a concise, calm layer-rebuild intro on each page's opening hero screen
 * (no full-page auto-scroll loop), once per session per page.
 * Visitors can press Esc anytime to skip.
 */

import { buildIntro } from "./vendor/cursor-swarm-build/index.js?v=20261203-4";

const SESSION_KEY =
  document.documentElement.getAttribute("data-swarm-key") || "somil-swarm-home";

const isDiaryChapter = SESSION_KEY === "somil-swarm-diary";

const SWARM_OPTIONS = {
  speed: 0.9,
  tour: false,
  hud: false,
  respectReducedMotion: true,
  cursor: {
    style: "arrow",
    size: 0.95,
    tags: true,
    names: isDiaryChapter
      ? ["솜이", "Layout", "Tokens", "Android"]
      : ["이승원", "Layout", "Tokens", "Android"],
    colors: [
      "#7A4A2B",
      "#A34F38",
      "#5E6B52",
      "#5F7C9E"
    ]
  }
};

let activeIntro = null;

function revealRoot() {
  document.documentElement.classList.remove("swarm-pending");
}

function runRebuild() {
  const stage = document.getElementById("page-root");
  if (!stage) {
    revealRoot();
    return;
  }

  window.scrollTo({ top: 0, behavior: "instant" });
  activeIntro = buildIntro(stage, SWARM_OPTIONS);
  revealRoot();

  activeIntro.finished.finally(() => {
    activeIntro = null;
  });
}

function maybeAutoPlay() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealRoot();
    return;
  }

  // Skip auto-intro if visitor jumped directly to a lower anchor (e.g. #design-system)
  if (window.location.hash && window.location.hash !== "#intro" && window.location.hash !== "#overview") {
    revealRoot();
    return;
  }

  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    if (!alreadySeen) {
      sessionStorage.setItem(SESSION_KEY, "1");
    }
  } catch (_) {
    alreadySeen = false;
  }

  if (alreadySeen) {
    revealRoot();
    return;
  }

  if (document.readyState === "complete") {
    requestAnimationFrame(runRebuild);
  } else {
    window.addEventListener("load", () => requestAnimationFrame(runRebuild), { once: true });
  }
}

window.addEventListener("pagehide", () => {
  if (activeIntro) activeIntro.skip();
});

maybeAutoPlay();
