/* Somil Design Portfolio — Interactions
 * Theme toggle, 7-chapter Galaxy Note20 walkthrough, lightbox,
 * Cotton Friend mood explorer, and click-to-copy design tokens.
 */

(function () {
  "use strict";

  const CHAPTERS = [
    {
      id: "home",
      index: "01",
      title: "홈과 솜이",
      subtitle: "기록을 시작하기 전, 먼저 편안하게 맞이합니다",
      heading: "크림 톤과 솜이 캐릭터를 중심으로 기록을 시작합니다",
      body:
        "대시보드처럼 숫자를 앞세우지 않고, 목화솜 친구 '솜이'의 인사와 오늘의 진입점을 먼저 배치했습니다. 홈에서 일기 쓰기와 월별 마음 회고로 자연스럽게 이어집니다.",
      points: [
        ["UI 구현", "Rust · Dioxus 0.7.10 · 인라인 SVG 캐릭터"],
        ["시각 원칙", "따뜻한 크림 바탕(#FBF6EC)과 낮은 대비의 종이 질감"],
        ["촬영 근거", "Galaxy Note20 실기기 · 개인 일기 없는 상단 영역"]
      ],
      evidence:
        "실제 Android 0.1.4 화면입니다. 화면 속 기록 수는 촬영 시점의 앱 상태이며 성과 지표가 아닙니다.",
      views: [
        {
          label: "홈 상단",
          src: "./assets/screenshots/01-home-top.jpg",
          alt: "솜일기 홈 화면 — 솜이 캐릭터와 인사 문구"
        }
      ]
    },
    {
      id: "write",
      index: "02",
      title: "저장 우선 쓰기",
      subtitle: "응답보다 먼저 일기를 기기에 저장합니다",
      heading: "AI가 준비 중이거나 실패해도 원문은 먼저 남습니다",
      body:
        "일기를 입력하고 저장을 누르면 모델 응답을 기다리기 전에 앱 전용 로컬 JSON에 원문을 먼저 기록합니다. 이후 대기·완료·실패 상태를 명확히 구분해 보여줍니다.",
      points: [
        ["입력 UX", "한글 일기 본문(17px / 1.8 행간)과 실시간 글자 수 표시"],
        ["저장 원칙", "DiaryStore 트랜잭션 저장 완료 후 추론 작업 큐 진입"],
        ["상태 구분", "대기 · 완료 · 실패를 분리해 원문 손실 방지"]
      ],
      evidence:
        "포트폴리오 시연용 가상 일기 1건을 입력해 로컬 저장과 응답 요청 흐름을 촬영했습니다.",
      views: [
        {
          label: "일기 작성",
          src: "./assets/screenshots/02-write-demo-clean.jpg",
          alt: "솜일기 일기 작성 화면 — 시연용 일기 입력 상태"
        }
      ]
    },
    {
      id: "reply",
      index: "03",
      title: "로컬 AI 답변",
      subtitle: "Gemma 4 E2B가 일기와 기억을 근거로 답합니다",
      heading: "오늘의 글에 공감하고, 관련이 있을 때만 기억을 잇습니다",
      body:
        "외부 API 호출 없이 기기 내부의 Gemma 4 E2B(LiteRT-LM 0.18.1)가 한국어 공감 응답을 생성합니다. 구조화 분석과 위로 응답을 분리해 체감 흐름과 검증 안정성을 함께 챙겼습니다.",
      points: [
        ["로컬 모델", "Gemma 4 E2B · LiteRT-LM 0.18.1 (CPU 기본 경로)"],
        ["기억 연결", "원문 근거가 확인된 기억만 프롬프트에 참고"],
        ["요청 제어", "request_id로 지연·취소된 응답이 덮어쓰지 않게 차단"]
      ],
      evidence:
        "시연용 일기에서 기기 내부 모델이 실제 생성한 응답입니다. 원문이나 UI를 합성하지 않았습니다.",
      views: [
        {
          label: "AI 답변",
          src: "./assets/screenshots/04-ai-response.jpg",
          alt: "솜일기 로컬 AI 답변 화면 — 솜이의 한국어 공감 응답"
        }
      ]
    },
    {
      id: "memory",
      index: "04",
      title: "원문 근거 기억",
      subtitle: "AI가 남긴 기억을 사용자가 직접 확인하고 지웁니다",
      heading: "출처 날짜와 원문 문장을 함께 보여주고 잊기를 허용합니다",
      body:
        "모델이 일기에서 추출한 기억은 원문 구간과 대조해 검증된 경우에만 보관합니다. 사용자는 설정 화면에서 남긴 기억을 직접 확인하고 '이 기억 잊기'로 참고 대상에서 제외할 수 있습니다.",
      points: [
        ["근거 검증", "extract_grounded_quote로 실제 원문 구간 재매칭"],
        ["사용자 제어", "잊음·해결 상태로 바꾼 기억은 다음 프롬프트에서 제외"],
        ["투명성", "기억 문장과 출처 날짜를 함께 노출"]
      ],
      evidence:
        "시연용 산책 일기에서 실제로 추출된 기억 화면입니다. 기존 개인 기억은 크롭해 제외했습니다.",
      views: [
        {
          label: "기억 관리",
          src: "./assets/screenshots/09-memory-demo.jpg",
          alt: "솜일기 기억 관리 화면 — 원문 근거와 이 기억 잊기 버튼"
        }
      ]
    },
    {
      id: "month",
      index: "05",
      title: "월별 마음 회고",
      subtitle: "다섯 감정의 강도를 평가가 아닌 흐름으로 돌아봅니다",
      heading: "기록 없음·분석 전·분석 실패를 억지로 채우지 않습니다",
      body:
        "기쁨·슬픔·불안·화남·차분함 다섯 감정은 합계가 100%인 확률이 아니라 서로 독립적인 강도로 기록합니다. 비어 있는 날이나 분석 실패를 중립 점수로 메우지 않고 있는 그대로 구분합니다.",
      points: [
        ["감정 체계", "5개 감정 각각 고유 색 + 한글 라벨 병기(색상 단독 표기 금지)"],
        ["정직한 공백", "결측 구간은 선을 끊어 표시하고 일별 상태와 구분"],
        ["접근성", "차트 요약 문장, 범례, 일별 목록을 함께 제공"]
      ],
      evidence:
        "실제 표시 화면입니다. 의료·심리 진단 도구가 아닌 개인 회고용 기록입니다.",
      views: [
        {
          label: "월간 캘린더",
          src: "./assets/screenshots/05-month-calendar.jpg",
          alt: "솜일기 월별 마음 캘린더 화면"
        },
        {
          label: "감정 흐름 차트",
          src: "./assets/screenshots/07-month-chart.jpg",
          alt: "솜일기 월별 감정 흐름 선형 차트 화면"
        }
      ]
    },
    {
      id: "security",
      index: "06",
      title: "보호와 잠금",
      subtitle: "생체 인증, 화면 보호, 앱 내 프라이버시 고지",
      heading: "기록 보관과 화면 접근을 나눠 보호하고 한계를 밝힙니다",
      body:
        "앱 전용 저장소와 백업 비활성화(allowBackup=false)에 더해 Android BiometricPrompt 지문 잠금과 FLAG_SECURE 캡처 방지를 연결했습니다. 고지 화면에서는 로컬 동작 범위와 현재 한계도 투명하게 안내합니다.",
      points: [
        ["접근 잠금", "BiometricPrompt 연동 · 앱 복귀 시 자동 지문 인증"],
        ["화면 보호", "잠금 ON 시 FLAG_SECURE 적용(최근 앱·캡처 보호)"],
        ["명시적 한계", "앱 수준 저장 암호화와 전수 네트워크 감사는 향후 과제"]
      ],
      evidence:
        "촬영 시 지문 잠금은 사용자가 일시 해제했습니다. 잠금 ON 상태에서는 FLAG_SECURE로 캡처가 검게 차단됨을 관찰했습니다.",
      views: [
        {
          label: "보안·모델 상태",
          src: "./assets/screenshots/06-security-model.jpg",
          alt: "솜일기 설정 화면 — 생체 인식 잠금과 Gemma 4 E2B 준비 상태"
        },
        {
          label: "프라이버시 고지",
          src: "./assets/screenshots/08-settings-privacy.jpg",
          alt: "솜일기 설정 화면 — 앱 내 프라이버시 및 라이선스 고지"
        }
      ]
    },
    {
      id: "offline",
      index: "07",
      title: "오프라인 증명",
      subtitle: "비행기 모드에서 새 일기 입력과 AI 응답 완료를 확인했습니다",
      heading: "네트워크를 모두 끈 상태에서 새 한국어 답변을 생성했습니다",
      body:
        "Galaxy Note20에서 비행기 모드를 켜고 Wi-Fi와 모바일 데이터를 모두 끈 뒤, 새 시연 일기를 작성해 저장했습니다. 같은 오프라인 상태에서 Gemma 4 E2B가 새 한국어 응답을 완료하는 과정을 직접 확인했습니다.",
      points: [
        ["검증 환경", "2026-11-29 · Galaxy Note20 · 비행기 모드 ON"],
        ["관찰 내용", "네트워크 차단 후 신규 일기 저장 → 새 AI 답변 완료"],
        ["검증 범위", "단일 기기 1건 실측 관찰 · 다기기 지연시간 측정은 별도 과제"]
      ],
      evidence:
        "상단 상태 표시줄의 비행기 아이콘을 원본 그대로 보존했습니다. 저장된 기존 답변을 다시 띄운 화면이 아닙니다.",
      views: [
        {
          label: "비행기 모드 입력",
          src: "./assets/screenshots/11-offline-input.jpg",
          alt: "비행기 모드 상태에서 새 일기를 입력하는 화면"
        },
        {
          label: "오프라인 답변 완료",
          src: "./assets/screenshots/13-offline-response.jpg",
          alt: "비행기 모드 상태에서 로컬 Gemma 4 E2B 답변이 완료된 화면"
        }
      ]
    }
  ];

  const COTTON_MOODS = {
    calm: {
      mouth: "M119 143 Q130 150 141 143",
      brows: false,
      note: "차분 · 평소 일기를 기다리는 편안한 표정입니다."
    },
    happy: {
      mouth: "M117 140 Q130 155 143 140",
      brows: false,
      note: "기쁨 · 따뜻한 하루를 기록했을 때의 환한 표정입니다."
    },
    heavy: {
      mouth: "M120 148 Q130 142 140 148",
      brows: true,
      note: "무거움 · 마음이 지친 날 조용히 곁을 지키는 표정입니다."
    }
  };

  const SWATCHES = [
    { name: "Primary", cssVar: "--primary", light: "#7A4A2B", dark: "#D9AE85" },
    { name: "Accent", cssVar: "--accent", light: "#A34F38", dark: "#E0A08B" },
    { name: "Secondary", cssVar: "--secondary", light: "#5E6B52", dark: "#A9B99A" },
    { name: "Background", cssVar: "--bg", light: "#FBF6EC", dark: "#1C1917" },
    { name: "Surface", cssVar: "--surface", light: "#FFFDF8", dark: "#262220" },
    { name: "Ink", cssVar: "--ink-primary", light: "#3A322B", dark: "#F3EBDD" }
  ];

  /* === THEME === */
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeIconSun = document.getElementById("icon-sun");
  const themeIconMoon = document.getElementById("icon-moon");
  const themeModeLabel = document.getElementById("token-mode-label");

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem("somil-portfolio-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"
      );
      themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    }
    if (themeIconSun && themeIconMoon) {
      themeIconSun.style.display = theme === "dark" ? "block" : "none";
      themeIconMoon.style.display = theme === "dark" ? "none" : "block";
    }
    if (themeModeLabel) {
      themeModeLabel.textContent =
        theme === "dark" ? "현재 다크 토큰 표시 중 · 클릭해 복사" : "현재 라이트 토큰 표시 중 · 클릭해 복사";
    }
    renderSwatches(theme);
    if (persist) {
      try {
        localStorage.setItem("somil-portfolio-theme", theme);
      } catch (_) {}
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  /* === TOAST === */
  const toastEl = document.getElementById("copy-toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2000);
  }

  /* === SWATCHES === */
  const swatchGrid = document.getElementById("swatch-grid");

  function renderSwatches(theme) {
    if (!swatchGrid) return;
    swatchGrid.innerHTML = "";
    SWATCHES.forEach(function (item) {
      const hex = theme === "dark" ? item.dark : item.light;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn";
      btn.setAttribute("aria-label", item.name + " " + hex + " 복사");
      btn.innerHTML =
        '<span class="swatch-chip" style="background:' +
        hex +
        '"></span>' +
        '<span><span class="swatch-name">' +
        item.name +
        '</span><span class="swatch-hex">' +
        hex +
        "</span></span>";
      btn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hex).then(
            function () {
              showToast(item.name + " (" + hex + ") 복사했습니다");
            },
            function () {
              showToast(item.name + " · " + hex);
            }
          );
        } else {
          showToast(item.name + " · " + hex);
        }
      });
      swatchGrid.appendChild(btn);
    });
  }

  /* === WALKTHROUGH === */
  const chapterListEl = document.getElementById("chapter-list");
  const stageMetaEl = document.getElementById("stage-meta");
  const subviewTabsEl = document.getElementById("subview-tabs");
  const stageImgEl = document.getElementById("stage-img");
  const stageScreenBtn = document.getElementById("stage-screen-btn");
  const stageHeadingEl = document.getElementById("stage-heading");
  const stageBodyEl = document.getElementById("stage-body");
  const stagePointsEl = document.getElementById("stage-points");
  const stageEvidenceEl = document.getElementById("stage-evidence");

  let activeChapterIndex = 0;
  let activeViewIndex = 0;

  function renderChapterList() {
    if (!chapterListEl) return;
    chapterListEl.innerHTML = "";
    CHAPTERS.forEach(function (ch, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chapter-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === activeChapterIndex));
      btn.innerHTML =
        '<span class="chapter-idx">' +
        ch.index +
        "</span>" +
        '<span><span class="chapter-title">' +
        ch.title +
        '</span><span class="chapter-sub">' +
        ch.subtitle +
        "</span></span>";
      btn.addEventListener("click", function () {
        selectChapter(idx, 0);
      });
      chapterListEl.appendChild(btn);
    });
  }

  function selectChapter(chapterIdx, viewIdx) {
    activeChapterIndex = chapterIdx;
    activeViewIndex = viewIdx || 0;
    const ch = CHAPTERS[activeChapterIndex];
    const view = ch.views[activeViewIndex] || ch.views[0];

    if (chapterListEl) {
      const buttons = chapterListEl.querySelectorAll(".chapter-btn");
      buttons.forEach(function (b, i) {
        b.setAttribute("aria-selected", String(i === activeChapterIndex));
      });
    }

    if (stageMetaEl) {
      stageMetaEl.textContent = "Galaxy Note20 · " + ch.index + " / 0" + CHAPTERS.length;
    }

    if (subviewTabsEl) {
      if (ch.views.length > 1) {
        subviewTabsEl.hidden = false;
        subviewTabsEl.innerHTML = "";
        ch.views.forEach(function (v, vIdx) {
          const sb = document.createElement("button");
          sb.type = "button";
          sb.className = "subview-btn";
          sb.setAttribute("aria-pressed", String(vIdx === activeViewIndex));
          sb.textContent = v.label;
          sb.addEventListener("click", function () {
            selectChapter(activeChapterIndex, vIdx);
          });
          subviewTabsEl.appendChild(sb);
        });
      } else {
        subviewTabsEl.hidden = true;
        subviewTabsEl.innerHTML = "";
      }
    }

    if (stageImgEl) {
      stageImgEl.src = view.src;
      stageImgEl.alt = view.alt;
    }
    if (stageHeadingEl) stageHeadingEl.textContent = ch.heading;
    if (stageBodyEl) stageBodyEl.textContent = ch.body;
    if (stageEvidenceEl) stageEvidenceEl.textContent = ch.evidence;

    if (stagePointsEl) {
      stagePointsEl.innerHTML = "";
      ch.points.forEach(function (pair) {
        const li = document.createElement("li");
        li.innerHTML =
          '<span class="pt-k">' + pair[0] + '</span><span class="pt-v">' + pair[1] + "</span>";
        stagePointsEl.appendChild(li);
      });
    }
  }

  /* === LIGHTBOX === */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  if (stageScreenBtn) {
    stageScreenBtn.addEventListener("click", function () {
      const ch = CHAPTERS[activeChapterIndex];
      const view = ch.views[activeViewIndex] || ch.views[0];
      openLightbox(view.src, ch.title + " — " + view.alt);
    });
  }

  const heroZoomBtn = document.getElementById("hero-phone-zoom");
  if (heroZoomBtn) {
    heroZoomBtn.addEventListener("click", function () {
      openLightbox(
        "./assets/screenshots/01-home-top.jpg",
        "솜일기 홈 화면 — Galaxy Note20 실기기 촬영"
      );
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  /* === COTTON FRIEND MOOD EXPLORER === */
  const moodButtons = document.querySelectorAll("[data-mood]");
  const cottonMouth = document.getElementById("lab-cotton-mouth");
  const cottonBrows = document.getElementById("lab-cotton-brows");
  const cottonNote = document.getElementById("lab-cotton-note");

  moodButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const moodKey = btn.getAttribute("data-mood");
      const spec = COTTON_MOODS[moodKey];
      if (!spec) return;
      moodButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (cottonMouth) cottonMouth.setAttribute("d", spec.mouth);
      if (cottonBrows) cottonBrows.style.display = spec.brows ? "block" : "none";
      if (cottonNote) cottonNote.textContent = spec.note;
    });
  });

  /* === MOBILE MENU === */
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", function () {
      const open = mobileDrawer.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileDrawer.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* === INIT === */
  applyTheme(getInitialTheme(), false);
  renderChapterList();
  selectChapter(0, 0);
})();
