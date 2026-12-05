// ==========================================================================
// METHOD 6: CONIC SECTION (FOCUS-DIRECTRIX METHOD)
// ==========================================================================

function solveFocusDirectrix(p) {
  const gAxes = document.getElementById("g-axes");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  const d_mm = state.distCF || 50;
  const eccNum = state.eccNumerator || 2;
  const eccDen = state.eccDenominator || 3;
  const e = eccNum / eccDen;
  const d_px = d_mm * MM_TO_PX * state.scale;

  const isEllipse = e < 0.98;
  const isParabola = Math.abs(e - 1.0) < 0.05;
  const isHyperbola = e > 1.05;

  const cX = -170;
  const cY = 0;
  const fX = cX + d_px;
  const fY = 0;
  const vX = cX + (d_px / (1 + e));

  let vPrimeX = null;
  let spanEnd = 240;
  if (isEllipse) {
    vPrimeX = cX + (d_px / (1 - e));
    spanEnd = vPrimeX - cX;
  } else {
    spanEnd = 260;
  }

  const curveType = isEllipse ? "Ellipse (e < 1)" : (isParabola ? "Parabola (e = 1)" : "Hyperbola (e > 1)");

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Focus-to-Directrix (CF)</td><td>Given perpendicular distance</td><td>${d_mm.toFixed(2)} mm</td></tr>
      <tr><td>Eccentricity (e = VF/VC)</td><td>Ratio ${eccNum}/${eccDen} (${curveType})</td><td>${e.toFixed(3)}</td></tr>
      <tr><td>Vertex to Directrix (VC)</td><td>d / (1 + e)</td><td>${(d_mm / (1 + e)).toFixed(2)} mm</td></tr>
      <tr><td>Vertex to Focus (VF)</td><td>e x VC</td><td>${(e * d_mm / (1 + e)).toFixed(2)} mm</td></tr>
      ${isEllipse ? `<tr><td>Second Vertex (V'C)</td><td>d / (1 - e)</td><td>${(d_mm / (1 - e)).toFixed(2)} mm</td></tr>` : ''}
    `;
  }

  // Phase 1: Directrix DD' and Axis Line (0.00 -> 0.15)
  if (p > 0.0) {
    const p1 = Math.min(1.0, p / 0.15);
    const dirLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dirLine.setAttribute("x1", cX); dirLine.setAttribute("y1", -260);
    dirLine.setAttribute("x2", cX); dirLine.setAttribute("y2", 260);
    dirLine.setAttribute("class", "axis-line");
    setStrokeDraw(dirLine, 520, p1);
    gAxes.appendChild(dirLine);

    const axisLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axisLine.setAttribute("x1", cX - 30); axisLine.setAttribute("y1", 0);
    axisLine.setAttribute("x2", cX + 440); axisLine.setAttribute("y2", 0);
    axisLine.setAttribute("class", "axis-line");
    setStrokeDraw(axisLine, 470, p1);
    gAxes.appendChild(axisLine);

    if (p > 0.08) {
      const popAx = getPopStyle(p, 0.08);
      gLabels.innerHTML += `
        <g style="${popAx}"><text x="${cX - 16}" y="-265" class="pt-label" font-weight="bold">D</text></g>
        <g style="${popAx}"><text x="${cX - 16}" y="275" class="pt-label" font-weight="bold">D'</text></g>
        <g style="${popAx}"><text x="${cX - 14}" y="16" class="pt-label" font-weight="bold" fill="#64748b">C</text></g>
      `;
    }
  }

  // Phase 2: Focus F & Vertex V (0.15 -> 0.35)
  if (p > 0.15) {
    const dotF = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dotF.setAttribute("cx", fX); dotF.setAttribute("cy", fY); dotF.setAttribute("r", 2.5);
    dotF.setAttribute("class", "locus-dot"); dotF.setAttribute("fill", "#dc2626");
    gProjectors.appendChild(dotF);

    const dotV = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dotV.setAttribute("cx", vX); dotV.setAttribute("cy", 0); dotV.setAttribute("r", 2);
    dotV.setAttribute("class", "locus-dot");
    gProjectors.appendChild(dotV);

    if (vPrimeX) {
      const dotV2 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dotV2.setAttribute("cx", vPrimeX); dotV2.setAttribute("cy", 0); dotV2.setAttribute("r", 2);
      dotV2.setAttribute("class", "locus-dot");
      gProjectors.appendChild(dotV2);
    }

    if (p > 0.22) {
      const popVF = getPopStyle(p, 0.22);
      gLabels.innerHTML += `
        <g style="${popVF}"><text x="${fX - 3}" y="16" class="pt-label" font-weight="bold" fill="#dc2626">F</text></g>
        <g style="${popVF}"><text x="${vX - 3}" y="16" class="pt-label" font-weight="bold">V</text></g>
        ${vPrimeX ? `<g style="${popVF}"><text x="${vPrimeX - 4}" y="16" class="pt-label" font-weight="bold">V'</text></g>` : ''}
      `;
    }

    if (p > 0.28) {
      const popDim = getPopStyle(p, 0.28);
      gDimensions.innerHTML += `
        <g transform="translate(0, 45)">
          <g style="${popDim}">
            <line x1="${cX}" y1="0" x2="${fX}" y2="0" class="dim-line" marker-start="url(#arrow-dim-start)" marker-end="url(#arrow-dim-end)"/>
            <rect x="${(cX + fX) / 2 - 16}" y="-8" width="32" height="16" class="meas-badge-bg"/>
            <text x="${(cX + fX) / 2}" y="0" class="meas-badge-text" text-anchor="middle">${d_mm.toFixed(0)}</text>
          </g>
        </g>
      `;
    }
  }

  // Phase 3: Inclination Ray & Ordinates (0.35 -> 0.70)
  const ordPts = [];
  if (p > 0.35) {
    const p3 = Math.min(1.0, (p - 0.35) / 0.35);

    const incRay = document.createElementNS("http://www.w3.org/2000/svg", "line");
    const rayEndX = cX + spanEnd + 40;
    const rayEndY = cY - (spanEnd + 40) * e;
    incRay.setAttribute("x1", cX); incRay.setAttribute("y1", cY);
    incRay.setAttribute("x2", rayEndX); incRay.setAttribute("y2", rayEndY);
    incRay.setAttribute("class", "proj-line"); incRay.setAttribute("stroke", "#3b82f6");
    setStrokeDraw(incRay, Math.hypot(rayEndX - cX, rayEndY - cY), p3);
    gConstruction.appendChild(incRay);

    const numOrds = isEllipse ? 10 : 7;
    const ordStep = spanEnd / (numOrds + 1);

    for (let i = 1; i <= numOrds; i++) {
      const ordX = cX + i * ordStep;
      if (ordX <= vX) continue;
      if (vPrimeX && ordX >= vPrimeX) continue;

      const rayH = (ordX - cX) * e;
      const distToF = Math.abs(ordX - fX);
      if (distToF > rayH) continue;
      const strikeY = Math.sqrt(Math.max(0, rayH * rayH - distToF * distToF));

      const fracOrd = Math.min(1.0, Math.max(0.0, (p3 * numOrds - i * 0.7) / 0.6));
      if (fracOrd > 0) {
        const ordLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ordLine.setAttribute("x1", ordX); ordLine.setAttribute("y1", -rayH - 10);
        ordLine.setAttribute("x2", ordX); ordLine.setAttribute("y2", rayH + 10);
        ordLine.setAttribute("class", "proj-line");
        setStrokeDraw(ordLine, 2 * rayH + 20, fracOrd);
        gConstruction.appendChild(ordLine);

        ordPts.push({ x: ordX, yTop: -strikeY, yBot: strikeY });

        if (fracOrd >= 0.85) {
          const dot1 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          dot1.setAttribute("cx", ordX); dot1.setAttribute("cy", -strikeY); dot1.setAttribute("r", 2);
          dot1.setAttribute("class", "locus-dot");
          gProjectors.appendChild(dot1);

          const dot2 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          dot2.setAttribute("cx", ordX); dot2.setAttribute("cy", strikeY); dot2.setAttribute("r", 2);
          dot2.setAttribute("class", "locus-dot");
          gProjectors.appendChild(dot2);
        }
      }
    }
  }

  // Phase 4: Finished Conic Curve (0.70 -> 0.88)
  if (p > 0.70) {
    const pCrv = Math.min(1.0, (p - 0.70) / 0.18);
    let pathD = "";
    if (isEllipse && vPrimeX) {
      const aEll = (vPrimeX - vX) / 2;
      const centerEllX = (vX + vPrimeX) / 2;
      const cFoc = centerEllX - fX;
      const bEll = Math.sqrt(Math.max(1, aEll * aEll - cFoc * cFoc));
      const steps = 90;
      for (let s = 0; s <= steps; s++) {
        const th = (s / steps) * 2 * Math.PI;
        const px = centerEllX + aEll * Math.cos(th);
        const py = -bEll * Math.sin(th);
        pathD += (s === 0 ? "M " : "L ") + px.toFixed(2) + " " + py.toFixed(2) + " ";
      }
      pathD += "Z";
    } else {
      pathD += `M ${vX} 0 `;
      for (let i = 0; i < ordPts.length; i++) {
        pathD += `L ${ordPts[i].x.toFixed(2)} ${ordPts[i].yTop.toFixed(2)} `;
      }
      for (let i = ordPts.length - 1; i >= 0; i--) {
        pathD += `L ${ordPts[i].x.toFixed(2)} ${ordPts[i].yBot.toFixed(2)} `;
      }
      pathD += `L ${vX} 0`;
    }

    const cPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    cPath.setAttribute("d", pathD); cPath.setAttribute("class", "ellipse-curve");
    setStrokeDraw(cPath, isEllipse ? 550 : 350, pCrv);
    gCurve.appendChild(cPath);
  }

  updateVideoHUD(p, `Focus-Directrix (${curveType})`);
}
