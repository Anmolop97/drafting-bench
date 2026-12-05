// ==========================================================================
// METHOD 4: PARABOLA - PROJECTILE MOTION (RECTANGLE METHOD - Q4: 150x100 m)
// Classroom Standard: Scale 1 cm = 10 m (1:1000) => Base = 15 cm, Height = 10 cm
// Corners: O (bot-left), A (top-left), D (top-center Vertex), C (bot-center),
//          B (bot-right), E (top-right). 5 equal divisions (1.5 cm / 2.0 cm).
// ==========================================================================

function solveParabolaRectangle(p) {
  const gAxes = document.getElementById("g-axes");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  const spanM = state.spanMeters || 150;
  const heightM = state.heightMeters || 100;

  const baseCm = spanM / 10;
  const heightCm = heightM / 10;
  const halfBaseCm = baseCm / 2;
  const divCount = 5; // Exact ruler divisions: 7.5/5 = 1.5 cm, 10/5 = 2.0 cm
  const divBaseCm = halfBaseCm / divCount;
  const divHeightCm = heightCm / divCount;

  // Scale for SVG sheet
  const spanPx = 320;
  const heightPx = (heightM / spanM) * spanPx;
  const groundY = 155;
  const peakY = groundY - heightPx;
  const halfW = spanPx / 2;

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Scale Adopted</td><td>1 cm = 10 m (R.F. 1:1000)</td><td>1 cm : 10 m</td></tr>
      <tr><td>Base Span (OB)</td><td>${spanM.toFixed(0)} / 10</td><td>${baseCm.toFixed(1)} cm (${(baseCm * 10).toFixed(0)} mm)</td></tr>
      <tr><td>Max Height (CD)</td><td>${heightM.toFixed(0)} / 10</td><td>${heightCm.toFixed(1)} cm (${(heightCm * 10).toFixed(0)} mm)</td></tr>
      <tr><td>Half-Base Div (OC, CB)</td><td>5 equal parts (${halfBaseCm.toFixed(1)} / 5)</td><td>${divBaseCm.toFixed(2)} cm (${(divBaseCm * 10).toFixed(1)} mm)</td></tr>
      <tr><td>Side Div (OA, BE)</td><td>5 equal parts (${heightCm.toFixed(1)} / 5)</td><td>${divHeightCm.toFixed(2)} cm (${(divHeightCm * 10).toFixed(1)} mm)</td></tr>
      <tr><td>Pointing Rule</td><td>Vertical k &cap; Ray D-&gt;k</td><td>P1..P4, P1'..P4'</td></tr>
    `;
  }

  let hudTool = "📐 T-Square & Scale (2H Pencil)";
  let hudText = "Blank sheet ready.";

  // ------------------------------------------------------------------------
  // Phase 1: Ground Datum OB, Axis CD & Scale Note (0.00 -> 0.12)
  // ------------------------------------------------------------------------
  if (p > 0.0) {
    const p1 = Math.min(1.0, p / 0.12);
    hudTool = "📐 T-Square & Scale (2H Pencil)";
    hudText = `Step 1: Scale 1 cm = 10 m -> Draw Base OB = ${baseCm.toFixed(1)} cm (${spanM} m) & Axis CD = ${heightCm.toFixed(1)} cm (${heightM} m).`;

    const lGround = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lGround.setAttribute("x1", -halfW - 25); lGround.setAttribute("y1", groundY);
    lGround.setAttribute("x2", halfW + 25); lGround.setAttribute("y2", groundY);
    lGround.setAttribute("class", "axis-line");
    setStrokeDraw(lGround, spanPx + 50, p1);
    gAxes.appendChild(lGround);

    const lAxis = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAxis.setAttribute("x1", 0); lAxis.setAttribute("y1", groundY);
    lAxis.setAttribute("x2", 0); lAxis.setAttribute("y2", peakY);
    lAxis.setAttribute("class", "axis-line");
    setStrokeDraw(lAxis, heightPx, p1);
    gAxes.appendChild(lAxis);

    if (p > 0.05) {
      const popAx = getPopStyle(p, 0.05);
      gLabels.innerHTML += `
        <g style="${popAx}"><text x="${-halfW - 14}" y="${groundY + 4}" class="pt-label" font-weight="bold">O</text></g>
        <g style="${popAx}"><text x="${halfW + 8}" y="${groundY + 4}" class="pt-label" font-weight="bold">B</text></g>
        <g style="${popAx}"><text x="-4" y="${groundY + 15}" class="pt-label" font-weight="bold" fill="#64748b">C</text></g>
        <g style="${popAx}"><text x="-4" y="${peakY - 10}" class="pt-label" font-weight="bold">D (Vertex)</text></g>
      `;
    }

    if (p > 0.08) {
      const popSc = getPopStyle(p, 0.08);
      gDimensions.innerHTML += `
        <g transform="translate(0, ${groundY + 56})">
          <g style="${popSc}">
            <rect x="-155" y="-10" width="310" height="20" class="meas-badge-bg" stroke="#94a3b8"/>
            <text x="0" y="0" class="meas-badge-text" text-anchor="middle" style="font-size:8.5px;">Scale: 1 cm = 10 m | Base OB = ${baseCm.toFixed(1)} cm | Height CD = ${heightCm.toFixed(1)} cm</text>
          </g>
        </g>
      `;
    }
  }

  // ------------------------------------------------------------------------
  // Phase 2: Enclosing Rectangle OAEB (0.12 -> 0.24)
  // ------------------------------------------------------------------------
  if (p > 0.12) {
    const p2 = Math.min(1.0, (p - 0.12) / 0.12);
    hudTool = "📐 Mini-Drafter (2H Pencil)";
    hudText = `Step 2: Complete rectangle OAEB (${baseCm.toFixed(1)} cm x ${heightCm.toFixed(1)} cm).`;

    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", -halfW); rect.setAttribute("y", peakY);
    rect.setAttribute("width", spanPx); rect.setAttribute("height", heightPx);
    rect.setAttribute("class", "proj-line");
    rect.setAttribute("fill", "none");
    setStrokeDraw(rect, 2 * (spanPx + heightPx), p2);
    gConstruction.appendChild(rect);

    if (p > 0.18) {
      const popLbl = getPopStyle(p, 0.18);
      gLabels.innerHTML += `
        <g style="${popLbl}"><text x="${-halfW - 14}" y="${peakY + 4}" class="pt-label" font-weight="bold">A</text></g>
        <g style="${popLbl}"><text x="${halfW + 8}" y="${peakY + 4}" class="pt-label" font-weight="bold">E</text></g>
      `;
      gDimensions.innerHTML += `
        <g transform="translate(0, ${groundY + 32})">
          <g style="${popLbl}">
            <rect x="-56" y="-8" width="112" height="16" class="meas-badge-bg"/>
            <text x="0" y="0" class="meas-badge-text" text-anchor="middle">${spanM.toFixed(0)} m (${baseCm.toFixed(0)} cm)</text>
          </g>
        </g>
        <g transform="translate(${halfW + 46}, ${(groundY + peakY) / 2})">
          <g style="${popLbl}">
            <rect x="-46" y="-8" width="92" height="16" class="meas-badge-bg"/>
            <text x="0" y="0" class="meas-badge-text" text-anchor="middle">${heightM.toFixed(0)} m (${heightCm.toFixed(0)} cm)</text>
          </g>
        </g>
      `;
    }
  }

  // ------------------------------------------------------------------------
  // Phase 3: Exact 5-Part Ruler Divisions (0.24 -> 0.38)
  // ------------------------------------------------------------------------
  if (p > 0.24) {
    const p3 = Math.min(1.0, (p - 0.24) / 0.14);
    hudTool = "📏 Ruler & 2H Pencil";
    hudText = `Step 3: Mark 5 equal parts: ${divHeightCm.toFixed(1)} cm (${(divHeightCm * 10).toFixed(0)} mm) on OA & BE; ${divBaseCm.toFixed(1)} cm (${(divBaseCm * 10).toFixed(0)} mm) on OC & BC.`;

    let divHtml = "";
    for (let k = 1; k <= divCount; k++) {
      const threshold = (k - 1) / divCount;
      if (p3 >= threshold) {
        const ySide = groundY - (k / divCount) * heightPx;
        const xLeft = -halfW + (k / divCount) * halfW;
        const xRight = halfW - (k / divCount) * halfW;

        // Left vertical OA: 1, 2, 3, 4, 5
        divHtml += `
          <circle cx="${-halfW}" cy="${ySide}" r="1.7" class="locus-dot"/>
          <text x="${-halfW - 14}" y="${ySide + 3}" class="pt-label" style="font-size:8px;">${k}</text>
        `;
        // Right vertical BE: 1', 2', 3', 4', 5'
        divHtml += `
          <circle cx="${halfW}" cy="${ySide}" r="1.7" class="locus-dot"/>
          <text x="${halfW + 6}" y="${ySide + 3}" class="pt-label" style="font-size:8px;">${k}'</text>
        `;

        if (k < divCount) {
          // Left half-base OC: 1, 2, 3, 4
          divHtml += `
            <circle cx="${xLeft}" cy="${groundY}" r="1.7" class="locus-dot"/>
            <text x="${xLeft - 3}" y="${groundY + 12}" class="pt-label" style="font-size:8px;">${k}</text>
          `;
          // Right half-base BC: 1', 2', 3', 4'
          divHtml += `
            <circle cx="${xRight}" cy="${groundY}" r="1.7" class="locus-dot"/>
            <text x="${xRight - 4}" y="${groundY + 12}" class="pt-label" style="font-size:8px;">${k}'</text>
          `;
        }
      }
    }
    gLabels.innerHTML += divHtml;

    if (p > 0.30) {
      const popStep = getPopStyle(p, 0.30);
      gDimensions.innerHTML += `
        <g transform="translate(${-halfW + halfW / 10}, ${groundY - 12})">
          <g style="${popStep}">
            <rect x="-23" y="-7" width="46" height="14" class="meas-badge-bg"/>
            <text x="0" y="0" class="meas-badge-text" text-anchor="middle" style="font-size:7.5px;">${divBaseCm.toFixed(1)} cm</text>
          </g>
        </g>
        <g transform="translate(${-halfW - 34}, ${groundY - heightPx / 10})">
          <g style="${popStep}">
            <rect x="-22" y="-7" width="44" height="14" class="meas-badge-bg"/>
            <text x="0" y="0" class="meas-badge-text" text-anchor="middle" style="font-size:7.5px;">${divHeightCm.toFixed(1)} cm</text>
          </g>
        </g>
      `;
    }
  }

  // ------------------------------------------------------------------------
  // Phase 4: Slow Point-by-Point Plotting (0.38 -> 0.76)
  // 8 sequential steps: P1, P2, P3, P4 (left) then P1', P2', P3', P4' (right)
  // ------------------------------------------------------------------------
  if (p > 0.38) {
    const phaseStart = 0.38;
    const phaseSpan = 0.38; // 0.38 -> 0.76
    const totalPts = 8;
    const perPtSpan = phaseSpan / totalPts; // 0.0475 each

    for (let idx = 0; idx < totalPts; idx++) {
      const ptStart = phaseStart + idx * perPtSpan;
      if (p <= ptStart) break;

      const sp = Math.min(1.0, (p - ptStart) / perPtSpan);
      const isLeft = idx < 4;
      const k = isLeft ? (idx + 1) : (idx - 3);
      const frac = k / divCount;

      const gx = isLeft ? (-halfW + frac * halfW) : (halfW - frac * halfW);
      const sideX = isLeft ? -halfW : halfW;
      const sy = groundY - frac * heightPx;
      const py = groundY - heightPx * (1 - Math.pow(gx / halfW, 2));
      const ptName = isLeft ? `P${k}` : `P${k}'`;
      const divLbl = isLeft ? `${k}` : `${k}'`;
      const isCurrent = sp < 1.0 && p < 0.76;

      if (isCurrent) {
        hudTool = "📐 Set-Square & Pencil (Pointing)";
        if (sp < 0.35) {
          hudText = `Step 4.${idx + 1}: Draw vertical line UP from ${divLbl} on base (${(k * divBaseCm).toFixed(1)} cm from ${isLeft ? "O" : "B"}).`;
        } else if (sp < 0.70) {
          hudText = `Step 4.${idx + 1}: Join Vertex D to ${divLbl} on side (${(k * divHeightCm).toFixed(1)} cm high).`;
        } else {
          hudText = `Step 4.${idx + 1}: Intersection of Vertical ${divLbl} & Ray D->${divLbl} gives locus point ${ptName}!`;
        }
      }

      // 1) Vertical line from base point k up to top edge (sp: 0.00 -> 0.35)
      const pVert = Math.min(1.0, sp / 0.35);
      const vLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
      vLine.setAttribute("x1", gx); vLine.setAttribute("y1", groundY);
      vLine.setAttribute("x2", gx); vLine.setAttribute("y2", peakY);
      vLine.setAttribute("class", "proj-line");
      if (isCurrent && sp < 0.4) vLine.setAttribute("style", "stroke:#2563eb; stroke-width:1.2;");
      setStrokeDraw(vLine, heightPx, pVert);
      gConstruction.appendChild(vLine);

      // 2) Ray from Vertex D(0, peakY) to side point k (sp: 0.35 -> 0.70)
      if (sp > 0.35) {
        const pRay = Math.min(1.0, (sp - 0.35) / 0.35);
        const fRay = document.createElementNS("http://www.w3.org/2000/svg", "line");
        fRay.setAttribute("x1", 0); fRay.setAttribute("y1", peakY);
        fRay.setAttribute("x2", sideX); fRay.setAttribute("y2", sy);
        fRay.setAttribute("class", "proj-line");
        if (isCurrent && sp < 0.75) fRay.setAttribute("style", "stroke:#2563eb; stroke-width:1.2;");
        setStrokeDraw(fRay, Math.hypot(halfW, sy - peakY), pRay);
        gConstruction.appendChild(fRay);
      }

      // 3) Intersection locus dot & label Pk / Pk' (sp: 0.70 -> 1.00)
      if (sp > 0.70) {
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", gx); dot.setAttribute("cy", py);
        dot.setAttribute("r", isCurrent ? 3.4 : 2.3);
        dot.setAttribute("class", "locus-dot");
        if (isCurrent) dot.setAttribute("style", "fill:#dc2626 !important;");
        gProjectors.appendChild(dot);

        const lblOffsetX = isLeft ? -15 : 6;
        const lblOffsetY = -5;
        gLabels.innerHTML += `<text x="${gx + lblOffsetX}" y="${py + lblOffsetY}" class="pt-label" style="font-size:8px; fill:${isCurrent ? "#dc2626" : "#1e3a8a"};">${ptName}</text>`;
      }
    }
  }

  // ------------------------------------------------------------------------
  // Phase 5: Bold Parabolic Trajectory Curve O -> D -> B (0.76 -> 0.92)
  // ------------------------------------------------------------------------
  if (p > 0.76) {
    const pCrv = Math.min(1.0, (p - 0.76) / 0.16);
    hudTool = "🖋️ French Curve (HB Pencil 0.5 mm)";
    hudText = "Step 5: Join O -> P1 -> P2 -> P3 -> P4 -> D -> P4' -> P3' -> P2' -> P1' -> B smoothly with French Curve.";

    const steps = 100;
    let d = "";
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const px = -halfW + u * spanPx;
      const py = groundY - heightPx * (1 - Math.pow(px / halfW, 2));
      d += (s === 0 ? "M " : "L ") + px.toFixed(2) + " " + py.toFixed(2) + " ";
    }
    const cPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    cPath.setAttribute("d", d);
    cPath.setAttribute("class", "ellipse-curve");
    const arcLen = cPath.getTotalLength ? (cPath.getTotalLength() || 750) : 750;
    setStrokeDraw(cPath, arcLen, pCrv);
    gCurve.appendChild(cPath);

    if (p > 0.84) {
      const popBall = getPopStyle(p, 0.84);
      gLabels.innerHTML += `
        <g transform="translate(0, ${peakY - 24})">
          <g style="${popBall}">
            <rect x="-85" y="-8" width="170" height="16" class="meas-badge-bg" stroke="#10b981"/>
            <text x="0" y="0" class="meas-badge-text" text-anchor="middle" fill="#047857" font-weight="bold">Trajectory Path of the Ball</text>
          </g>
        </g>
      `;
    }
  }

  // ------------------------------------------------------------------------
  // Phase 6: Final Dimension Lines with Arrowheads (0.92 -> 1.00)
  // ------------------------------------------------------------------------
  if (p > 0.92) {
    const pDim = Math.min(1.0, (p - 0.92) / 0.08);
    hudTool = "📏 Ruler & 2H Pencil";
    hudText = `Complete! Ball trajectory drawn at Scale 1:1000 (${baseCm.toFixed(0)} cm x ${heightCm.toFixed(0)} cm).`;

    const dRange = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dRange.setAttribute("x1", -halfW); dRange.setAttribute("y1", groundY + 32);
    dRange.setAttribute("x2", halfW); dRange.setAttribute("y2", groundY + 32);
    dRange.setAttribute("class", "dim-line");
    dRange.setAttribute("marker-start", "url(#arrow-dim-start)");
    dRange.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dRange, spanPx, pDim);
    gDimensions.appendChild(dRange);

    const dH = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dH.setAttribute("x1", halfW + 46); dH.setAttribute("y1", groundY);
    dH.setAttribute("x2", halfW + 46); dH.setAttribute("y2", peakY);
    dH.setAttribute("class", "dim-line");
    dH.setAttribute("marker-start", "url(#arrow-dim-start)");
    dH.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dH, heightPx, pDim);
    gDimensions.appendChild(dH);
  }

  updateVideoHUD(p, "Parabola (Projectile)", hudTool, hudText);
}
