(() => {
  "use strict";

  // Screen 1 elements (Opening Rose-Petal Intro)
  const introScreen = document.getElementById("introScreen");
  const introVideo = document.getElementById("introVideo");
  const skipIntroBtn = document.getElementById("skipIntroBtn");
  const introFallback = document.getElementById("introFallback");
  const introFallbackText = document.getElementById("introFallbackText");
  const playIntroBtn = document.getElementById("playIntroBtn");

  // Screen 2 elements (Heart-Book Film)
  const secondScreen = document.getElementById("secondScreen");
  const secondVideo = document.getElementById("secondVideo");
  const skipSecondBtn = document.getElementById("skipSecondBtn");
  const secondFallback = document.getElementById("secondFallback");
  const secondFallbackText = document.getElementById("secondFallbackText");
  const playSecondBtn = document.getElementById("playSecondBtn");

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
  const albumMusic = document.getElementById("albumMusic");
  const albumMusicBtn = document.getElementById("albumMusicBtn");

  // Screen 4 elements (Dedicated Final Birthday Keepsake Card)
  const birthdayReveal = document.getElementById("birthdayReveal");
  const birthdayHeading = document.getElementById("birthdayHeading");
  const finaleAudio = document.getElementById("finaleAudio");
  const finaleAudioBtn = document.getElementById("finaleAudioBtn");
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
      src: "assets/photos/mural-portrait.jpeg",
      caption: "We stopped for the mural, and I came away with another picture of you.",
      alt: "Portrait smiling in a gray kurta beside the Periyar wall mural."
    },
    {
      type: "photo",
      src: "assets/photos/quiet-moment.jpeg",
      caption: "You were looking at your phone. I was saving this little moment with you.",
      alt: "Quiet candid moment together in white and gray outfits while looking at a phone."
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
      src: "assets/photos/theater-hoodie.jpeg",
      caption: "My favorite part of the movie was the seat beside you.",
      alt: "Close selfie together seated in a movie theater wearing a white graphic hoodie."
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
      src: "assets/photos/video-call.jpeg",
      caption: "Even through a screen, your smile made you feel right beside me.",
      alt: "Smiling on a video call, with a small inset of the other caller."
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

  let turnTimer = null;
  let currentView = "intro"; // "intro" | "second" | "photo-book" | "reveal"
  let currentItemIndex = 0; // Tracks first item index (0..ALBUM_ITEMS.length-1) of current book step
  let lastAlbumItemIndex = 0;
  let navTrail = ["intro"];
  let navPos = 0;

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

  function ensureVideoSoundOn(videoEl) {
    if (!videoEl) {
      return;
    }
    videoEl.defaultMuted = false;
    videoEl.muted = false;
    if (typeof videoEl.volume === "number" && videoEl.volume === 0) {
      videoEl.volume = 1;
    }
  }

  function clampItemIndex(index) {
    const parsed = typeof index === "number" && Number.isFinite(index) ? Math.trunc(index) : 0;
    return Math.max(0, Math.min(ALBUM_ITEMS.length - 1, parsed));
  }

  function makeHistoryState(stage, itemIndex = lastAlbumItemIndex) {
    return {
      k1: true,
      seq: navPos,
      stage,
      itemIndex: clampItemIndex(itemIndex)
    };
  }

  function pushHistoryStage(stage, itemIndex = lastAlbumItemIndex) {
    navPos += 1;
    navTrail = navTrail.slice(0, navPos);
    navTrail.push(stage);
    try {
      window.history.pushState(makeHistoryState(stage, itemIndex), "");
    } catch (_) {
      // Ignore if history API is unavailable
    }
  }

  function syncAlbumHistoryState() {
    lastAlbumItemIndex = clampItemIndex(currentItemIndex);
    const state = window.history.state;
    if (state && state.k1 && state.stage === "photo-book") {
      try {
        window.history.replaceState(makeHistoryState("photo-book", lastAlbumItemIndex), "");
      } catch (_) {
        // Ignore
      }
    }
  }

  function focusFallbackIfUnfocused(btn) {
    if (!btn || btn.hidden) {
      return;
    }
    const active = document.activeElement;
    if (!active || active === document.body || active === document.documentElement) {
      btn.focus({ preventScroll: true });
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

  function pauseIntroMedia(videoEl, resetTime = false) {
    if (!videoEl) {
      return;
    }
    try {
      videoEl.pause();
      if (resetTime && Number.isFinite(videoEl.currentTime) && videoEl.currentTime > 0) {
        videoEl.currentTime = 0;
      }
    } catch (_) {
      // Ignore media pause/seek errors when unready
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

  const AUDIO_PLAY_PATH = "M8 5v14l11-7z";
  const AUDIO_PAUSE_PATH = "M7 5h4v14H7zm6 0h4v14h-4z";

  function syncFinaleAudioUI() {
    if (!finaleAudioBtn) {
      return;
    }
    const isPlaying = Boolean(finaleAudio && !finaleAudio.paused && !finaleAudio.ended);
    finaleAudioBtn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    finaleAudioBtn.setAttribute(
      "aria-label",
      isPlaying ? "Pause birthday card audio" : "Play birthday card audio"
    );
    const label = finaleAudioBtn.querySelector(".finale-audio-label");
    if (label) {
      label.textContent = isPlaying ? "Pause Audio" : "Play Audio";
    }
    const iconPath = finaleAudioBtn.querySelector("path");
    if (iconPath) {
      iconPath.setAttribute("d", isPlaying ? AUDIO_PAUSE_PATH : AUDIO_PLAY_PATH);
    }
  }

  function stopFinaleAudio(resetTime = true) {
    if (!finaleAudio) {
      return;
    }
    try {
      finaleAudio.pause();
      if (resetTime && Number.isFinite(finaleAudio.currentTime) && finaleAudio.currentTime > 0) {
        finaleAudio.currentTime = 0;
      }
    } catch (_) {
      // Ignore audio pause/reset errors
    }
    syncFinaleAudioUI();
  }

  function playFinaleAudioOnce() {
    if (!finaleAudio) {
      return;
    }
    finaleAudio.loop = false;
    finaleAudio.muted = false;
    try {
      if (finaleAudio.ended) {
        finaleAudio.currentTime = 0;
      }
      const p = finaleAudio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (currentView !== "reveal") {
            stopFinaleAudio(true);
            return;
          }
          syncFinaleAudioUI();
        }).catch(() => {
          if (currentView !== "reveal") {
            stopFinaleAudio(true);
            return;
          }
          stopFinaleAudio(false);
        });
      } else {
        syncFinaleAudioUI();
      }
    } catch (_) {
      syncFinaleAudioUI();
    }
  }

  const MODIFIER_KEYS = new Set(["Shift", "Control", "Alt", "Meta", "CapsLock", "Escape"]);
  const GESTURE_EVENTS = ["pointerdown", "click", "keydown"];

  function isValidUserGestureEvent(event) {
    if (event && !event.isTrusted) {
      return false;
    }
    if (event && event.type === "pointerdown" && typeof event.button === "number" && event.button > 0) {
      return false;
    }
    if (event && event.type === "keydown" && MODIFIER_KEYS.has(event.key)) {
      return false;
    }
    return !navigator.userActivation || navigator.userActivation.isActive;
  }

  function setWindowGestureCapture(handler, enabled) {
    for (const evt of GESTURE_EVENTS) {
      if (enabled) {
        window.addEventListener(evt, handler, { capture: true, passive: true });
      } else {
        window.removeEventListener(evt, handler, { capture: true });
      }
    }
  }

  const ALBUM_MUSIC_VOLUME = 0.30;
  let albumMusicUserOff = false;
  let albumMusicStepIsVideo = false;
  let albumMusicRetryArmed = false;

  function syncAlbumMusicUI() {
    if (!albumMusicBtn) {
      return;
    }
    const isPlaying = Boolean(albumMusic && !albumMusic.paused && !albumMusic.ended);
    albumMusicBtn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    const label = albumMusicBtn.querySelector(".album-music-label");
    if (albumMusicStepIsVideo) {
      albumMusicBtn.setAttribute("aria-label", "Album music paused during video");
      if (label) {
        label.textContent = albumMusicUserOff ? "Music: Off" : "Music: Paused";
      }
      return;
    }
    albumMusicBtn.setAttribute(
      "aria-label",
      isPlaying ? "Music on, turn off album music" : "Music off, turn on album music"
    );
    if (label) {
      label.textContent = isPlaying ? "Music: On" : "Music: Off";
    }
  }

  function disarmAlbumMusicRetry() {
    if (!albumMusicRetryArmed) {
      return;
    }
    albumMusicRetryArmed = false;
    setWindowGestureCapture(onAlbumMusicRetryGesture, false);
  }

  function onAlbumMusicRetryGesture(event) {
    if (currentView !== "photo-book" || albumMusicStepIsVideo || albumMusicUserOff) {
      disarmAlbumMusicRetry();
      return;
    }
    if (!isValidUserGestureEvent(event)) {
      return;
    }
    disarmAlbumMusicRetry();
    if (event && event.target && albumMusicBtn && albumMusicBtn.contains(event.target)) {
      return;
    }
    syncAlbumMusicPlayback(false);
  }

  function armAlbumMusicRetry() {
    if (albumMusicRetryArmed) {
      return;
    }
    albumMusicRetryArmed = true;
    setWindowGestureCapture(onAlbumMusicRetryGesture, true);
  }

  function pauseAlbumMusic() {
    disarmAlbumMusicRetry();
    if (albumMusic) {
      try {
        albumMusic.pause();
      } catch (_) {
        // Ignore
      }
    }
    syncAlbumMusicUI();
  }

  function syncAlbumMusicPlayback(fromManualClick = false) {
    if (!albumMusic) {
      return;
    }
    if (currentView !== "photo-book" || albumMusicStepIsVideo || albumMusicUserOff) {
      pauseAlbumMusic();
      return;
    }
    if (isReducedMotion() && !fromManualClick) {
      pauseAlbumMusic();
      return;
    }

    albumMusic.loop = true;
    albumMusic.muted = false;
    albumMusic.volume = ALBUM_MUSIC_VOLUME;

    if (!albumMusic.paused) {
      disarmAlbumMusicRetry();
      syncAlbumMusicUI();
      return;
    }

    try {
      const p = albumMusic.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (currentView !== "photo-book" || albumMusicStepIsVideo || albumMusicUserOff) {
            pauseAlbumMusic();
            return;
          }
          disarmAlbumMusicRetry();
          syncAlbumMusicUI();
        }).catch(() => {
          syncAlbumMusicUI();
          if (
            currentView === "photo-book" &&
            !albumMusicStepIsVideo &&
            !albumMusicUserOff &&
            !isReducedMotion()
          ) {
            armAlbumMusicRetry();
          }
        });
      } else {
        syncAlbumMusicUI();
      }
    } catch (_) {
      syncAlbumMusicUI();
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
    pauseAlbumMusic();
    stopFinaleAudio(true);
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

    albumMusicStepIsVideo = Boolean(step.isVideo);

    if (step.isVideo && leftItem) {
      pauseAlbumMusic();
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

    syncAlbumMusicPlayback(false);
  }

  function stepAlbum(delta) {
    const single = isSinglePageMode();
    const steps = buildBookSteps(single);
    const stepIdx = findStepIndexForItem(steps, currentItemIndex);

    if (delta > 0 && stepIdx >= steps.length - 1) {
      advanceFromBookToCard();
      return;
    }

    const nextIdx = Math.max(0, Math.min(steps.length - 1, stepIdx + (delta > 0 ? 1 : -1)));
    if (nextIdx === stepIdx) {
      return;
    }
    stopAlbumVideo(!steps[nextIdx].isVideo);
    currentItemIndex = steps[nextIdx].leftIndex;
    lastAlbumItemIndex = currentItemIndex;
    syncAlbumHistoryState();
    renderAlbum(delta > 0 ? "next" : "prev");
  }

  function openPhotoBook(resetToFirst = true, restoredIndex = null) {
    currentView = "photo-book";
    document.body.dataset.view = currentView;
    pendingAudioRestore = false;
    disarmAudioRestore();
    pauseAllVideos();

    if (resetToFirst) {
      currentItemIndex = 0;
    } else if (typeof restoredIndex === "number") {
      currentItemIndex = clampItemIndex(restoredIndex);
    }
    lastAlbumItemIndex = clampItemIndex(currentItemIndex);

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
  const INTRO_STAGE_CONFIG = {
    intro: {
      screen: introScreen,
      otherScreen: secondScreen,
      video: introVideo,
      otherVideo: secondVideo,
      playBtn: playIntroBtn,
      showFallback: showFirstFallback,
      hideFallback: hideFirstFallback,
      hideOtherFallback: hideSecondFallback,
      reducedMsg: "Reduced motion is active. Tap Play Intro to watch, or skip ahead.",
      pausedMsg: "Intro film paused. Tap Play Intro to watch, or skip ahead.",
      blockedMsg: "Playback paused by browser policy. Tap Play Intro to watch."
    },
    second: {
      screen: secondScreen,
      otherScreen: introScreen,
      video: secondVideo,
      otherVideo: introVideo,
      playBtn: playSecondBtn,
      showFallback: showSecondFallback,
      hideFallback: hideSecondFallback,
      hideOtherFallback: hideFirstFallback,
      reducedMsg: "Reduced motion is active. Tap Play Film to watch, or skip to the photo book.",
      pausedMsg: "Second film paused. Tap Play Film to watch, or skip to the photo book.",
      blockedMsg: "Playback paused by browser policy. Tap Play Film to watch."
    }
  };

  let pendingAudioRestore = false;
  let audioRestoreArmed = false;

  function disarmAudioRestore() {
    if (!audioRestoreArmed) {
      return;
    }
    audioRestoreArmed = false;
    setWindowGestureCapture(restoreIntroAudioOnGesture, false);
  }

  function restoreIntroAudioOnGesture(event) {
    if (!pendingAudioRestore) {
      disarmAudioRestore();
      return;
    }
    if (!isValidUserGestureEvent(event)) {
      return;
    }

    pendingAudioRestore = false;
    disarmAudioRestore();

    ensureVideoSoundOn(introVideo);
    ensureVideoSoundOn(secondVideo);

    const activeVideo =
      currentView === "intro" ? introVideo : currentView === "second" ? secondVideo : null;
    if (activeVideo && activeVideo.paused && !isReducedMotion()) {
      try {
        const p = activeVideo.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            // Ignore if playback cannot resume yet
          });
        }
      } catch (_) {
        // Ignore
      }
    }
  }

  function armAudioRestore() {
    pendingAudioRestore = true;
    if (audioRestoreArmed) {
      return;
    }
    audioRestoreArmed = true;
    setWindowGestureCapture(restoreIntroAudioOnGesture, true);
  }

  function startIntroStage(stageName, { autoplay = true, resetTime = false, fromHistory = false, allowReducedMotionPlay = false } = {}) {
    const cfg = INTRO_STAGE_CONFIG[stageName];
    if (!cfg) {
      return;
    }

    currentView = stageName;
    document.body.dataset.view = currentView;

    pauseIntroMedia(cfg.otherVideo, false);
    stopAlbumVideo(true);
    pauseAlbumMusic();
    stopFinaleAudio(true);

    setScreenHidden(birthdayReveal, true);
    setScreenHidden(photoBookScreen, true);
    setScreenHidden(cfg.otherScreen, true);
    setScreenHidden(cfg.screen, false);

    cfg.hideOtherFallback();

    if (!cfg.video) {
      return;
    }

    ensureVideoSoundOn(cfg.video);
    cfg.video.autoplay = false;

    if (resetTime || cfg.video.ended) {
      pauseIntroMedia(cfg.video, true);
    }

    const blockedByReducedMotion = isReducedMotion() && !allowReducedMotionPlay;
    if (fromHistory || !autoplay || blockedByReducedMotion) {
      pendingAudioRestore = false;
      disarmAudioRestore();
      pauseIntroMedia(cfg.video, fromHistory);
      cfg.showFallback(blockedByReducedMotion ? cfg.reducedMsg : cfg.pausedMsg, true);
      if (fromHistory && cfg.playBtn) {
        focusFallbackIfUnfocused(cfg.playBtn);
      }
      return;
    }

    cfg.hideFallback();

    const showManualPlayFallback = () => {
      if (currentView !== stageName) {
        return;
      }
      pendingAudioRestore = false;
      disarmAudioRestore();
      ensureVideoSoundOn(cfg.video);
      pauseIntroMedia(cfg.video, false);
      cfg.showFallback(cfg.blockedMsg, true);
      focusFallbackIfUnfocused(cfg.playBtn);
    };

    const tryMutedFallback = () => {
      if (currentView !== stageName) {
        return;
      }
      if (isReducedMotion() && !allowReducedMotionPlay) {
        showManualPlayFallback();
        return;
      }
      cfg.video.muted = true;
      armAudioRestore();
      try {
        const pm = cfg.video.play();
        if (pm && typeof pm.then === "function") {
          pm.then(() => {
            if (currentView !== stageName) {
              return;
            }
            cfg.hideFallback();
          }).catch(showManualPlayFallback);
        }
      } catch (_) {
        showManualPlayFallback();
      }
    };

    try {
      const p = cfg.video.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (currentView !== stageName) {
            return;
          }
          if (!cfg.video.muted) {
            pendingAudioRestore = false;
            disarmAudioRestore();
          }
          cfg.hideFallback();
        }).catch(tryMutedFallback);
      }
    } catch (_) {
      tryMutedFallback();
    }
  }

  function startFirstFilm(options = {}) {
    startIntroStage("intro", options);
  }

  function startSecondFilm(options = {}) {
    startIntroStage("second", { resetTime: true, ...options });
  }

  function advanceFromFirstToSecond() {
    if (currentView !== "intro") {
      return;
    }
    pauseIntroMedia(introVideo, false);
    pushHistoryStage("second", lastAlbumItemIndex);
    startSecondFilm({
      autoplay: !isReducedMotion(),
      resetTime: true,
      fromHistory: false
    });
  }

  function advanceFromSecondToBook() {
    if (currentView !== "second") {
      return;
    }
    pauseIntroMedia(secondVideo, false);
    currentItemIndex = 0;
    lastAlbumItemIndex = 0;
    pushHistoryStage("photo-book", 0);
    openPhotoBook(true);
  }

  function advanceFromBookToCard() {
    syncAlbumHistoryState();
    stopAlbumVideo(true);
    pushHistoryStage("reveal", lastAlbumItemIndex);
    revealBirthdayApp(true);
  }

  function goBackToFilmFromAlbum() {
    syncAlbumHistoryState();
    stopAlbumVideo(true);
    if (navPos > 0 && navTrail[navPos - 1] === "second") {
      window.history.back();
      return;
    }
    pushHistoryStage("second", lastAlbumItemIndex);
    startSecondFilm({
      autoplay: false,
      resetTime: true,
      fromHistory: true
    });
  }

  function revealBirthdayApp(focusHeading = true, { autoplayAudio = true } = {}) {
    currentView = "reveal";
    document.body.dataset.view = currentView;
    pendingAudioRestore = false;
    disarmAudioRestore();
    pauseAllVideos();

    setScreenHidden(introScreen, true);
    setScreenHidden(secondScreen, true);
    setScreenHidden(photoBookScreen, true);
    setScreenHidden(birthdayReveal, false);

    syncMotionUI();

    if (focusHeading && birthdayHeading) {
      birthdayHeading.focus({ preventScroll: true });
    }

    if (autoplayAudio) {
      playFinaleAudioOnce();
    } else {
      syncFinaleAudioUI();
    }
  }

  function replayAllFromStart() {
    currentItemIndex = 0;
    lastAlbumItemIndex = 0;
    pauseIntroMedia(introVideo, true);
    pauseIntroMedia(secondVideo, true);
    stopAlbumVideo(true);
    stopFinaleAudio(true);
    pushHistoryStage("intro", 0);
    startFirstFilm({
      autoplay: !isReducedMotion(),
      resetTime: true,
      fromHistory: false
    });
  }

  function applyHistoryState(state, { initialLoad = false } = {}) {
    if (!state || !state.k1 || typeof state.stage !== "string") {
      navPos = 0;
      startFirstFilm({
        autoplay: initialLoad && !isReducedMotion(),
        resetTime: !initialLoad,
        fromHistory: !initialLoad
      });
      return;
    }

    if (typeof state.seq === "number") {
      navPos = Math.max(0, state.seq);
      navTrail[navPos] = state.stage;
    }

    if (typeof state.itemIndex === "number") {
      lastAlbumItemIndex = clampItemIndex(state.itemIndex);
    }

    switch (state.stage) {
      case "intro":
        startFirstFilm({
          autoplay: initialLoad && !isReducedMotion(),
          resetTime: !initialLoad,
          fromHistory: !initialLoad
        });
        break;
      case "second":
        startSecondFilm({
          autoplay: false,
          resetTime: true,
          fromHistory: true
        });
        break;
      case "photo-book":
        openPhotoBook(false, lastAlbumItemIndex);
        break;
      case "reveal":
        revealBirthdayApp(true);
        break;
      default:
        startFirstFilm({
          autoplay: false,
          resetTime: true,
          fromHistory: true
        });
        break;
    }
  }

  function initHistoryAndStart() {
    const existing = window.history.state;
    if (existing && existing.k1 && typeof existing.stage === "string") {
      applyHistoryState(existing, { initialLoad: true });
      return;
    }
    navPos = 0;
    navTrail = ["intro"];
    try {
      window.history.replaceState(makeHistoryState("intro", 0), "");
    } catch (_) {
      // Ignore if history API is unavailable
    }
    startFirstFilm({
      autoplay: !isReducedMotion(),
      resetTime: false,
      fromHistory: false
    });
  }

  function syncMotionUI() {
    const reduced = isReducedMotion();

    if (reduced) {
      document.body.dataset.motionState = "reduced";
      if (currentView === "intro" && introVideo && !introVideo.paused) {
        pauseIntroMedia(introVideo, false);
        showFirstFallback(
          "Reduced motion is active. Tap Play Intro to watch, or skip ahead.",
          true
        );
      }
      if (currentView === "second" && secondVideo && !secondVideo.paused) {
        pauseIntroMedia(secondVideo, false);
        showSecondFallback(
          "Reduced motion is active. Tap Play Film to watch, or skip to the photo book.",
          true
        );
      }
      if (currentView === "photo-book" && albumMusic && !albumMusic.paused) {
        pauseAlbumMusic();
      }
      return;
    }

    document.body.dataset.motionState = "playing";
  }

  // Screen 1 Events
  if (introVideo) {
    introVideo.addEventListener("ended", () => {
      advanceFromFirstToSecond();
    });

    introVideo.addEventListener("error", () => {
      showFirstFallback(
        "Could not load the intro film. Select Skip Intro to continue.",
        false
      );
    });

    introVideo.addEventListener("playing", () => {
      hideFirstFallback();
    });
  }

  if (skipIntroBtn) {
    skipIntroBtn.addEventListener("click", () => {
      advanceFromFirstToSecond();
    });
  }

  if (playIntroBtn) {
    playIntroBtn.addEventListener("click", () => {
      pendingAudioRestore = false;
      disarmAudioRestore();
      startFirstFilm({
        autoplay: true,
        resetTime: introVideo ? introVideo.ended : false,
        fromHistory: false,
        allowReducedMotionPlay: true
      });
    });
  }

  // Screen 2 Events
  if (secondVideo) {
    secondVideo.addEventListener("ended", () => {
      advanceFromSecondToBook();
    });

    secondVideo.addEventListener("error", () => {
      showSecondFallback(
        "Could not load the second film. Select Skip to Book to open the photo album.",
        false
      );
    });

    secondVideo.addEventListener("playing", () => {
      hideSecondFallback();
    });
  }

  if (skipSecondBtn) {
    skipSecondBtn.addEventListener("click", () => {
      advanceFromSecondToBook();
    });
  }

  if (playSecondBtn) {
    playSecondBtn.addEventListener("click", () => {
      pendingAudioRestore = false;
      disarmAudioRestore();
      startSecondFilm({
        autoplay: true,
        resetTime: secondVideo ? secondVideo.ended : false,
        fromHistory: false,
        allowReducedMotionPlay: true
      });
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
      advanceFromBookToCard();
    });
  }

  if (albumBackBookBtn) {
    albumBackBookBtn.addEventListener("click", () => {
      goBackToFilmFromAlbum();
    });
  }

  if (albumMusic) {
    albumMusic.addEventListener("play", syncAlbumMusicUI);
    albumMusic.addEventListener("playing", syncAlbumMusicUI);
    albumMusic.addEventListener("pause", syncAlbumMusicUI);
    albumMusic.addEventListener("ended", syncAlbumMusicUI);
  }

  if (albumVideo) {
    albumVideo.addEventListener("play", pauseAlbumMusic);
  }

  if (albumMusicBtn) {
    albumMusicBtn.addEventListener("click", () => {
      if (albumMusicStepIsVideo) {
        albumMusicUserOff = !albumMusicUserOff;
        pauseAlbumMusic();
        return;
      }
      if (albumMusic && !albumMusic.paused) {
        albumMusicUserOff = true;
        pauseAlbumMusic();
      } else {
        albumMusicUserOff = false;
        syncAlbumMusicPlayback(true);
      }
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
  if (finaleAudio) {
    finaleAudio.addEventListener("play", syncFinaleAudioUI);
    finaleAudio.addEventListener("playing", syncFinaleAudioUI);
    finaleAudio.addEventListener("pause", syncFinaleAudioUI);
    finaleAudio.addEventListener("ended", syncFinaleAudioUI);
  }

  if (finaleAudioBtn) {
    finaleAudioBtn.addEventListener("click", () => {
      if (!finaleAudio) {
        return;
      }
      if (finaleAudio.paused || finaleAudio.ended) {
        playFinaleAudioOnce();
      } else {
        finaleAudio.pause();
        syncFinaleAudioUI();
      }
    });
  }

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", replayAllFromStart);
  }

  // Native Browser / Trackpad Swipe History Navigation
  window.addEventListener("popstate", (event) => {
    applyHistoryState(event.state, { initialLoad: false });
  });

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", syncMotionUI);
  } else if (typeof reducedMotionQuery.addListener === "function") {
    reducedMotionQuery.addListener(syncMotionUI);
  }

  syncMotionUI();
  initHistoryAndStart();
})();
