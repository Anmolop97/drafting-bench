// ==========================================================================
// UNIVERSAL DRAFTING WORKBENCH - UI CONTROLLERS & VIDEO PLAYER LOOP
// ==========================================================================

function renderCurrentMethod(p) {
  const gCalc = document.getElementById("g-calculations");
  const gAxes = document.getElementById("g-axes");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");

  if (!gAxes) return;

  if (gCalc) gCalc.innerHTML = "";
  gAxes.innerHTML = "";
  gConstruction.innerHTML = "";
  gProjectors.innerHTML = "";
  gCurve.innerHTML = "";
  gLabels.innerHTML = "";
  gDimensions.innerHTML = "";

  if (currentMethod === "sheet1_plain_q1") {
    solvePlainScaleQ1(p);
  } else if (currentMethod === "sheet1_plain_q2") {
    solvePlainScaleQ2(p);
  } else if (currentMethod === "sheet1_diag_q4") {
    solveDiagonalScaleQ4(p);
  } else if (currentMethod === "sheet1_diag_q5") {
    solveDiagonalScaleQ5(p);
  } else if (currentMethod === "sheet1_dynamic") {
    solveDynamicScale(p);
  } else if (currentMethod === "ellipse_concentric") {
    solveEllipseConcentric(p);
  } else if (currentMethod === "ellipse_oblong") {
    solveEllipseOblong(p);
  } else if (currentMethod === "parabola_tangent") {
    solveParabolaTangent(p);
  } else if (currentMethod === "parabola_rectangle") {
    solveParabolaRectangle(p);
  } else if (currentMethod === "hyperbola_rectangular") {
    solveHyperbolaRectangular(p);
  } else if (currentMethod === "conic_focus_directrix") {
    solveFocusDirectrix(p);
  }
}

function switchSheet(sheetNum) {
  const tabs = document.querySelectorAll(".sheet-tab");
  tabs.forEach(t => t.classList.toggle("active-sheet", t.dataset.sheet === String(sheetNum)));
  const tbSheetVal = document.getElementById("tb-sheet-val");
  const pillsWrap = document.querySelector(".sample-pills-wrap");
  const userProblemInput = document.getElementById("user-problem-input");

  if (String(sheetNum) === "1") {
    if (tbSheetVal) tbSheetVal.textContent = "SHEET 1 (SCALES)";
    if (pillsWrap) {
      pillsWrap.innerHTML = `
        <button class="sample-pill" data-problem="1. Draw a scale 1 cm = 1 m to read decimeters, to measure maximum distance of 6 m. Show on it a distance of 4 m and 6 dm.">S1-Q1: Plain Scale 6m (4m 6dm)</button>
        <button class="sample-pill" data-problem="2. In a map a 36 km distance is shown by a line 45 cm long. Calculate the R.F. and construct a plain scale to read kilometers and hectometers, for max 12 km. Show a distance of 8.3 km on it.">S1-Q2: Plain Scale 12km (8.3km)</button>
        <button class="sample-pill" data-problem="4. The distance between Delhi and Agra is 200 km. In a railway map it is represented by a line 5 cm long. Find its R.F. Draw a diagonal scale to show single km and maximum 600 km. Indicate 222 km, 336 km, 459 km, 569 km.">S1-Q4: Diagonal Scale 600km (Delhi-Agra)</button>
        <button class="sample-pill" data-problem="5. A rectangular plot of land of 1.28 hectares is represented on a map by a similar rectangle of 8 sq cm. Calculate RF of the scale. Draw a diagonal scale to read single meter. Show a distance of 438 m on it.">S1-Q5: Diagonal Scale 1.28ha (438m)</button>
      `;
    }
    if (userProblemInput) {
      userProblemInput.value = "1. Draw a scale 1 cm = 1 m to read decimeters, to measure maximum distance of 6 m. Show on it a distance of 4 m and 6 dm.";
      parseProblemText(userProblemInput.value, false);
    }
  } else {
    if (tbSheetVal) tbSheetVal.textContent = "SHEET 2 (ENG. CURVES)";
    if (pillsWrap) {
      pillsWrap.innerHTML = `
        <button class="sample-pill" data-problem="1. Draw an ellipse with major axis 130 mm and minor axis 80 mm using concentric circles method.">Q1: Ellipse 130×80 (Concentric)</button>
        <button class="sample-pill" data-problem="2. Draw ellipse by oblong method, having major and minor diameters 150 mm and 90 mm respectively.">Q2: Oblong 150×90 (Ellipse)</button>
        <button class="sample-pill" data-problem="3. Draw a parabola by tangent method whose base is 100mm and axis 40mm.">Q3: Tangent 100×40 (Parabola)</button>
        <button class="sample-pill" data-problem="4. A ball thrown in air attains 100 m height and covers horizontal distance of 150 m on ground. Draw the path of the ball.">Q4: Ball Path 150×100 m (Parabola)</button>
        <button class="sample-pill" data-problem="5. Construct a Hyperbola from a point Po which is 35 mm from X axis and 50 mm from Y axis. Draw normal and tangent at any point.">Q5: Hyperbola P₀(50,35) (Normal & Tangent)</button>
        <button class="sample-pill" data-problem="6. Construct an ellipse when distance of focus from directrix is 50 mm and eccentricity is 2/3.">Universal Conic (e=2/3)</button>
      `;
    }
    if (userProblemInput) {
      userProblemInput.value = "1. Draw an ellipse with major axis 130 mm and minor axis 80 mm using concentric circles method.";
      parseProblemText(userProblemInput.value, false);
    }
  }
}

