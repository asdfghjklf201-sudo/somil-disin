/* Somil Design — cursor-swarm-build integration (MIT)
 * Plays a warm-palette layer rebuild intro once per session on entry.
 * Visitors can press Esc anytime to skip.
 */

import { buildIntro } from "./vendor/cursor-swarm-build/index.js";

const SESSION_KEY = "somil-portfolio-swarm-seen";

const SWARM_OPTIONS = {
  speed: 0.75,
  tour: true,
  hud: false,
  respectReducedMotion: true,
  cursor: {
    style: "arrow",
    size: 0.95,
    tags: true,
    names: ["솜이", "Layout", "Tokens", "Copy", "Android", "Rust", "Gemma", "A11y"],
    colors: [
      "#7A4A2B",
      "#A34F38",
      "#5E6B52",
      "#5F7C9E",
      "#C08A2E",
      "#7C6C99",
      "#5E7F6A",
      "#8C5E3C"
    ]
  }
};

let activeIntro = null;

function runRebuild() {
  const stage = document.getElementById("main-content");
  if (!stage) return;

  window.scrollTo({ top: 0, behavior: "instant" });
  activeIntro = buildIntro(stage, SWARM_OPTIONS);
  activeIntro.finished.finally(() => {
    activeIntro = null;
  });
}

function maybeAutoPlay() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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

  if (!alreadySeen) {
    requestAnimationFrame(() => {
      setTimeout(runRebuild, 180);
    });
  }
}

window.addEventListener("pagehide", () => {
  if (activeIntro) activeIntro.skip();
});

maybeAutoPlay();
