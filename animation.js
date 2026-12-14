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
  const albumVideo = document.getElementById("albumVideo");
  const leftCaption = document.getElementById("leftCaption");
  const leftPageNum = document.getElementById("leftPageNum");
  const albumPageRight = document.getElementById("albumPageRight");
  const rightPhoto = document.getElementById("rightPhoto");
  const rightCaption = document.getElementById("rightCaption");
  const albumEndleaf = document.getElementById("albumEndleaf");
  const rightPageNum = document.getElementById("rightPageNum");
  const prevPageBtn = document.getElementById("prevPageBtn");
  const nextPageBtn = document.getElementById("nextPageBtn");
  const albumBirthdayBtn = document.getElementById("albumBirthdayBtn");
  const albumBackBookBtn = document.getElementById("albumBackBookBtn");

  // Screen 4 elements (Dedicated Final Birthday Keepsake Card)
  const birthdayReveal = document.getElementById("birthdayReveal");
  const birthdayHeading = document.getElementById("birthdayHeading");
  const replayIntroBtn = document.getElementById("replayIntroBtn");

  // Exact 25 unique photos + 1 closing cake video in attachment order
  const ALBUM_ITEMS = [
    {
      type: "photo",
      src: "assets/photos/photo-01.jpeg",
      caption: "The fountains put on a show. I was looking at you.",
      alt: "Couple smiling in front of colorful lit water fountains at night"
    },
    {
      type: "photo",
      src: "assets/photos/photo-02.jpeg",
      caption: "One night, a hundred colors, and the two of us.",
      alt: "Couple standing side by side with illuminated fountains glowing behind them"
    },
    {
      type: "photo",
      src: "assets/photos/photo-03.jpeg",
      caption: "Diwali looked good on us.",
      alt: "Couple smiling beneath warm golden festive lights"
    },
    {
      type: "photo",
      src: "assets/photos/photo-04.jpeg",
      caption: "A room full of reflections, and I’d still find you first.",
      alt: "Couple standing together inside a bright geometric mirror room"
    },
    {
      type: "photo",
      src: "assets/photos/photo-05.jpeg",
      caption: "Even the mirrors wanted another photo of us.",
      alt: "Another angle of the couple inside the illuminated mirror room"
    },
    {
      type: "photo",
      src: "assets/photos/photo-06.jpeg",
      caption: "The best part of going anywhere was going with you.",
      alt: "Couple taking a selfie together under a bright vaulted walkway"
    },
    {
      type: "photo",
      src: "assets/photos/photo-07.jpeg",
      caption: "We took another one. I’m glad we did.",
      alt: "Couple posing warmly in front of festive golden fairy lights"
    },
    {
      type: "photo",
      src: "assets/photos/photo-08.jpeg",
      caption: "Your smile outshone every light in the room.",
      alt: "Smiling selfie beside warm sparkling celebration lights"
    },
    {
      type: "photo",
      src: "assets/photos/photo-09.jpeg",
      caption: "The silly faces are the ones worth keeping.",
      alt: "Couple sharing a playful candid moment seated indoors"
    },
    {
      type: "photo",
      src: "assets/photos/photo-10.jpeg",
      caption: "If I could turn back to one ordinary moment, I’d pick this one.",
      alt: "Close candid indoor selfie of the couple smiling together"
    },
    {
      type: "photo",
      src: "assets/photos/photo-11.jpeg",
      caption: "Every birthday morning feels sweeter when the day begins side by side.",
      alt: "Couple taking an outdoor birthday walk selfie beside yellow arches"
    },
    {
      type: "photo",
      src: "assets/photos/photo-12.jpeg",
      caption: "Two bright smiles making an ordinary walk feel unforgettable.",
      alt: "Playful close selfie smiling under an arched ceiling"
    },
    {
      type: "photo",
      src: "assets/photos/photo-13.jpeg",
      caption: "Under golden arches—nowhere I’d rather wander than with you.",
      alt: "Full corridor selfie beneath warm yellow architectural arches"
    },
    {
      type: "photo",
      src: "assets/photos/photo-14.jpeg",
      caption: "Settling into our booth just before the birthday magic began.",
      alt: "Couple seated together in a cozy cafe booth"
    },
    {
      type: "photo",
      src: "assets/photos/photo-15.jpeg",
      caption: "Home warmth, gentle smiles, and a portrait worth keeping forever.",
      alt: "Warm indoor portrait together at home in turquoise embroidered kurta"
    },
    {
      type: "photo",
      src: "assets/photos/photo-16.jpeg",
      caption: "That radiant turquoise smile lights up every corner of the room.",
      alt: "Smiling solo portrait in turquoise attire"
    },
    {
      type: "photo",
      src: "assets/photos/photo-17.jpeg",
      caption: "Poised, glowing, and effortlessly beautiful on your special day.",
      alt: "Calm portrait pose wearing glasses and turquoise kurta"
    },
    {
      type: "photo",
      src: "assets/photos/photo-18.jpeg",
      caption: "Cascading fairy lights glowing over an emerald celebration wall.",
      alt: "Lush green celebration wall draped with warm glowing string lights"
    },
    {
      type: "photo",
      src: "assets/photos/photo-19.jpeg",
      caption: "The glowing Happy Birthday sign and blossoms waiting just for you.",
      alt: "Warm white neon Happy Birthday sign surrounded by greenery and pink flowers"
    },
    {
      type: "photo",
      src: "assets/photos/photo-20.jpeg",
      caption: "Two glowing candles, pink blossoms, and your brightest birthday smile.",
      alt: "Standing portrait beside the lit birthday cake and glowing neon Happy Birthday sign"
    },
    {
      type: "photo",
      src: "assets/photos/photo-21.jpeg",
      caption: "Violet fairy lights overhead and our birthday cake finally on the table.",
      alt: "Couple selfie beside the marble table and lit birthday cake under purple lights"
    },
    {
      type: "photo",
      src: "assets/photos/photo-22.jpeg",
      caption: "Held close in the glow of your sign—nothing beats this moment.",
      alt: "Couple embracing warmly in front of the glowing Happy Birthday neon sign"
    },
    {
      type: "photo",
      src: "assets/photos/photo-23.jpeg",
      caption: "‘Happy Birthday SOULMATE’ written right across the chocolate plaque.",
      alt: "Top-down closeup of the birthday cake with lit candles and Happy Birthday SOULMATE plaque"
    },
    {
      type: "photo",
      src: "assets/photos/photo-24.jpeg",
      caption: "Holding the Soulmate plaque beside the first golden slices of cake.",
      alt: "Close view holding the chocolate Happy Birthday SOULMATE plaque beside sliced cake"
    },
    {
      type: "photo",
      src: "assets/photos/photo-25.jpeg",
      caption: "First sweet bite of birthday cake—worth every second of waiting.",
      alt: "Loving bite of birthday cake shared beside the illuminated greenery wall"
    },
    {
      type: "video",
      src: "assets/gift-opening.mp4",
      caption: "Unwrapping your birthday gift together—every smile made it unforgettable.",
      alt: "Video of opening your birthday gift together"
    },
    {
      type: "video",
      src: "assets/cake-cutting.mp4",
      caption: "Cutting the cake together and sharing the sweetest moment on film.",
      alt: "Video of cutting the birthday cake and sharing cake together"
    }
  ];

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const singlePageQuery = window.matchMedia("(max-width: 780px)");

  let isMuted = true;
  let turnTimer = null;
  let currentView = "intro"; // "intro" | "intro1-gate" | "second" | "book-entry" | "photo-book" | "reveal"
  let currentItemIndex = 0; // Tracks first item index (0..ALBUM_ITEMS.length-1) of current book step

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

  function stopAlbumVideo(unload = false) {
    if (!albumVideo) {
      return;
    }
    try {
      albumVideo.pause();
      if (Number.isFinite(albumVideo.currentTime) && albumVideo.currentTime > 0) {
        albumVideo.currentTime = 0;
      }
      if (unload && albumVideo.hasAttribute("src")) {
        albumVideo.removeAttribute("src");
        albumVideo.load();
      }
    } catch (_) {
      // Ignore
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
    stopAlbumVideo(true);
  }

  // =========================================================
  // Hardcover Photo Book Rendering & Page Turns
  // =========================================================
  function buildBookSteps(single) {
    if (single) {
      return ALBUM_ITEMS.map((item, index) => ({
        isVideo: item.type === "video",
        leftIndex: index,
        rightIndex: null
      }));
    }

    const steps = [];
    let i = 0;
    while (i < ALBUM_ITEMS.length) {
      if (ALBUM_ITEMS[i].type === "video") {
        steps.push({ isVideo: true, leftIndex: i, rightIndex: null });
        i += 1;
      } else {
        const nextIsPhoto =
          i + 1 < ALBUM_ITEMS.length && ALBUM_ITEMS[i + 1].type !== "video";
        steps.push({
          isVideo: false,
          leftIndex: i,
          rightIndex: nextIsPhoto ? i + 1 : null
        });
        i += nextIsPhoto ? 2 : 1;
      }
    }
    return steps;
  }

  function findStepIndexForItem(steps, itemIndex) {
    const found = steps.findIndex(
      (step) => step.leftIndex === itemIndex || step.rightIndex === itemIndex
    );
    return found >= 0 ? found : 0;
  }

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
    const steps = buildBookSteps(single);
    const boundedItem = Math.max(0, Math.min(ALBUM_ITEMS.length - 1, currentItemIndex));
    const stepIdx = findStepIndexForItem(steps, boundedItem);
    const step = steps[stepIdx];
    currentItemIndex = step.leftIndex;

    const leftItem = ALBUM_ITEMS[step.leftIndex];
    const rightItem = step.rightIndex !== null ? ALBUM_ITEMS[step.rightIndex] : null;

    if (bookSpread) {
      bookSpread.classList.toggle("is-video-step", step.isVideo);
    }

    if (step.isVideo && leftItem) {
      if (leftPhoto) {
        leftPhoto.hidden = true;
      }
      if (albumVideo) {
        if (albumVideo.getAttribute("src") !== leftItem.src) {
          stopAlbumVideo(false);
          albumVideo.src = leftItem.src;
          albumVideo.load();
        }
        albumVideo.autoplay = false;
        albumVideo.setAttribute("aria-label", leftItem.alt);
        albumVideo.setAttribute("aria-describedby", "leftCaption");
        albumVideo.hidden = false;
      }
    } else {
      stopAlbumVideo(true);
      if (albumVideo) {
        albumVideo.hidden = true;
      }
      if (leftPhoto && leftItem) {
        leftPhoto.hidden = false;
        leftPhoto.src = leftItem.src;
        leftPhoto.alt = leftItem.alt;
      }
    }

    if (leftCaption && leftItem) {
      leftCaption.textContent = leftItem.caption;
    }
    if (leftPageNum) {
      leftPageNum.textContent = String(step.leftIndex + 1);
    }

    if (albumPageRight) {
      const showEndleaf = !single && !step.isVideo && !rightItem;
      albumPageRight.classList.toggle("is-endleaf", showEndleaf);
      if (albumEndleaf) {
        albumEndleaf.hidden = !showEndleaf;
      }
      if (rightPhoto) {
        if (rightItem) {
          rightPhoto.hidden = false;
          rightPhoto.src = rightItem.src;
          rightPhoto.alt = rightItem.alt;
        } else {
          rightPhoto.hidden = true;
          rightPhoto.removeAttribute("src");
          rightPhoto.alt = "";
        }
      }
      if (rightCaption) {
        rightCaption.textContent = rightItem ? rightItem.caption : "";
      }
      if (rightPageNum) {
        rightPageNum.textContent = rightItem ? String(step.rightIndex + 1) : "";
        rightPageNum.hidden = !rightItem;
      }
    }

    if (albumProgress) {
      const unit = single ? "Page" : "Spread";
      albumProgress.textContent = `${unit} ${stepIdx + 1} of ${steps.length}`;
    }
    if (prevPageBtn) {
      prevPageBtn.disabled = stepIdx === 0;
    }
    syncAlbumNextAction(stepIdx >= steps.length - 1);

    if (direction) {
      triggerPageTurnAnimation(direction);
    }
  }

  function stepAlbum(delta) {
    const single = isSinglePageMode();
    const steps = buildBookSteps(single);
    const stepIdx = findStepIndexForItem(steps, currentItemIndex);

    if (delta > 0 && stepIdx >= steps.length - 1) {
      stopAlbumVideo(true);
      revealBirthdayApp(true);
      return;
    }

    const nextIdx = Math.max(0, Math.min(steps.length - 1, stepIdx + (delta > 0 ? 1 : -1)));
    if (nextIdx === stepIdx) {
      return;
    }
    stopAlbumVideo(!steps[nextIdx].isVideo);
    currentItemIndex = steps[nextIdx].leftIndex;
    renderAlbum(delta > 0 ? "next" : "prev");
  }

  function openPhotoBook(resetToFirst = true) {
    currentView = "photo-book";
    document.body.dataset.view = currentView;
    pauseAllVideos();

    if (resetToFirst) {
      currentItemIndex = 0;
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
    stopAlbumVideo(true);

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
    if (
      currentView !== "photo-book" ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.target === albumVideo
    ) {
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