function renderInputsArea() {
  const tbTitle = document.getElementById("tb-title");
  const dynamicInputsArea = document.getElementById("dynamic-inputs-area");
  if (!dynamicInputsArea) return;

  if (currentMethod === "sheet1_plain_q1") {
    if (tbTitle) tbTitle.textContent = "PLAIN SCALE (1 CM = 1 M, READ DECIMETERS)";
    dynamicInputsArea.innerHTML = `<div class="phase-card" style="margin-top:8px;"><div class="phase-text">R.F. = 1/100 | Length = 6 cm | Target = 4 m 6 dm</div></div>`;
  } else if (currentMethod === "sheet1_plain_q2") {
    if (tbTitle) tbTitle.textContent = "PLAIN SCALE (12 KM, READ KM & HECTOMETERS)";
    dynamicInputsArea.innerHTML = `<div class="phase-card" style="margin-top:8px;"><div class="phase-text">R.F. = 1/80,000 | Length = 15 cm | Target = 8 km 3 hm</div></div>`;
  } else if (currentMethod === "sheet1_diag_q4") {
    if (tbTitle) tbTitle.textContent = "DIAGONAL SCALE (DELHI-AGRA, MAX 600 KM)";
    dynamicInputsArea.innerHTML = `<div class="phase-card" style="margin-top:8px;"><div class="phase-text">R.F. = 1/40,00,000 | Length = 15 cm | 222, 336, 459, 569 km</div></div>`;
  } else if (currentMethod === "sheet1_diag_q5") {
    if (tbTitle) tbTitle.textContent = "DIAGONAL SCALE (LAND 1.28 HA = 8 SQ CM)";
    dynamicInputsArea.innerHTML = `<div class="phase-card" style="margin-top:8px;"><div class="phase-text">R.F. = 1/4000 | Length = 12.5 cm | Target = 438 m</div></div>`;
  } else if (currentMethod === "sheet1_dynamic" && state.dynScale) {
    const ds = state.dynScale;
    if (tbTitle) tbTitle.textContent = `${ds.type === "diagonal" ? "DIAGONAL" : "PLAIN"} SCALE (R.F. 1:${ds.rfDenom.toLocaleString()})`;
    dynamicInputsArea.innerHTML = `<div class="phase-card" style="margin-top:8px;"><div class="phase-text">R.F. = 1/${ds.rfDenom.toLocaleString()} | Length = ${ds.lengthCm.toFixed(1)} cm | ${ds.mainDivs} × ${ds.mainStep} ${ds.mainUnit}</div></div>`;
  } else if (currentMethod === "ellipse_concentric") {
    if (tbTitle) tbTitle.textContent = "ELLIPSE (CONCENTRIC CIRCLE METHOD)";
    dynamicInputsArea.innerHTML = `
      <div class="input-grid">
        <div class="input-field">
          <label>Major Axis (AB)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-major" value="${state.major}" min="40" max="250" step="5">
            <span class="unit-tag">mm</span>
          </div>
        </div>
        <div class="input-field">
          <label>Minor Axis (CD)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-minor" value="${state.minor}" min="20" max="180" step="5">
            <span class="unit-tag">mm</span>
          </div>
        </div>
      </div>
    `;
    attachInputListeners('inp-major', 'major', 'inp-minor', 'minor');
  } else if (currentMethod === "ellipse_oblong") {
    if (tbTitle) tbTitle.textContent = "ELLIPSE (OBLONG / RECTANGLE METHOD)";
    dynamicInputsArea.innerHTML = `
      <div class="input-grid">
        <div class="input-field">
          <label>Major Diameter (AB)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-major" value="${state.major}" min="40" max="250" step="5">
            <span class="unit-tag">mm</span>
          </div>
        </div>
        <div class="input-field">
          <label>Minor Diameter (CD)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-minor" value="${state.minor}" min="20" max="180" step="5">
            <span class="unit-tag">mm</span>
          </div>
        </div>
      </div>
    `;
    attachInputListeners('inp-major', 'major', 'inp-minor', 'minor');
  } else if (currentMethod === "parabola_tangent") {
    if (tbTitle) tbTitle.textContent = "PARABOLA (TANGENT / TRIANGLE METHOD)";
    dynamicInputsArea.innerHTML = `
      <div class="input-grid">
        <div class="input-field">
          <label>Base Span (AB)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-base" value="${state.base}" min="40" max="250" step="5">
            <span class="unit-tag">mm</span>
          </div>
        </div>
        <div class="input-field">
          <label>Axis Altitude (VO)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-height" value="${state.height}" min="20" max="180" step="5">
            <span class="unit-tag">mm</span>
          </div>
        </div>
      </div>
    `;
    attachInputListeners('inp-base', 'base', 'inp-height', 'height');
  } else if (currentMethod === "parabola_rectangle") {
    if (tbTitle) tbTitle.textContent = "PARABOLA - PROJECTILE MOTION (RECTANGLE METHOD)";
    dynamicInputsArea.innerHTML = `
      <div class="input-grid">
        <div class="input-field">
          <label>Horizontal Range (Span)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-span" value="${state.spanMeters}" min="20" max="500" step="10">
            <span class="unit-tag">m</span>
          </div>
        </div>
        <div class="input-field">
          <label>Max Altitude (Height)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-height-m" value="${state.heightMeters}" min="10" max="300" step="5">
            <span class="unit-tag">m</span>
          </div>
        </div>
      </div>
    `;
    attachInputListeners('inp-span', 'spanMeters', 'inp-height-m', 'heightMeters');
  } else if (currentMethod === "hyperbola_rectangular") {
    if (tbTitle) tbTitle.textContent = "RECTANGULAR HYPERBOLA (POINT P0 & ASYMPTOTES)";
    dynamicInputsArea.innerHTML = `
      <div class="input-grid">
        <div class="input-field">
          <label>P0 Dist from Y-Axis (x0)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-distx" value="${state.distX}" min="15" max="120" step="5">
            <span class="unit-tag">mm</span>
          </div>
        </div>
        <div class="input-field">
          <label>P0 Dist from X-Axis (y0)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-disty" value="${state.distY}" min="15" max="120" step="5">
            <span class="unit-tag">mm</span>
          </div>
        </div>
      </div>
    `;
    attachInputListeners('inp-distx', 'distX', 'inp-disty', 'distY');
  } else if (currentMethod === "conic_focus_directrix") {
    if (tbTitle) tbTitle.textContent = "CONIC (FOCUS-DIRECTRIX METHOD)";
    dynamicInputsArea.innerHTML = `
      <div class="input-grid">
        <div class="input-field">
          <label>Focus Dist (CF)</label>
          <div class="input-unit-wrap">
            <input type="number" id="inp-cf" value="${state.distCF}" min="20" max="120" step="5">
            <span class="unit-tag">mm</span>
          </div>
        </div>
        <div class="input-field">
          <label>Eccentricity (e)</label>
          <div class="input-unit-wrap">
            <input type="text" id="inp-ecc" value="${state.eccNumerator}/${state.eccDenominator}">
          </div>
        </div>
      </div>
    `;
    const cfInp = document.getElementById('inp-cf');
    if (cfInp) {
      cfInp.addEventListener('input', (e) => {
        state.distCF = parseFloat(e.target.value) || 50;
        renderCurrentMethod(progress);
      });
    }
    const eccInp = document.getElementById('inp-ecc');
    if (eccInp) {
      eccInp.addEventListener('input', (e) => {
        const parts = e.target.value.split('/');
        if (parts.length === 2) {
          state.eccNumerator = parseInt(parts[0]) || 2;
          state.eccDenominator = parseInt(parts[1]) || 3;
        }
        renderCurrentMethod(progress);
      });
    }
  }
}

