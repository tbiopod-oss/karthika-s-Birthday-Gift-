(() => {
  "use strict";

  // Screen 1 elements (Opening Rose-Petal Intro)
  const introScreen = document.getElementById("introScreen");
  const introVideo = document.getElementById("introVideo");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const skipIntroBtn = document.getElementById("skipIntroBtn");
  const firstContinueGate = document.getElementById("firstContinueGate");
  const continueToSecondBtn = document.getElementById("continueToSecondBtn");
  const replayFirstBtn = document.getElementById("replayFirstBtn");
  const introFallback = document.getElementById("introFallback");
  const introFallbackText = document.getElementById("introFallbackText");
  const playIntroBtn = document.getElementById("playIntroBtn");
  const fallbackSkipBtn = document.getElementById("fallbackSkipBtn");

  // Screen 2 elements (Heart-Book Film -> Held Open Blank Book)
  const secondScreen = document.getElementById("secondScreen");
  const secondVideo = document.getElementById("secondVideo");
  const bookEndStill = document.getElementById("bookEndStill");
  const secondSoundToggleBtn = document.getElementById("secondSoundToggleBtn");
  const skipSecondBtn = document.getElementById("skipSecondBtn");
  const bookEntryGate = document.getElementById("bookEntryGate");
  const openPhotoBookBtn = document.getElementById("openPhotoBookBtn");
  const openBirthdayCardBtn = document.getElementById("openBirthdayCardBtn");
  const replaySecondBtn = document.getElementById("replaySecondBtn");
  const secondFallback = document.getElementById("secondFallback");
  const secondFallbackText = document.getElementById("secondFallbackText");
  const playSecondBtn = document.getElementById("playSecondBtn");
  const secondFallbackSkipBtn = document.getElementById("secondFallbackSkipBtn");

  // Screen 3 elements (Interactive Hardcover Photo Album)
  const photoBookScreen = document.getElementById("photoBookScreen");
  const albumHeading = document.getElementById("albumHeading");
  const albumProgress = document.getElementById("albumProgress");
  const bookSpread = document.getElementById("bookSpread");
  const leftPhoto = document.getElementById("leftPhoto");
  const leftCaption = document.getElementById("leftCaption");
  const leftPageNum = document.getElementById("leftPageNum");
  const rightPhoto = document.getElementById("rightPhoto");
  const rightCaption = document.getElementById("rightCaption");
  const rightPageNum = document.getElementById("rightPageNum");
  const prevPageBtn = document.getElementById("prevPageBtn");
  const nextPageBtn = document.getElementById("nextPageBtn");
  const albumBirthdayBtn = document.getElementById("albumBirthdayBtn");
  const albumBackBookBtn = document.getElementById("albumBackBookBtn");

  // Screen 4 elements (Dedicated Final Birthday Keepsake Card)
  const birthdayReveal = document.getElementById("birthdayReveal");
  const birthdayHeading = document.getElementById("birthdayHeading");
  const replayIntroBtn = document.getElementById("replayIntroBtn");

  // Exact 10 photos in attachment order with requested handwritten captions
  const ALBUM_PAGES = [
    {
      src: "assets/photos/photo-01.jpeg",
      caption: "The fountains put on a show. I was looking at you.",
      alt: "Couple smiling in front of colorful lit water fountains at night"
    },
    {
      src: "assets/photos/photo-02.jpeg",
      caption: "One night, a hundred colors, and the two of us.",
      alt: "Couple standing side by side with illuminated fountains glowing behind them"
    },
    {
      src: "assets/photos/photo-03.jpeg",
      caption: "Diwali looked good on us.",
      alt: "Couple smiling beneath warm golden festive lights"
    },
    {
      src: "assets/photos/photo-04.jpeg",
      caption: "A room full of reflections, and I’d still find you first.",
      alt: "Couple standing together inside a bright geometric mirror room"
    },
    {
      src: "assets/photos/photo-05.jpeg",
      caption: "Even the mirrors wanted another photo of us.",
      alt: "Another angle of the couple inside the illuminated mirror room"
    },
    {
      src: "assets/photos/photo-06.jpeg",
      caption: "The best part of going anywhere was going with you.",
      alt: "Couple taking a selfie together under a bright vaulted walkway"
    },
    {
      src: "assets/photos/photo-07.jpeg",
      caption: "We took another one. I’m glad we did.",
      alt: "Couple posing warmly in front of festive golden fairy lights"
    },
    {
      src: "assets/photos/photo-08.jpeg",
      caption: "Your smile outshone every light in the room.",
      alt: "Smiling selfie beside warm sparkling celebration lights"
    },
    {
      src: "assets/photos/photo-09.jpeg",
      caption: "The silly faces are the ones worth keeping.",
      alt: "Couple sharing a playful candid moment seated indoors"
    },
    {
      src: "assets/photos/photo-10.jpeg",
      caption: "If I could turn back to one ordinary moment, I’d pick this one.",
      alt: "Close candid indoor selfie of the couple smiling together"
    }
  ];

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const singlePageQuery = window.matchMedia("(max-width: 780px)");

  let isMuted = true;
  let turnTimer = null;
  let currentView = "intro"; // "intro" | "intro1-gate" | "second" | "book-entry" | "photo-book" | "reveal"
  let currentPhotoIndex = 0; // Tracks active left/single page index (0..9)

  const MUTED_PATH = "M11 5L6 9H2v6h4l5 4V5zm4.5 3.5l5 7m0-7l-5 7";
  const UNMUTED_PATH = "M11 5L6 9H2v6h4l5 4V5zm4.5 3.5a5 5 0 0 1 0 7m3-9.5a8.5 8.5 0 0 1 0 12";

  function isReducedMotion() {
    return reducedMotionQuery.matches;
  }

  function isSinglePageMode() {
    return singlePageQuery.matches;
  }

  function setScreenHidden(el, hidden) {
    if (!el) {
      return;
    }
    el.hidden = hidden;
    el.setAttribute("aria-hidden", hidden ? "true" : "false");
  }

  function syncSoundUI() {
    if (introVideo) {
      introVideo.muted = isMuted;
    }
    if (secondVideo) {
      secondVideo.muted = isMuted;
    }

    const buttons = [soundToggleBtn, secondSoundToggleBtn];
    for (const btn of buttons) {
      if (!btn) {
        continue;
      }
      btn.setAttribute("aria-pressed", isMuted ? "false" : "true");
      const label = btn.querySelector(".sound-label");
      if (label) {
        label.textContent = isMuted ? "Unmute Sound" : "Mute Sound";
      }
      const iconPath = btn.querySelector("path");
      if (iconPath) {
        iconPath.setAttribute("d", isMuted ? MUTED_PATH : UNMUTED_PATH);
      }
    }
  }

  function showFirstFallback(message, allowRetry = true) {
    if (!introFallback) {
      return;
    }
    if (introFallbackText && message) {
      introFallbackText.textContent = message;
    }
    if (playIntroBtn) {
      playIntroBtn.hidden = !allowRetry;
    }
    introFallback.hidden = false;
  }

  function hideFirstFallback() {
    if (introFallback) {
      introFallback.hidden = true;
    }
  }

  function showSecondFallback(message, allowRetry = true) {
    if (!secondFallback) {
      return;
    }
    if (secondFallbackText && message) {
      secondFallbackText.textContent = message;
    }
    if (playSecondBtn) {
      playSecondBtn.hidden = !allowRetry;
    }
    secondFallback.hidden = false;
  }

  function hideSecondFallback() {
    if (secondFallback) {
      secondFallback.hidden = true;
    }
  }

  function seekToLastFrame(videoEl) {
    if (!videoEl) {
      return;
    }
    try {
      videoEl.pause();
      if (Number.isFinite(videoEl.duration) && videoEl.duration > 0.1) {
        videoEl.currentTime = Math.max(0, videoEl.duration - 0.04);
      }
    } catch (_) {
      // Ignore seek errors when metadata is unavailable
    }
  }

  function pauseAllVideos() {
    if (introVideo) {
      try {
        introVideo.pause();
      } catch (_) {
        // Ignore
      }
    }
    if (secondVideo) {
      try {
        secondVideo.pause();
      } catch (_) {
        // Ignore
      }
    }
  }

  // =========================================================
  // Hardcover Photo Book Rendering & Page Turns
  // =========================================================
  function triggerPageTurnAnimation(direction) {
    if (!bookSpread || isReducedMotion() || !direction) {
      return;
    }
    if (turnTimer !== null) {
      window.clearTimeout(turnTimer);
      turnTimer = null;
    }
    bookSpread.classList.remove("is-turning-next", "is-turning-prev");
    void bookSpread.offsetWidth;
    bookSpread.classList.add(direction === "next" ? "is-turning-next" : "is-turning-prev");
    turnTimer = window.setTimeout(() => {
      bookSpread.classList.remove("is-turning-next", "is-turning-prev");
      turnTimer = null;
    }, 430);
  }

  function syncAlbumNextAction(isLast) {
    if (nextPageBtn) {
      nextPageBtn.disabled = false;
      nextPageBtn.classList.toggle("btn-primary", isLast);
      nextPageBtn.classList.toggle("btn-secondary", !isLast);
      nextPageBtn.classList.toggle("is-finale-next", isLast);
      if (isLast) {
        nextPageBtn.innerHTML = "Open Birthday Card &rarr;";
        nextPageBtn.setAttribute("aria-label", "Open Birthday Card");
      } else {
        nextPageBtn.innerHTML = "Next &rarr;";
        nextPageBtn.setAttribute("aria-label", isSinglePageMode() ? "Next page" : "Next spread");
      }
    }
    if (albumBirthdayBtn) {
      albumBirthdayBtn.hidden = isLast;
    }
  }

  function renderAlbum(direction = null) {
    const single = isSinglePageMode();

    if (single) {
      currentPhotoIndex = Math.max(0, Math.min(ALBUM_PAGES.length - 1, currentPhotoIndex));
      const item = ALBUM_PAGES[currentPhotoIndex];
      if (leftPhoto) {
        leftPhoto.src = item.src;
        leftPhoto.alt = item.alt;
      }
      if (leftCaption) {
        leftCaption.textContent = item.caption;
      }
      if (leftPageNum) {
        leftPageNum.textContent = String(currentPhotoIndex + 1);
      }
      if (albumProgress) {
        albumProgress.textContent = `Page ${currentPhotoIndex + 1} of ${ALBUM_PAGES.length}`;
      }
      if (prevPageBtn) {
        prevPageBtn.disabled = currentPhotoIndex === 0;
      }
      syncAlbumNextAction(currentPhotoIndex >= ALBUM_PAGES.length - 1);
    } else {
      // Snap to even spread index (0, 2, 4, 6, 8) so two full photos display per spread
      const spreadIdx = Math.floor(Math.max(0, Math.min(ALBUM_PAGES.length - 1, currentPhotoIndex)) / 2);
      currentPhotoIndex = spreadIdx * 2;
      const totalSpreads = Math.ceil(ALBUM_PAGES.length / 2);

      const leftItem = ALBUM_PAGES[currentPhotoIndex];
      const rightItem = ALBUM_PAGES[currentPhotoIndex + 1];

      if (leftPhoto && leftItem) {
        leftPhoto.src = leftItem.src;
        leftPhoto.alt = leftItem.alt;
      }
      if (leftCaption && leftItem) {
        leftCaption.textContent = leftItem.caption;
      }
      if (leftPageNum) {
        leftPageNum.textContent = String(currentPhotoIndex + 1);
      }

      if (rightPhoto && rightItem) {
        rightPhoto.src = rightItem.src;
        rightPhoto.alt = rightItem.alt;
      }
      if (rightCaption && rightItem) {
        rightCaption.textContent = rightItem.caption;
      }
      if (rightPageNum) {
        rightPageNum.textContent = String(currentPhotoIndex + 2);
      }

      if (albumProgress) {
        albumProgress.textContent = `Spread ${spreadIdx + 1} of ${totalSpreads}`;
      }
      if (prevPageBtn) {
        prevPageBtn.disabled = spreadIdx === 0;
      }
      syncAlbumNextAction(spreadIdx >= totalSpreads - 1);
    }

    if (direction) {
      triggerPageTurnAnimation(direction);
    }
  }

  function stepAlbum(delta) {
    const single = isSinglePageMode();
    const step = single ? 1 : 2;
    const maxStart = single ? ALBUM_PAGES.length - 1 : (Math.ceil(ALBUM_PAGES.length / 2) - 1) * 2;
    const base = single ? currentPhotoIndex : Math.floor(currentPhotoIndex / 2) * 2;
    if (delta > 0 && base >= maxStart) {
      revealBirthdayApp(true);
      return;
    }
    const target = Math.max(0, Math.min(maxStart, base + delta * step));
    if (target === base) {
      return;
    }
    currentPhotoIndex = target;
    renderAlbum(delta > 0 ? "next" : "prev");
  }

  function openPhotoBook(resetToFirst = true) {
    currentView = "photo-book";
    document.body.dataset.view = currentView;
    pauseAllVideos();

    if (resetToFirst) {
      currentPhotoIndex = 0;
    }

    setScreenHidden(introScreen, true);
    setScreenHidden(secondScreen, true);
    setScreenHidden(birthdayReveal, true);
    setScreenHidden(photoBookScreen, false);

    renderAlbum(null);

    if (albumHeading) {
      albumHeading.focus({ preventScroll: true });
    }
  }

  // =========================================================
  // Film 1, Film 2 & Birthday Card Navigation
  // =========================================================
  function showFirstContinueGate(holdFinalFrame = true) {
    if (currentView !== "intro") {
      return;
    }
    currentView = "intro1-gate";
    document.body.dataset.view = currentView;

    if (holdFinalFrame && introVideo && !introVideo.ended) {
      seekToLastFrame(introVideo);
    } else if (introVideo) {
      try {
        introVideo.pause();
      } catch (_) {
        // Ignore
      }
    }

    hideFirstFallback();
    if (skipIntroBtn) {
      skipIntroBtn.hidden = true;
    }
    if (firstContinueGate) {
      firstContinueGate.hidden = false;
    }
    if (continueToSecondBtn) {
      continueToSecondBtn.focus({ preventScroll: true });
    }
  }

  function startFirstFilm(explicitUserAction = false) {
    currentView = "intro";
    document.body.dataset.view = currentView;

    if (secondVideo) {
      try {
        secondVideo.pause();
      } catch (_) {
        // Ignore
      }
    }

    setScreenHidden(birthdayReveal, true);
    setScreenHidden(photoBookScreen, true);
    setScreenHidden(secondScreen, true);
    setScreenHidden(introScreen, false);

    if (firstContinueGate) {
      firstContinueGate.hidden = true;
    }
    if (skipIntroBtn) {
      skipIntroBtn.hidden = false;
    }
    if (bookEndStill) {
      bookEndStill.hidden = true;
    }
    if (bookEntryGate) {
      bookEntryGate.hidden = true;
    }
    if (skipSecondBtn) {
      skipSecondBtn.hidden = false;
    }
    hideSecondFallback();
    syncSoundUI();

    if (!introVideo) {
      return;
    }

    if (isReducedMotion() && !explicitUserAction) {
      introVideo.removeAttribute("autoplay");
      try {
        introVideo.pause();
      } catch (_) {
        // Ignore
      }
      showFirstFallback(
        "Reduced motion is active. Watch the film on demand or continue ahead.",
        true
      );
      return;
    }

    hideFirstFallback();
    try {
      const p = introVideo.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          showFirstFallback(
            "Playback paused by browser policy. Tap Play Intro or continue ahead.",
            true
          );
        });
      }
    } catch (_) {
      showFirstFallback(
        "Playback paused by browser policy. Tap Play Intro or continue ahead.",
        true
      );
    }
  }

  function startSecondFilm(explicitUserAction = false) {
    currentView = "second";
    document.body.dataset.view = currentView;

    if (introVideo) {
      try {
        introVideo.pause();
      } catch (_) {
        // Ignore
      }
    }

    setScreenHidden(introScreen, true);
    setScreenHidden(photoBookScreen, true);
    setScreenHidden(birthdayReveal, true);
    setScreenHidden(secondScreen, false);

    if (bookEndStill) {
      bookEndStill.hidden = true;
    }
    if (bookEntryGate) {
      bookEntryGate.hidden = true;
    }
    if (skipSecondBtn) {
      skipSecondBtn.hidden = false;
    }
    hideSecondFallback();
    syncSoundUI();

    if (!secondVideo) {
      return;
    }

    if (isReducedMotion() && !explicitUserAction) {
      try {
        secondVideo.pause();
      } catch (_) {
        // Ignore
      }
      showSecondFallback(
        "Reduced motion is active. Press Play Film to watch, or view the open keepsake book.",
        true
      );
      if (secondFallbackSkipBtn) {
        secondFallbackSkipBtn.focus({ preventScroll: true });
      }
      return;
    }

    try {
      if (explicitUserAction && secondVideo.currentTime > 0 && secondVideo.ended) {
        secondVideo.currentTime = 0;
      }
      const p = secondVideo.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          showSecondFallback(
            "Playback paused by browser policy. Tap Play Film or view the open keepsake book.",
            true
          );
        });
      }
    } catch (_) {
      showSecondFallback(
        "Playback paused by browser policy. Tap Play Film or view the open keepsake book.",
        true
      );
    }
  }

  function enterBookEntryGate(useStillImage = false) {
    currentView = "book-entry";
    document.body.dataset.view = currentView;

    setScreenHidden(introScreen, true);
    setScreenHidden(photoBookScreen, true);
    setScreenHidden(birthdayReveal, true);
    setScreenHidden(secondScreen, false);

    hideSecondFallback();
    if (skipSecondBtn) {
      skipSecondBtn.hidden = true;
    }

    if (secondVideo) {
      if (useStillImage || secondVideo.error || secondVideo.readyState < 1) {
        try {
          secondVideo.pause();
        } catch (_) {
          // Ignore
        }
        if (bookEndStill) {
          bookEndStill.hidden = false;
        }
      } else if (!secondVideo.ended) {
        seekToLastFrame(secondVideo);
        if (bookEndStill) {
          bookEndStill.hidden = false;
        }
      } else {
        try {
          secondVideo.pause();
        } catch (_) {
          // Ignore
        }
      }
    } else if (bookEndStill) {
      bookEndStill.hidden = false;
    }

    if (bookEntryGate) {
      bookEntryGate.hidden = false;
    }
    if (openPhotoBookBtn) {
      openPhotoBookBtn.focus({ preventScroll: true });
    }
  }

  function revealBirthdayApp(focusHeading = true) {
    currentView = "reveal";
    document.body.dataset.view = currentView;
    pauseAllVideos();

    setScreenHidden(introScreen, true);
    setScreenHidden(secondScreen, true);
    setScreenHidden(photoBookScreen, true);
    setScreenHidden(birthdayReveal, false);

    syncMotionUI();

    if (focusHeading && birthdayHeading) {
      birthdayHeading.focus({ preventScroll: true });
    }
  }

  function replayAllFromStart() {
    if (introVideo) {
      try {
        introVideo.currentTime = 0;
      } catch (_) {
        // Ignore
      }
    }
    if (secondVideo) {
      try {
        secondVideo.currentTime = 0;
      } catch (_) {
        // Ignore
      }
    }
    startFirstFilm(!isReducedMotion());
  }

  function syncMotionUI() {
    const reduced = isReducedMotion();

    if (reduced) {
      document.body.dataset.motionState = "reduced";
      if (currentView === "intro" && introVideo && !introVideo.paused) {
        introVideo.pause();
        showFirstFallback(
          "Reduced motion is active. Watch the film on demand or continue ahead.",
          true
        );
      }
      if (currentView === "second" && secondVideo && !secondVideo.paused) {
        secondVideo.pause();
        showSecondFallback(
          "Reduced motion is active. Press Play Film to watch, or view the open keepsake book.",
          true
        );
      }
      return;
    }

    document.body.dataset.motionState = "playing";
  }

  // Screen 1 Events
  if (introVideo) {
    introVideo.addEventListener("ended", () => {
      showFirstContinueGate(false);
    });

    introVideo.addEventListener("error", () => {
      showFirstFallback(
        "Could not load the intro film. Continue to the next chapter.",
        false
      );
    });

    introVideo.addEventListener("playing", () => {
      hideFirstFallback();
    });
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      isMuted = !isMuted;
      syncSoundUI();
    });
  }

  if (skipIntroBtn) {
    skipIntroBtn.addEventListener("click", () => {
      showFirstContinueGate(true);
    });
  }

  if (fallbackSkipBtn) {
    fallbackSkipBtn.addEventListener("click", () => {
      showFirstContinueGate(true);
    });
  }

  if (playIntroBtn) {
    playIntroBtn.addEventListener("click", () => {
      startFirstFilm(true);
    });
  }

  if (continueToSecondBtn) {
    continueToSecondBtn.addEventListener("click", () => {
      startSecondFilm(!isReducedMotion());
    });
  }

  if (replayFirstBtn && introVideo) {
    replayFirstBtn.addEventListener("click", () => {
      try {
        introVideo.currentTime = 0;
      } catch (_) {
        // Ignore
      }
      startFirstFilm(true);
    });
  }

  // Screen 2 Events
  if (secondVideo) {
    secondVideo.addEventListener("ended", () => {
      enterBookEntryGate(false);
    });

    secondVideo.addEventListener("error", () => {
      showSecondFallback(
        "Could not load the second film. You can still view the open keepsake book.",
        false
      );
    });

    secondVideo.addEventListener("playing", () => {
      hideSecondFallback();
      if (bookEndStill) {
        bookEndStill.hidden = true;
      }
    });
  }

  if (secondSoundToggleBtn) {
    secondSoundToggleBtn.addEventListener("click", () => {
      isMuted = !isMuted;
      syncSoundUI();
    });
  }

  if (skipSecondBtn) {
    skipSecondBtn.addEventListener("click", () => {
      enterBookEntryGate(true);
    });
  }

  if (secondFallbackSkipBtn) {
    secondFallbackSkipBtn.addEventListener("click", () => {
      enterBookEntryGate(true);
    });
  }

  if (playSecondBtn && secondVideo) {
    playSecondBtn.addEventListener("click", () => {
      if (secondVideo.ended) {
        try {
          secondVideo.currentTime = 0;
        } catch (_) {
          // Ignore
        }
      }
      startSecondFilm(true);
    });
  }

  if (replaySecondBtn && secondVideo) {
    replaySecondBtn.addEventListener("click", () => {
      try {
        secondVideo.currentTime = 0;
      } catch (_) {
        // Ignore
      }
      startSecondFilm(true);
    });
  }

  if (openPhotoBookBtn) {
    openPhotoBookBtn.addEventListener("click", () => {
      openPhotoBook(true);
    });
  }

  if (openBirthdayCardBtn) {
    openBirthdayCardBtn.addEventListener("click", () => {
      revealBirthdayApp(true);
    });
  }

  // Screen 3 (Photo Book) Events
  if (prevPageBtn) {
    prevPageBtn.addEventListener("click", () => {
      stepAlbum(-1);
    });
  }

  if (nextPageBtn) {
    nextPageBtn.addEventListener("click", () => {
      stepAlbum(1);
    });
  }

  if (albumBirthdayBtn) {
    albumBirthdayBtn.addEventListener("click", () => {
      revealBirthdayApp(true);
    });
  }

  if (albumBackBookBtn) {
    albumBackBookBtn.addEventListener("click", () => {
      enterBookEntryGate(true);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (currentView !== "photo-book" || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepAlbum(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepAlbum(-1);
    }
  });

  if (typeof singlePageQuery.addEventListener === "function") {
    singlePageQuery.addEventListener("change", () => {
      if (currentView === "photo-book") {
        renderAlbum(null);
      }
    });
  }

  // Screen 4 (Birthday Card) Events
  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", replayAllFromStart);
  }

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", syncMotionUI);
  } else if (typeof reducedMotionQuery.addListener === "function") {
    reducedMotionQuery.addListener(syncMotionUI);
  }

  syncSoundUI();
  syncMotionUI();
  startFirstFilm(false);
})();
