// ==========================================================================
// UNIVERSAL DRAFTING WORKBENCH - MAIN APPLICATION BOOTSTRAP
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const userProblemInput = document.getElementById("user-problem-input");
  const samplePills = document.querySelectorAll(".sample-pill");
  const btnParseProblem = document.getElementById("btn-parse-problem");
  const activeMethodSelect = document.getElementById("active-method-select");

  const btnTogglePlay = document.getElementById("btn-toggle-play");
  const btnRestart = document.getElementById("btn-restart");
  const btnStepPrev = document.getElementById("btn-step-prev");
  const btnStepNext = document.getElementById("btn-step-next");
  const drawingProgressSlider = document.getElementById("drawing-progress-slider");
  const speedButtons = document.querySelectorAll(".btn-speed");

  const canvasContainer = document.getElementById("canvas-container");
  const btnZoomIn = document.getElementById("zoom-in");
  const btnZoomOut = document.getElementById("zoom-out");
  const btnZoomFit = document.getElementById("zoom-fit");
  const btnZoomReset = document.getElementById("zoom-reset");
  const coordReadout = document.getElementById("coord-readout");

  // 1. Sheet Switcher & Method Select Handler
  document.querySelectorAll(".sheet-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      switchSheet(tab.dataset.sheet);
    });
  });

  if (activeMethodSelect) {
    activeMethodSelect.addEventListener("change", (e) => {
      currentMethod = e.target.value;
      if (currentMethod === "sheet1_plain_q1") {
        userProblemInput.value = "1. Draw a scale 1 cm = 1 m to read decimeters, to measure maximum distance of 6 m. Show on it a distance of 4 m and 6 dm.";
      } else if (currentMethod === "sheet1_plain_q2") {
        userProblemInput.value = "2. In a map a 36 km distance is shown by a line 45 cm long. Calculate the R.F. and construct a plain scale to read kilometers and hectometers, for max 12 km. Show a distance of 8.3 km on it.";
      } else if (currentMethod === "sheet1_diag_q4") {
        userProblemInput.value = "4. The distance between Delhi and Agra is 200 km. In a railway map it is represented by a line 5 cm long. Find its R.F. Draw a diagonal scale to show single km and maximum 600 km. Indicate 222 km, 336 km, 459 km, 569 km.";
      } else if (currentMethod === "sheet1_diag_q5") {
        userProblemInput.value = "5. A rectangular plot of land of 1.28 hectares is represented on a map by a similar rectangle of 8 sq cm. Calculate RF of the scale. Draw a diagonal scale to read single meter. Show a distance of 438 m on it.";
      } else if (currentMethod === "ellipse_concentric") {
        userProblemInput.value = "1. Draw an ellipse with major axis 130 mm and minor axis 80 mm using concentric circles method.";
      } else if (currentMethod === "ellipse_oblong") {
        userProblemInput.value = "2. Draw ellipse by oblong method, having major and minor diameters 150 mm and 90 mm respectively.";
      } else if (currentMethod === "parabola_tangent") {
        userProblemInput.value = "3. Draw a parabola by tangent method whose base is 100mm and axis 40mm.";
      } else if (currentMethod === "parabola_rectangle") {
        userProblemInput.value = "4. A ball thrown in air attains 100 m height and covers horizontal distance of 150 m on ground. Draw the path of the ball.";
      } else if (currentMethod === "hyperbola_rectangular") {
        userProblemInput.value = "5. Construct a Hyperbola from a point Po which is 35 mm from X axis and 50 mm from Y axis. Draw normal and tangent at any point.";
      } else if (currentMethod === "conic_focus_directrix") {
        userProblemInput.value = "6. Construct an ellipse when distance of focus from directrix is 50 mm and eccentricity is 2/3.";
      }
      parseProblemText(userProblemInput.value, false);
    });
  }

  // 2. Quick Suggestion Pills (delegated so Sheet 1/2 switching stays wired)
  const pillsContainer = document.querySelector(".sample-pills-wrap");
  if (pillsContainer) {
    pillsContainer.addEventListener("click", (e) => {
      const pill = e.target.closest(".sample-pill");
      if (!pill) return;
      userProblemInput.value = pill.dataset.problem;
      parseProblemText(pill.dataset.problem, false);
    });
  }

  // 3. Generate & Draw Video Button
  if (btnParseProblem) {
    btnParseProblem.addEventListener("click", () => {
      parseProblemText(userProblemInput.value, true);
    });
  }

  // 4. Video Player Controls
  if (btnTogglePlay) {
    btnTogglePlay.addEventListener("click", () => {
      if (isPlaying) {
        pauseVideoPlayback();
      } else {
        if (!userProblemInput.value.trim()) {
          userProblemInput.value = "1. Draw an ellipse with major axis 130 mm and minor axis 80 mm using concentric circles method.";
          parseProblemText(userProblemInput.value, true);
        } else {
          startVideoPlayback();
        }
      }
    });
  }

  if (btnRestart) {
    btnRestart.addEventListener("click", () => {
      progress = 0.0;
      startVideoPlayback();
    });
  }

  if (btnStepPrev) {
    btnStepPrev.addEventListener("click", () => {
      pauseVideoPlayback();
      progress = Math.max(0, Math.floor((progress - 0.01) / 0.15) * 0.15);
      renderCurrentMethod(progress);
    });
  }

  if (btnStepNext) {
    btnStepNext.addEventListener("click", () => {
      pauseVideoPlayback();
      progress = Math.min(1.0, Math.ceil((progress + 0.01) / 0.15) * 0.15);
      renderCurrentMethod(progress);
    });
  }

  if (drawingProgressSlider) {
    drawingProgressSlider.addEventListener("input", (e) => {
      pauseVideoPlayback();
      progress = parseInt(e.target.value) / 1000;
      renderCurrentMethod(progress);
    });
  }

  speedButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      speedButtons.forEach(b => b.classList.remove("active-speed"));
      btn.classList.add("active-speed");
      playbackSpeed = parseFloat(btn.dataset.speed);
    });
  });

  // 5. Canvas HUD & Pan/Zoom
  if (btnZoomIn) {
    btnZoomIn.addEventListener("click", () => {
      zoomLevel = Math.min(3.0, zoomLevel + 0.15);
      applyTransform();
    });
  }

  if (btnZoomOut) {
    btnZoomOut.addEventListener("click", () => {
      zoomLevel = Math.max(0.25, zoomLevel - 0.15);
      applyTransform();
    });
  }

  if (btnZoomFit) {
    btnZoomFit.addEventListener("click", () => {
      fitSheetToViewport();
    });
  }

  if (btnZoomReset) {
    btnZoomReset.addEventListener("click", () => {
      zoomLevel = 1.0;
      panX = 0;
      panY = 0;
      applyTransform();
    });
  }

  // Mouse drag panning
  if (canvasContainer) {
    const sheetViewport = document.getElementById("sheet-viewport");
    const setInteracting = (active) => {
      if (sheetViewport) sheetViewport.classList.toggle("is-interacting", active);
    };

    canvasContainer.addEventListener("mousedown", (e) => {
      if (e.target.closest('.canvas-hud') || e.target.closest('button')) return;
      isPanning = true;
      setInteracting(true);
      startX = e.clientX - panX;
      startY = e.clientY - panY;
      canvasContainer.style.cursor = "grabbing";
    });

    window.addEventListener("mousemove", (e) => {
      if (isPanning) {
        panX = e.clientX - startX;
        panY = e.clientY - startY;
        applyTransform();
      }

      // Read coordinate in mm relative to sheet center (510, 345)
      if (coordReadout) {
        const svg = document.getElementById("drawing-svg");
        if (svg) {
          const rect = svg.getBoundingClientRect();
          const scale = rect.width / 1050;
          const svgX = (e.clientX - rect.left) / scale;
          const svgY = (e.clientY - rect.top) / scale;
          const mmX = (svgX - 510) / (MM_TO_PX * state.scale);
          const mmY = -(svgY - 345) / (MM_TO_PX * state.scale);
          coordReadout.textContent = `X: ${mmX.toFixed(1)} mm | Y: ${mmY.toFixed(1)} mm`;
        }
      }
    });

    window.addEventListener("mouseup", () => {
      isPanning = false;
      setInteracting(false);
      if (canvasContainer) canvasContainer.style.cursor = "default";
    });

    canvasContainer.addEventListener("wheel", (e) => {
      e.preventDefault();
      const zoomDelta = e.deltaY > 0 ? -0.08 : 0.08;
      zoomLevel = Math.max(0.25, Math.min(3.5, zoomLevel + zoomDelta));
      applyTransform();
    }, { passive: false });

    // Mobile Touch Pan, 2-Finger Pinch-to-Zoom & Double-Tap Fit/1:1
    let touchPinchDist = null;
    let lastTapTime = 0;
    canvasContainer.addEventListener("touchstart", (e) => {
      if (e.target.closest('.canvas-hud') || e.target.closest('button')) return;
      if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapTime < 280) {
          lastTapTime = 0;
          if (Math.abs(zoomLevel - 1.0) < 0.08) {
            fitSheetToViewport();
          } else {
            zoomLevel = 1.0;
            panX = 0;
            panY = 0;
            applyTransform();
          }
          return;
        }
        lastTapTime = now;
        isPanning = true;
        touchPinchDist = null;
        setInteracting(true);
        startX = e.touches[0].clientX - panX;
        startY = e.touches[0].clientY - panY;
      } else if (e.touches.length === 2) {
        isPanning = false;
        setInteracting(true);
        touchPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    }, { passive: true });

    canvasContainer.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1 && isPanning) {
        e.preventDefault();
        panX = e.touches[0].clientX - startX;
        panY = e.touches[0].clientY - startY;
        applyTransform();
      } else if (e.touches.length === 2 && touchPinchDist) {
        e.preventDefault();
        const newDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const ratio = newDist / touchPinchDist;
        zoomLevel = Math.max(0.25, Math.min(3.5, zoomLevel * ratio));
        touchPinchDist = newDist;
        applyTransform();
      }
    }, { passive: false });

    canvasContainer.addEventListener("touchend", (e) => {
      if (e.touches.length === 0) {
        isPanning = false;
        touchPinchDist = null;
        setInteracting(false);
      }
    });
  }

  // Window Resize (ignore mobile URL-bar height changes) & Orientation Change
  let lastViewportWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth !== lastViewportWidth) {
      lastViewportWidth = window.innerWidth;
      fitSheetToViewport();
    }
  });
  window.addEventListener("orientationchange", () => {
    setTimeout(fitSheetToViewport, 150);
  });

  // Initial Load
  if (typeof initQuestionOcr === "function") initQuestionOcr();
  fitSheetToViewport();
  parseProblemText(userProblemInput.value, false);
});
