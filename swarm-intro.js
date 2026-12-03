/* Somil Design — cursor-swarm-build integration (MIT)
 * Plays a warm-palette layer rebuild intro on first visit in a session
 * and whenever the visitor clicks "리빌드 재생".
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
  },
  labels: {
    scanning: "페이지 레이어 스캔 중...",
    agents: "커서 {agents}개",
    layers: "{done} / {total} 레이어",
    tour: "따라가기",
    touring: "따라가는 중",
    tourHint: "작업 위치로 자동 스크롤",
    speedHint: "재생 속도 전환 (1x / 2x / 4x)",
    skipHint: "건너뛰기 (Esc)"
  }
};

let activeIntro = null;

function setButtonLabels(playing) {
  const replayButtons = document.querySelectorAll("[data-replay-swarm]");
  replayButtons.forEach((btn) => {
    const labelSpan = btn.querySelector("span");
    if (playing) {
      btn.setAttribute("aria-busy", "true");
      if (labelSpan) labelSpan.textContent = "건너뛰기";
      else btn.textContent = "건너뛰기";
    } else {
      btn.removeAttribute("aria-busy");
      if (labelSpan) labelSpan.textContent = "리빌드 재생";
      else btn.textContent = "리빌드 애니메이션 재생";
    }
  });
}

function runRebuild(optionsOverride = {}) {
  const stage = document.getElementById("main-content");
  if (!stage) return;

  if (activeIntro) {
    activeIntro.skip();
    activeIntro = null;
  }

  window.scrollTo({ top: 0, behavior: "instant" });
  setButtonLabels(true);

  activeIntro = buildIntro(stage, {
    ...SWARM_OPTIONS,
    ...optionsOverride
  });

  activeIntro.finished.finally(() => {
    activeIntro = null;
    setButtonLabels(false);
  });
}

function bindReplayButtons() {
  const replayButtons = document.querySelectorAll("[data-replay-swarm]");
  replayButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mobileDrawer = document.getElementById("mobile-drawer");
      const mobileMenuBtn = document.getElementById("mobile-menu-btn");
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
        mobileDrawer.classList.remove("is-open");
        if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
      if (activeIntro) {
        activeIntro.skip();
        return;
      }
      runRebuild({ respectReducedMotion: false });
    });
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
    // Wait until initial images/layout settle slightly before starting
    requestAnimationFrame(() => {
      setTimeout(() => runRebuild(), 180);
    });
  }
}

window.addEventListener("pagehide", () => {
  if (activeIntro) activeIntro.skip();
});

bindReplayButtons();
maybeAutoPlay();
