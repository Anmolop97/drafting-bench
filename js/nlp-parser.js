// ==========================================================================
// UNIVERSAL DRAFTING WORKBENCH - OFFLINE NATURAL LANGUAGE PROBLEM PARSER
// ==========================================================================

function parseProblemText(text, autoPlay = false) {
  const userProblemInput = document.getElementById("user-problem-input");
  const sheetProblemText = document.getElementById("sheet-problem-text");
  const activeMethodSelect = document.getElementById("active-method-select");
  const parserStatusBox = document.getElementById("parser-status-box");
  const parserStatusTitle = document.getElementById("parser-status-title");
  const parserStatusDesc = document.getElementById("parser-status-desc");
  const tbScaleVal = document.getElementById("tb-scale-val");

  if (!text || !text.trim()) {
    if (parserStatusBox) {
      parserStatusBox.style.display = "block";
      parserStatusBox.className = "parser-status-box error";
      parserStatusTitle.innerHTML = "Input Required";
      parserStatusDesc.textContent = "Please type a problem statement or click one of the quick suggestions above.";
    }
    return;
  }

  // Strip leading question labels like '1.', 'Q1:', 'Problem 2:', 'Ex. 3:'
  let cleaned = text.trim().replace(/^(?:q(?:uestion)?\.?\s*\d+|problem\s*\d+|ex(?:ercise)?\.?\s*\d+|\d+\.)\s*[:.-]?\s*/i, '');
  const lower = cleaned.toLowerCase();

  let method = 'ellipse_concentric';
  let curveName = 'Ellipse';
  let methodName = 'Concentric Circles Method';

  // Method Classification (Sheet 1 Scales + Sheet 2 Curves)
  if (lower.includes('hectare') || lower.includes('1.28') || lower.includes('sq cm') || lower.includes('438')) {
    method = 'sheet1_diag_q5';
    curveName = 'Diagonal Scale (Area)';
    methodName = 'Land 1.28 ha = 8 sq cm';
  } else if (lower.includes('delhi') || lower.includes('agra') || lower.includes('diagonal scale') || lower.includes('600 km')) {
    method = 'sheet1_diag_q4';
    curveName = 'Diagonal Scale';
    methodName = 'Delhi-Agra 600 km (Single km)';
  } else if (lower.includes('hectometer') || lower.includes('36 km') || lower.includes('45 cm') || lower.includes('8.3 km')) {
    method = 'sheet1_plain_q2';
    curveName = 'Plain Scale';
    methodName = '45 cm = 36 km (Max 12 km)';
  } else if (lower.includes('decimeter') || lower.includes('plain scale') || (lower.includes('1 cm = 1 m') && lower.includes('6 m'))) {
    method = 'sheet1_plain_q1';
    curveName = 'Plain Scale';
    methodName = '1 cm = 1 m (Max 6 m)';
  } else if (lower.includes('ball') || lower.includes('projectile') || lower.includes('path of the ball') || (lower.includes('parabola') && lower.includes('rectangle'))) {
    method = 'parabola_rectangle';
    curveName = 'Parabola (Projectile Motion)';
    methodName = 'Rectangle / Oblong Method';
  } else if (lower.includes('hyperbola') || lower.includes('point po') || lower.includes('point p0') || (lower.includes('normal') && lower.includes('tangent') && lower.includes('axis'))) {
    method = 'hyperbola_rectangular';
    curveName = 'Rectangular Hyperbola';
    methodName = 'Given Point P0 & Asymptotes (with Normal & Tangent)';
  } else if (lower.includes('tangent') || (lower.includes('parabola') && !lower.includes('directrix'))) {
    method = 'parabola_tangent';
    curveName = 'Parabola';
    methodName = 'Tangent (Triangle) Method';
  } else if (lower.includes('oblong') || (lower.includes('ellipse') && lower.includes('rectangle'))) {
    method = 'ellipse_oblong';
    curveName = 'Ellipse';
    methodName = 'Oblong (Rectangle) Method';
  } else if (lower.includes('directrix') || lower.includes('eccentricity') || lower.includes('conic') || lower.includes('focus')) {
    method = 'conic_focus_directrix';
    curveName = 'Conic Section';
    methodName = 'Focus-Directrix Method';
  }

  function parseVal(numStr, unitStr) {
    let val = parseFloat(numStr);
    if (unitStr && unitStr.toLowerCase() === 'cm') val *= 10;
    return val;
  }

  let major = null, minor = null, base = null, height = null, distCF = null;
  let spanM = null, heightM = null, distX = null, distY = null;

  // Question 4: Ball / Projectile (Span & Height in meters)
  const spanMatch = cleaned.match(/(?:horizontal\s*distance|distance|range|span|base)\s*(?:of|is|=)?\s*(\d+(?:\.\d+)?)\s*(m|meter|meters|mm)?/i);
  if (spanMatch) spanM = parseFloat(spanMatch[1]);

  const ballHMatch = cleaned.match(/(?:height|attains)\s*(?:of|is|=)?\s*(\d+(?:\.\d+)?)\s*(m|meter|meters|mm)?/i);
  if (ballHMatch) heightM = parseFloat(ballHMatch[1]);

  // Question 5: Hyperbola Point P0 from axes
  const xMatch = cleaned.match(/(\d+(?:\.\d+)?)\s*(?:mm|cm)?\s*(?:from|to)?\s*(?:y\s*axis|y-axis)/i);
  const yMatch = cleaned.match(/(\d+(?:\.\d+)?)\s*(?:mm|cm)?\s*(?:from|to)?\s*(?:x\s*axis|x-axis)/i);
  if (xMatch) distX = parseFloat(xMatch[1]);
  if (yMatch) distY = parseFloat(yMatch[1]);

  // Question 2: "major and minor diameters 150 mm and 90 mm respectively"
  const respMatch = cleaned.match(/major\s*(?:and|&)\s*minor\s*(?:axes|axis|diameters|diameter)?\s*(?:of|are|is|=|:)?\s*(\d+(?:\.\d+)?)\s*(?:mm|cm)?\s*(?:and|&|,)\s*(\d+(?:\.\d+)?)\s*(?:mm|cm)?/i);
  if (respMatch) {
    major = parseVal(respMatch[1]);
    minor = parseVal(respMatch[2]);
  }

  if (!major) {
    const majMatch = cleaned.match(/(?:major(?:\s*(?:axis|diameter|diameters))?|ab)\s*(?:=|is|of|:)?\s*(\d+(?:\.\d+)?)\s*(mm|cm)?/i);
    if (majMatch) major = parseVal(majMatch[1], majMatch[2]);
  }

  if (!minor) {
    const minMatch = cleaned.match(/(?:minor(?:\s*(?:axis|diameter|diameters))?|cd)\s*(?:=|is|of|:)?\s*(\d+(?:\.\d+)?)\s*(mm|cm)?/i);
    if (minMatch) minor = parseVal(minMatch[1], minMatch[2]);
  }

  const baseMatch = cleaned.match(/(?:base|span)\s*(?:=|is|of|:)?\s*(\d+(?:\.\d+)?)\s*(mm|cm)?/i);
  if (baseMatch) base = parseVal(baseMatch[1], baseMatch[2]);

  const hMatch = cleaned.match(/(?:height|altitude|axis)\s*(?:=|is|of|:)?\s*(\d+(?:\.\d+)?)\s*(mm|cm)?/i);
  if (hMatch) height = parseVal(hMatch[1], hMatch[2]);

  const cfMatch = cleaned.match(/(?:focus(?:\s*to|\s*from)?\s*directrix|directrix.*?focus|distance.*?focus)\s*(?:=|is|of|:)?\s*(\d+(?:\.\d+)?)\s*(mm|cm)?/i);
  if (cfMatch) distCF = parseVal(cfMatch[1], cfMatch[2]);

  let noFrac = cleaned.replace(/\b\d+\s*[\/:]\s*\d+\b/g, '');
  const allNums = (noFrac.match(/\d+(?:\.\d+)?/g) || []).map(n => parseFloat(n)).filter(n => n >= 5);

  let summaryParams = "";
  if (method === 'parabola_rectangle') {
    if (!spanM && allNums.length >= 2) spanM = Math.max(allNums[0], allNums[1]);
    if (!heightM && allNums.length >= 2) heightM = Math.min(allNums[0], allNums[1]);
    if (!spanM) spanM = 150;
    if (!heightM) heightM = 100;
    state.spanMeters = spanM;
    state.heightMeters = heightM;
    summaryParams = `Span: ${spanM} m | Max Height: ${heightM} m (Scale 1:1000)`;
  } else if (method === 'hyperbola_rectangular') {
    if (!distX && allNums.length >= 2) distX = Math.max(allNums[0], allNums[1]);
    if (!distY && allNums.length >= 2) distY = Math.min(allNums[0], allNums[1]);
    if (!distX) distX = 50;
    if (!distY) distY = 35;
    state.distX = distX;
    state.distY = distY;
    summaryParams = `P0: (${distX} mm from Y-axis, ${distY} mm from X-axis) | c = ${distX * distY} mm^2`;
  } else if (method === 'ellipse_concentric' || method === 'ellipse_oblong') {
    if (!major && allNums.length >= 2) major = Math.max(allNums[0], allNums[1]);
    if (!minor && allNums.length >= 2) minor = Math.min(allNums[0], allNums[1]);
    if (!major) major = method === 'ellipse_oblong' ? 150 : 130;
    if (!minor) minor = method === 'ellipse_oblong' ? 90 : 80;
    if (major < minor) { const t = major; major = minor; minor = t; }
    state.major = major;
    state.minor = minor;
    summaryParams = `Major Axis: ${major} mm | Minor Axis: ${minor} mm`;
  } else if (method === 'parabola_tangent') {
    if (!base && allNums.length >= 2) base = Math.max(allNums[0], allNums[1]);
    if (!height && allNums.length >= 2) height = Math.min(allNums[0], allNums[1]);
    if (!base) base = 100;
    if (!height) height = 40;
    state.base = base;
    state.height = height;
    summaryParams = `Base: ${base} mm | Axis: ${height} mm`;
  } else if (method === 'conic_focus_directrix') {
    const frac = cleaned.match(/eccentricity(?:\s*is)?\s*(\d+)[\/:](\d+)/i) || cleaned.match(/e\s*=\\s*(\d+)[\/:](\d+)/i);
    if (frac) {
      state.eccNumerator = parseInt(frac[1]);
      state.eccDenominator = parseInt(frac[2]);
    }
    if (!distCF && allNums.length >= 1) distCF = allNums[0];
    if (!distCF) distCF = 50;
    state.distCF = distCF;
    summaryParams = `Focus Dist (CF): ${distCF} mm | Eccentricity: ${state.eccNumerator}/${state.eccDenominator}`;
  }

  currentMethod = method;
  if (activeMethodSelect) activeMethodSelect.value = currentMethod;

  // Set Scale
  if (tbScaleVal) {
    if (method === 'sheet1_plain_q1') {
      state.scale = 1.0;
      tbScaleVal.textContent = "1:100";
      summaryParams = "R.F. = 1/100 | Length = 6 cm | 4 m 6 dm";
    } else if (method === 'sheet1_plain_q2') {
      state.scale = 1.0;
      tbScaleVal.textContent = "1:80K";
      summaryParams = "R.F. = 1/80,000 | Length = 15 cm | 8.3 km";
    } else if (method === 'sheet1_diag_q4') {
      state.scale = 1.0;
      tbScaleVal.textContent = "1:40L";
      summaryParams = "R.F. = 1/40,00,000 | Length = 15 cm";
    } else if (method === 'sheet1_diag_q5') {
      state.scale = 1.0;
      tbScaleVal.textContent = "1:4000";
      summaryParams = "R.F. = 1/4000 | Length = 12.5 cm | 438 m";
    } else if (method === 'parabola_rectangle') {
      state.scale = 1.0;
      tbScaleVal.textContent = "1:1000";
    } else if (method === 'hyperbola_rectangular') {
      state.scale = 1.8;
      tbScaleVal.textContent = "2:1";
    } else {
      const maxDim = Math.max(state.major || 0, state.base || 0, (state.distCF || 0) * 2.5);
      if (maxDim > 165) {
        state.scale = 0.70;
        tbScaleVal.textContent = "1:2";
      } else if (maxDim < 60) {
        state.scale = 1.6;
        tbScaleVal.textContent = "2:1";
      } else {
        state.scale = 1.0;
        tbScaleVal.textContent = "1:1";
      }
    }
  }

  // Update Inscribed Problem Banner on Sheet (wrap up to 2 lines cleanly)
  if (sheetProblemText) {
    const bannerRect = document.getElementById("problem-banner-rect");
    const gCalc = document.getElementById("g-calculations");
    const cleanPrompt = text.trim();
    const maxLineChars = 102;
    if (cleanPrompt.length <= maxLineChars) {
      sheetProblemText.textContent = cleanPrompt;
      if (bannerRect) bannerRect.setAttribute("height", "44");
      if (gCalc) gCalc.setAttribute("transform", "translate(40, 90)");
    } else {
      let splitIdx = cleanPrompt.lastIndexOf(" ", maxLineChars);
      if (splitIdx < 40) splitIdx = maxLineChars;
      const line1 = cleanPrompt.slice(0, splitIdx).trim();
      let line2 = cleanPrompt.slice(splitIdx).trim();
      if (line2.length > maxLineChars) {
        line2 = line2.slice(0, maxLineChars - 3).trim() + "...";
      }
      sheetProblemText.textContent = "";
      const t1 = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
      t1.setAttribute("x", "14");
      t1.setAttribute("dy", "0");
      t1.textContent = line1;
      const t2 = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
      t2.setAttribute("x", "14");
      t2.setAttribute("dy", "17");
      t2.textContent = line2;
      sheetProblemText.appendChild(t1);
      sheetProblemText.appendChild(t2);
      if (bannerRect) bannerRect.setAttribute("height", "60");
      if (gCalc) gCalc.setAttribute("transform", "translate(40, 106)");
    }
  }

  // Update Status Box
  if (parserStatusBox) {
    parserStatusBox.style.display = "block";
    parserStatusBox.className = "parser-status-box";
    parserStatusTitle.innerHTML = `✓ Geometry Parsed: ${curveName} (${methodName})`;
    parserStatusDesc.textContent = `${summaryParams} | Scale: ${tbScaleVal ? tbScaleVal.textContent : '1:1'}`;
  }

  // Reset Video to 0% and Render
  pauseVideoPlayback();
  progress = 0.0;
  renderInputsArea();
  renderCurrentMethod(0.0);
  if (autoPlay) {
    setTimeout(() => {
      startVideoPlayback();
    }, 80);
  }
}