function attachInputListeners(id1, key1, id2, key2) {
  const i1 = document.getElementById(id1);
  const i2 = document.getElementById(id2);
  if (i1) {
    i1.addEventListener('input', (e) => {
      state[key1] = parseFloat(e.target.value) || state[key1];
      renderCurrentMethod(progress);
    });
  }
  if (i2) {
    i2.addEventListener('input', (e) => {
      state[key2] = parseFloat(e.target.value) || state[key2];
      renderCurrentMethod(progress);
    });
  }
}

function updateVideoHUD(p, methodName, customTool = null, customText = null) {
  const drawingProgressSlider = document.getElementById("drawing-progress-slider");
  const progressPercent = document.getElementById("progress-percent");
  const videoTimeBadge = document.getElementById("video-time-badge");
  const currentStepTool = document.getElementById("current-step-tool");
  const currentStepText = document.getElementById("current-step-text");

  const effectiveDuration = 24000;

  if (drawingProgressSlider) drawingProgressSlider.value = Math.round(p * 1000);
  if (progressPercent) progressPercent.textContent = `${Math.round(p * 100)}%`;

  const currentSec = Math.floor((p * effectiveDuration) / 1000);
  const totalSec = Math.floor(effectiveDuration / 1000);
  if (videoTimeBadge) {
    videoTimeBadge.textContent = `00:${currentSec < 10 ? '0' : ''}${currentSec} / 00:${totalSec < 10 ? '0' : ''}${totalSec}`;
  }

  if (currentStepTool && currentStepText) {
    if (p === 0.0) {
      currentStepTool.textContent = "📐 Blank Drawing Sheet Ready";
      currentStepText.textContent = "Type or paste your problem statement above and click 'Generate & Draw Video' to begin.";
    } else if (customTool && customText) {
      currentStepTool.textContent = customTool;
      currentStepText.textContent = customText;
    } else if (p < 0.15) {
      currentStepTool.textContent = "📐 T-Square & Set-Square (2H Pencil)";
      currentStepText.textContent = `Phase 1: Establishing primary datum axes and reference datum for ${methodName}.`;
    } else if (p < 0.35) {
      currentStepTool.textContent = "🧭 Compass & Scales (2H Pencil)";
      currentStepText.textContent = `Phase 2: Constructing primary boundaries, auxiliary circles, or vertices.`;
    } else if (p < 0.70) {
      currentStepTool.textContent = "📐 30°-60° Set-Square & Drafter (2H Pencil)";
      currentStepText.textContent = `Phase 3: Projecting rays, tangents, or ordinate strikes to locate locus points.`;
    } else if (p < 0.88) {
      currentStepTool.textContent = "🖋️ French Curve (HB Pencil 0.5 mm)";
      currentStepText.textContent = `Phase 4: Tracing the continuous bold HB finished conic curve through all points.`;
    } else {
      currentStepTool.textContent = "📏 Ruler & 2H Pencil";
      currentStepText.textContent = `Phase 5: Adding standard ISO dimensions, line lengths, and arrowheads. Complete!`;
    }
  }
}

