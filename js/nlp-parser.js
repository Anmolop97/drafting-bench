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
  if ((lower.includes('hectare') || lower.includes('1.28')) && lower.includes('8') && lower.includes('438')) {
    method = 'sheet1_diag_q5';
    curveName = 'Diagonal Scale (Area)';
    methodName = 'Land 1.28 ha = 8 sq cm';
  } else if (lower.includes('delhi') && lower.includes('agra') && lower.includes('600')) {
    method = 'sheet1_diag_q4';
    curveName = 'Diagonal Scale';
    methodName = 'Delhi-Agra 600 km (Single km)';
  } else if (lower.includes('36 km') && lower.includes('45 cm') && lower.includes('8.3')) {
    method = 'sheet1_plain_q2';
    curveName = 'Plain Scale';
    methodName = '45 cm = 36 km (Max 12 km)';
  } else if (lower.includes('1 cm = 1 m') && lower.includes('6 m') && lower.includes('4 m')) {
    method = 'sheet1_plain_q1';
    curveName = 'Plain Scale';
    methodName = '1 cm = 1 m (Max 6 m)';
  } else if (lower.includes('scale') || lower.includes('r.f') || lower.includes('rf ') || lower.includes('hectare') || lower.includes('decimeter') || lower.includes('hectometer') || /\b1\s*[:/]\s*\d{2,}/.test(lower)) {
    const dyn = parseDynamicSheet1Scale(cleaned);
    if (dyn) {
      state.dynScale = dyn;
      method = 'sheet1_dynamic';
      curveName = dyn.type === 'diagonal' ? 'Diagonal Scale (Auto)' : 'Plain Scale (Auto)';
      methodName = `R.F. 1/${dyn.rfDenom.toLocaleString()} | Length ${dyn.lengthCm.toFixed(1)} cm`;
    } else {
      method = lower.includes('diagonal') ? 'sheet1_diag_q4' : 'sheet1_plain_q1';
      curveName = 'Scale';
      methodName = 'Standard Scale Preset';
    }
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

  // Keep Sheet 1 / Sheet 2 header badge synced with detected problem
  const isSheet1Method = method.startsWith("sheet1_");
  document.querySelectorAll(".sheet-tab").forEach(t => {
    t.classList.toggle("active-sheet", t.dataset.sheet === (isSheet1Method ? "1" : "2"));
  });
  const tbSheetVal = document.getElementById("tb-sheet-val");
  if (tbSheetVal) {
    tbSheetVal.textContent = isSheet1Method ? "SHEET 1 (SCALES)" : "SHEET 2 (ENG. CURVES)";
  }

  // Set Scale
  if (tbScaleVal) {
    if (method === 'sheet1_dynamic' && state.dynScale) {
      state.scale = 1.0;
      tbScaleVal.textContent = `1:${state.dynScale.rfDenom}`;
      summaryParams = `R.F. = 1/${state.dynScale.rfDenom.toLocaleString()} | Length = ${state.dynScale.lengthCm.toFixed(1)} cm`;
    } else if (method === 'sheet1_plain_q1') {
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

// Generic Sheet 1 Scale Parser: computes R.F., Length of Scale, divisions & readings
function parseDynamicSheet1Scale(cleaned) {
  const lower = cleaned.toLowerCase();
  const isDiag = lower.includes("diagonal") || lower.includes("single meter") || lower.includes("single km");

  const unitToCm = {
    mm: 0.1,
    cm: 1,
    dm: 10, decimeter: 10, decimeters: 10,
    m: 100, meter: 100, meters: 100, metre: 100, metres: 100,
    hm: 10000, hectometer: 10000, hectometers: 10000,
    km: 100000, kilometer: 100000, kilometers: 100000, kilometre: 100000, kilometres: 100000
  };
  const areaToCm2 = {
    "sq mm": 0.01, "mm2": 0.01, "mm²": 0.01,
    "sq cm": 1, "cm2": 1, "cm²": 1,
    "sq m": 1e4, "m2": 1e4, "m²": 1e4,
    "ha": 1e8, "hectare": 1e8, "hectares": 1e8,
    "sq km": 1e10, "km2": 1e10, "km²": 1e10
  };

  let rfDenom = null;
  let rfFormula = "";

  // 1) Direct R.F. = 1/N or 1:N
  const rfMatch = cleaned.match(/(?:r\.?\s*f\.?|scale)\s*(?:is|of|=|:)?\s*1\s*[/:]\s*([\d,]+)/i)
    || cleaned.match(/\b1\s*[/:]\s*([\d,]{2,})\b/);
  if (rfMatch) {
    rfDenom = parseInt(rfMatch[1].replace(/,/g, ""), 10);
    if (rfDenom > 1) {
      rfFormula = `Given R.F. = 1 / ${rfDenom.toLocaleString()}`;
    }
  }

  // 2) Area equivalence (e.g. "8 sq cm" and "1.28 hectares" or "144 sq cm = 36 sq km")
  if (!rfDenom) {
    const areaMatches = [...cleaned.matchAll(/(\d+(?:\.\d+)?)\s*(sq\.?\s*mm|mm2|mm²|sq\.?\s*cm|cm2|cm²|sq\.?\s*m|m2|m²|ha|hectares?|sq\.?\s*km|km2|km²)\b/gi)];
    if (areaMatches.length >= 2) {
      const vals = areaMatches.map(m => {
        const num = parseFloat(m[1]);
        const uKey = m[2].toLowerCase().replace(/\./g, "").replace(/\s+/g, " ");
        return { num, unit: m[2], cm2: num * (areaToCm2[uKey] || 1) };
      }).sort((a, b) => a.cm2 - b.cm2);
      const draw = vals[0];
      const actual = vals[vals.length - 1];
      if (draw.cm2 > 0 && actual.cm2 > draw.cm2) {
        rfDenom = Math.round(Math.sqrt(actual.cm2 / draw.cm2));
        rfFormula = `sqrt(${draw.num} ${draw.unit} / ${actual.num} ${actual.unit}) = 1 / ${rfDenom.toLocaleString()}`;
      }
    }
  }

  // 3) Linear equivalence (e.g. "5 cm = 200 km", "45 cm ... 36 km", "2 cm = 1 m")
  if (!rfDenom) {
    const eqMatch = cleaned.match(/(\d+(?:\.\d+)?)\s*(cm|mm)\s*(?:=|represents?|shown by|by|long)\s*(\d+(?:\.\d+)?)\s*(km|kilometers?|kilometres?|m|meters?|metres?|dm|decimeters?)/i)
      || cleaned.match(/(\d+(?:\.\d+)?)\s*(km|kilometers?|m|meters?)\s*(?:is|=)?\s*(?:represented|shown)\s*(?:by|as)\s*(?:a\s*line\s*)?(\d+(?:\.\d+)?)\s*(cm|mm)/i);
    if (eqMatch) {
      let drawNum, drawUnit, actNum, actUnit;
      if (/cm|mm/i.test(eqMatch[2])) {
        drawNum = parseFloat(eqMatch[1]); drawUnit = eqMatch[2].toLowerCase();
        actNum = parseFloat(eqMatch[3]); actUnit = eqMatch[4].toLowerCase();
      } else {
        actNum = parseFloat(eqMatch[1]); actUnit = eqMatch[2].toLowerCase();
        drawNum = parseFloat(eqMatch[3]); drawUnit = eqMatch[4].toLowerCase();
      }
      const drawCm = drawNum * (unitToCm[drawUnit] || 1);
      const actCm = actNum * (unitToCm[actUnit] || 100);
      if (drawCm > 0 && actCm > drawCm) {
        rfDenom = Math.round(actCm / drawCm);
        rfFormula = `${drawNum} ${drawUnit} / ${actNum} ${actUnit} = 1 / ${rfDenom.toLocaleString()}`;
      }
    }
  }

  if (!rfDenom || rfDenom < 2) return null;

  // 4) Extract Maximum Distance & Main Unit
  let maxVal = null, mainUnit = "m";
  const maxMatch = cleaned.match(/(?:max(?:imum)?(?:\s*distance|\s*length)?|up\s*to|measure(?:\s*up\s*to)?)\s*(?:of|is|=|:)?\s*(\d+(?:\.\d+)?)\s*(km|kilometers?|kilometres?|m|meters?|metres?|dm|cm)/i);
  if (maxMatch) {
    maxVal = parseFloat(maxMatch[1]);
    mainUnit = maxMatch[2].toLowerCase().replace(/kilomet(?:er|re)s?/, "km").replace(/met(?:er|re)s?/, "m");
  } else {
    // Fallback heuristic if "max" wasn't phrased explicitly
    mainUnit = lower.includes("km") || lower.includes("kilometer") ? "km" : "m";
    maxVal = mainUnit === "km" ? (rfDenom >= 500000 ? 500 : 10) : 6;
  }

  const maxCm = maxVal * (unitToCm[mainUnit] || 100);
  const lengthCm = maxCm / rfDenom;

  // Choose clean main divisions (between 4 and 12)
  let mainDivs = 6;
  let mainStep = maxVal / mainDivs;
  if (maxVal <= 12 && Number.isInteger(maxVal) && maxVal >= 3) {
    mainDivs = maxVal;
    mainStep = 1;
  } else {
    for (const d of [6, 5, 10, 8, 4, 7, 9, 12]) {
      if (maxVal % d === 0 && (maxVal / d) % 10 === 0) {
        mainDivs = d;
        mainStep = maxVal / d;
        break;
      }
    }
    if (mainDivs === 6 && maxVal % 6 !== 0) {
      for (const d of [5, 6, 8, 10, 4, 7, 9, 12]) {
        if (maxVal % d === 0) {
          mainDivs = d;
          mainStep = maxVal / d;
          break;
        }
      }
    }
  }

  // Sub-unit naming
  const subUnitMap = { km: "hm", m: "dm", dm: "cm", cm: "mm" };
  let subUnit = subUnitMap[mainUnit] || "sub";
  if (mainStep >= 100 && mainUnit === "km") subUnit = "10 km";
  if (mainStep >= 100 && mainUnit === "m") subUnit = "10 m";

  // 5) Extract Target Readings (e.g. "4 m 6 dm", "3.7 m", "438 m", "222 km, 336 km")
  const readings = [];
  const afterShow = cleaned.split(/\b(?:show|indicate|mark|read\s*off)\b/i).slice(1).join(" ");
  if (afterShow) {
    const compMatch = afterShow.match(/(\d+(?:\.\d+)?)\s*(km|m)\s*(?:and\s*)?(\d+(?:\.\d+)?)\s*(hm|dm|cm)/i);
    if (compMatch) {
      const v1 = parseFloat(compMatch[1]);
      const v2 = parseFloat(compMatch[3]);
      readings.push({
        label: `${v1} ${compMatch[2]} ${v2} ${compMatch[4]}`,
        value: v1 + v2 / 10
      });
    } else {
      const singleMatches = [...afterShow.matchAll(/(\d+(?:\.\d+)?)\s*(km|m|dm|hm|cm)\b/gi)];
      singleMatches.slice(0, 4).forEach(m => {
        const val = parseFloat(m[1]);
        if (val > 0 && val <= maxVal) {
          readings.push({ label: `${val} ${m[2]}`, value: val });
        }
      });
    }
  }

  return {
    type: isDiag ? "diagonal" : "plain",
    rfDenom,
    rfFormula,
    lengthCm,
    lengthFormula: `(1 / ${rfDenom.toLocaleString()}) x ${maxVal} ${mainUnit} = ${lengthCm.toFixed(2)} cm`,
    mainDivs,
    mainStep,
    mainUnit,
    subUnit,
    readings
  };
}