// Video Animation Loop
function animationLoop(timestamp) {
  if (!lastTimestamp) lastTimestamp = timestamp;
  const delta = timestamp - lastTimestamp;
  lastTimestamp = timestamp;

  if (isPlaying) {
    const effectiveDuration = 24000;
    const step = (delta / effectiveDuration) * playbackSpeed;
    progress += step;

    if (progress >= 1.0) {
      progress = 1.0;
      pauseVideoPlayback();
    }

    renderCurrentMethod(progress);
  }

  if (isPlaying) {
    animFrameId = requestAnimationFrame(animationLoop);
  }
}

function startVideoPlayback() {
  const btnTogglePlay = document.getElementById("btn-toggle-play");
  const playBtnIcon = document.getElementById("play-btn-icon");
  const playBtnText = document.getElementById("play-btn-text");

  if (progress >= 1.0) progress = 0.0;
  isPlaying = true;
  lastTimestamp = null;
  if (playBtnIcon) playBtnIcon.textContent = "⏸";
  if (playBtnText) playBtnText.textContent = "Pause";
  if (btnTogglePlay) btnTogglePlay.classList.add("btn-play-active");
  cancelAnimationFrame(animFrameId);
  animFrameId = requestAnimationFrame(animationLoop);
}

function pauseVideoPlayback() {
  const btnTogglePlay = document.getElementById("btn-toggle-play");
  const playBtnIcon = document.getElementById("play-btn-icon");
  const playBtnText = document.getElementById("play-btn-text");

  isPlaying = false;
  if (playBtnIcon) playBtnIcon.textContent = "▶";
  if (playBtnText) playBtnText.textContent = progress >= 1.0 ? "Replay Video" : "Resume";
  if (btnTogglePlay) btnTogglePlay.classList.remove("btn-play-active");
  cancelAnimationFrame(animFrameId);
}

// Pan & Zoom
function applyTransform() {
  const viewport = document.getElementById("sheet-viewport");
  const zoomVal = document.getElementById("zoom-val");
  if (viewport) {
    viewport.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
  }
  if (zoomVal) {
    zoomVal.textContent = `${Math.round(zoomLevel * 100)}%`;
  }
}

function fitSheetToViewport() {
  const canvasContainer = document.getElementById("canvas-container");
  if (!canvasContainer) return;
  const availW = canvasContainer.clientWidth - 12;
  const availH = canvasContainer.clientHeight - 12;
  const scaleW = availW / 1050;
  const scaleH = availH / 742;
  zoomLevel = Math.min(scaleW, scaleH);
  panX = 0;
  panY = 0;
  applyTransform();
}
