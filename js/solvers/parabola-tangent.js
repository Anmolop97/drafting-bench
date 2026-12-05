// ==========================================================================
// METHOD 3: PARABOLA (TANGENT / TRIANGLE METHOD - Q3: 100x40 mm)
// Classroom Standard (10 equal divisions on AC and CB via Acute-Angle method)
// ==========================================================================

function solveParabolaTangent(p) {
  const gAxes = document.getElementById("g-axes");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  const base = state.base || 100;
  const height = state.height || 40;
  const base_px = base * MM_TO_PX * state.scale;
  const h_px = height * MM_TO_PX * state.scale;

  const baseY = 95;
  const apexY = baseY - 2 * h_px; // VC = 2 * H = 80 mm
  const halfW = base_px / 2;
  const divCount = 10; // Exact 10 divisions matching class sheet
  const slantLen = Math.hypot(halfW, baseY - apexY);

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Parabola Base (AB)</td><td>Full width of opening</td><td>${base.toFixed(2)} mm</td></tr>
      <tr><td>Axis Altitude (OV)</td><td>Peak rise of parabola</td><td>${height.toFixed(2)} mm</td></tr>
      <tr><td>Triangle Apex Height (OC)</td><td>OC = 2 x OV</td><td>${(height * 2).toFixed(2)} mm</td></tr>
      <tr><td>Slant Side (AC = BC)</td><td>sqrt((Base/2)^2 + (2H)^2)</td><td>${(Math.hypot(base / 2, height * 2)).toFixed(2)} mm</td></tr>
      <tr><td>Divisions on AC &amp; CB</td><td>10 equal parts via Acute-Angle method</td><td>${(Math.hypot(base / 2, height * 2) / divCount).toFixed(2)} mm/div</td></tr>
    `;
  }

  let hudTool = "📐 T-Square & Set-Square (2H Pencil)";
  let hudText = "Blank sheet ready.";

  // Phase 1: Base AB & Axis OC (0.00 -> 0.12)
  if (p > 0.0) {
    const p1 = Math.min(1.0, p / 0.12);
    hudTool = "📐 T-Square & Set-Square (2H Pencil)";
    hudText = `Step 1: Draw Base AB = ${base} mm, Midpoint O, Vertex V at ${height} mm, and extend Axis to Apex C = ${height * 2} mm (2 x ${height}).`;

    const lBase = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lBase.setAttribute("x1", -halfW - 22); lBase.setAttribute("y1", baseY);
    lBase.setAttribute("x2", halfW + 22); lBase.setAttribute("y2", baseY);
    lBase.setAttribute("class", "axis-line");
    setStrokeDraw(lBase, base_px + 44, p1);
    gAxes.appendChild(lBase);

    const lAxis = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAxis.setAttribute("x1", 0); lAxis.setAttribute("y1", baseY);
    lAxis.setAttribute("x2", 0); lAxis.setAttribute("y2", apexY);
    lAxis.setAttribute("class", "axis-line");
    setStrokeDraw(lAxis, baseY - apexY, p1);
    gAxes.appendChild(lAxis);

    if (p > 0.06) {
      const popAx = getPopStyle(p, 0.06);
      gLabels.innerHTML += `
        <g style="${popAx}"><text x="${-halfW - 14}" y="${baseY + 5}" class="pt-label" font-weight="bold">A</text></g>
        <g style="${popAx}"><text x="${halfW + 8}" y="${baseY + 5}" class="pt-label" font-weight="bold">B</text></g>
        <g style="${popAx}"><text x="-4" y="${baseY + 15}" class="pt-label" font-weight="bold" fill="#64748b">O</text></g>
        <g style="${popAx}"><text x="6" y="${baseY - h_px - 4}" class="pt-label" font-weight="bold">V</text></g>
        <g style="${popAx}"><text x="-4" y="${apexY - 10}" class="pt-label" font-weight="bold">C</text></g>
      `;
    }
  }

  // Phase 2: Enclosing Triangle ABC (0.12 -> 0.24)
  if (p > 0.12) {
    const p2 = Math.min(1.0, (p - 0.12) / 0.12);
    hudTool = "📐 Ruler (2H Pencil)";
    hudText = "Step 2: Join A to C and B to C to form the tangent boundary triangle ABC.";

    const lAC = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAC.setAttribute("x1", -halfW); lAC.setAttribute("y1", baseY);
    lAC.setAttribute("x2", 0); lAC.setAttribute("y2", apexY);
    lAC.setAttribute("class", "proj-line");
    setStrokeDraw(lAC, slantLen, p2);
    gConstruction.appendChild(lAC);

    const lBC = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lBC.setAttribute("x1", halfW); lBC.setAttribute("y1", baseY);
    lBC.setAttribute("x2", 0); lBC.setAttribute("y2", apexY);
    lBC.setAttribute("class", "proj-line");
    setStrokeDraw(lBC, slantLen, p2);
    gConstruction.appendChild(lBC);
  }

  // Phase 3: 10 Equal Divisions on AC and CB with Acute-Angle Construction Lines (0.24 -> 0.40)
  if (p > 0.24) {
    const p3 = Math.min(1.0, (p - 0.24) / 0.16);
    hudTool = "📐 Drafter & Divider (Acute-Angle Division)";
    hudText = "Step 3: Divide AC (1..10 from A to C) and CB (1..10 from C to B) into 10 equal parts using acute-angle parallel lines.";

    // Left auxiliary acute ray from C downward-left
    const auxLAng = Math.atan2(baseY - apexY, -halfW) - 0.36;
    const auxLen = slantLen * 0.92;
    const auxLX = 0 + auxLen * Math.cos(auxLAng);
    const auxLY = apexY + auxLen * Math.sin(auxLAng);

    const lAuxL = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAuxL.setAttribute("x1", 0); lAuxL.setAttribute("y1", apexY);
    lAuxL.setAttribute("x2", auxLX); lAuxL.setAttribute("y2", auxLY);
    lAuxL.setAttribute("class", "proj-line");
    lAuxL.setAttribute("style", "stroke:#cbd5e1; stroke-width:0.6;");
    setStrokeDraw(lAuxL, auxLen, Math.min(1.0, p3 / 0.3));
    gConstruction.appendChild(lAuxL);

    // Right auxiliary acute ray from C downward-right
    const auxRAng = Math.atan2(baseY - apexY, halfW) - 0.36;
    const auxRX = 0 + auxLen * Math.cos(auxRAng);
    const auxRY = apexY + auxLen * Math.sin(auxRAng);

    const lAuxR = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAuxR.setAttribute("x1", 0); lAuxR.setAttribute("y1", apexY);
    lAuxR.setAttribute("x2", auxRX); lAuxR.setAttribute("y2", auxRY);
    lAuxR.setAttribute("class", "proj-line");
    lAuxR.setAttribute("style", "stroke:#cbd5e1; stroke-width:0.6;");
    setStrokeDraw(lAuxR, auxLen, Math.min(1.0, p3 / 0.3));
    gConstruction.appendChild(lAuxR);

    let divHtml = "";
    for (let i = 1; i <= divCount; i++) {
      if (p3 >= (i - 1) / divCount) {
        const frac = i / divCount;
        // AC numbered 1..10 from A towards C
        const acX = -halfW + frac * halfW;
        const acY = baseY + frac * (apexY - baseY);
        const auxPtLX = (1 - frac) * auxLX;
        const auxPtLY = apexY + (1 - frac) * (auxLY - apexY);

        const parL = document.createElementNS("http://www.w3.org/2000/svg", "line");
        parL.setAttribute("x1", auxPtLX); parL.setAttribute("y1", auxPtLY);
        parL.setAttribute("x2", acX); parL.setAttribute("y2", acY);
        parL.setAttribute("class", "proj-line");
        parL.setAttribute("style", "stroke:#cbd5e1; stroke-width:0.55;");
        gConstruction.appendChild(parL);

        // CB numbered 1..10 from C towards B
        const cbX = 0 + frac * halfW;
        const cbY = apexY + frac * (baseY - apexY);
        const auxPtRX = frac * auxRX;
        const auxPtRY = apexY + frac * (auxRY - apexY);

        const parR = document.createElementNS("http://www.w3.org/2000/svg", "line");
        parR.setAttribute("x1", auxPtRX); parR.setAttribute("y1", auxPtRY);
        parR.setAttribute("x2", cbX); parR.setAttribute("y2", cbY);
        parR.setAttribute("class", "proj-line");
        parR.setAttribute("style", "stroke:#cbd5e1; stroke-width:0.55;");
        gConstruction.appendChild(parR);

        if (i < divCount) {
          divHtml += `
            <circle cx="${acX}" cy="${acY}" r="1.5" class="locus-dot"/>
            <text x="${acX - 11}" y="${acY + 2}" class="pt-label" style="font-size:7px;">${i}</text>
            <circle cx="${cbX}" cy="${cbY}" r="1.5" class="locus-dot"/>
            <text x="${cbX + 6}" y="${cbY + 2}" class="pt-label" style="font-size:7px;">${i}</text>
          `;
        }
      }
    }
    gLabels.innerHTML += divHtml;
  }

  // Phase 4: Slow Tangent-by-Tangent Envelope Lines (1-1 to 9-9) (0.40 -> 0.76)
  if (p > 0.40) {
    const phaseStart = 0.40;
    const phaseSpan = 0.36;
    const numTangents = divCount - 1; // 9 lines
    const perSpan = phaseSpan / numTangents;

    for (let i = 1; i <= numTangents; i++) {
      const tStart = phaseStart + (i - 1) * perSpan;
      if (p <= tStart) break;

      const sp = Math.min(1.0, (p - tStart) / perSpan);
      const frac = i / divCount;
      const p1x = -halfW + frac * halfW;
      const p1y = baseY + frac * (apexY - baseY);
      const p2x = 0 + frac * halfW;
      const p2y = apexY + frac * (baseY - apexY);
      const isCurrent = sp < 1.0 && p < 0.76;

      if (isCurrent) {
        hudTool = "📐 Straightedge (Tangent Envelope)";
        hudText = `Step 4.${i}: Join point ${i} on AC to point ${i} on CB.`;
      }

      const tLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
      tLine.setAttribute("x1", p1x); tLine.setAttribute("y1", p1y);
      tLine.setAttribute("x2", p2x); tLine.setAttribute("y2", p2y);
      tLine.setAttribute("class", "proj-line");
      if (isCurrent) tLine.setAttribute("style", "stroke:#2563eb; stroke-width:1.25;");
      setStrokeDraw(tLine, Math.hypot(p2x - p1x, p2y - p1y), sp);
      gConstruction.appendChild(tLine);
    }
  }

  // Phase 5: Bold HB Parabola Curve tangent to all lines (0.76 -> 0.90)
  if (p > 0.76) {
    const pCrv = Math.min(1.0, (p - 0.76) / 0.14);
    hudTool = "🖋️ French Curve (HB Pencil 0.5 mm)";
    hudText = "Step 5: Draw smooth parabola from A through V to B tangent to every construction line.";

    const steps = 100;
    let d = "";
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const px = -halfW + u * base_px;
      const py = baseY - h_px * (1 - Math.pow(px / halfW, 2));
      d += (s === 0 ? "M " : "L ") + px.toFixed(2) + " " + py.toFixed(2) + " ";
    }
    const cPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    cPath.setAttribute("d", d); cPath.setAttribute("class", "ellipse-curve");
    const arcLen = cPath.getTotalLength ? (cPath.getTotalLength() || 450) : 450;
    setStrokeDraw(cPath, arcLen, pCrv);
    gCurve.appendChild(cPath);
  }

  // Phase 6: Dimensions (100 base & 40 height) (0.90 -> 1.00)
  if (p > 0.90) {
    const pDim = Math.min(1.0, (p - 0.90) / 0.10);
    const popDim = getPopStyle(p, 0.92);
    hudTool = "📏 Ruler & 2H Pencil";
    hudText = `Complete! Tangent Parabola drawn for Base = ${base} mm, Axis = ${height} mm.`;

    const dBase = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dBase.setAttribute("x1", -halfW); dBase.setAttribute("y1", baseY + 34);
    dBase.setAttribute("x2", halfW); dBase.setAttribute("y2", baseY + 34);
    dBase.setAttribute("class", "dim-line");
    dBase.setAttribute("marker-start", "url(#arrow-dim-start)");
    dBase.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dBase, base_px, pDim);
    gDimensions.appendChild(dBase);

    [-halfW, halfW].forEach(x => {
      const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ext.setAttribute("x1", x); ext.setAttribute("y1", baseY);
      ext.setAttribute("x2", x); ext.setAttribute("y2", baseY + 40);
      ext.setAttribute("class", "ext-line");
      gDimensions.appendChild(ext);
    });

    const dH = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dH.setAttribute("x1", halfW + 46); dH.setAttribute("y1", baseY);
    dH.setAttribute("x2", halfW + 46); dH.setAttribute("y2", baseY - h_px);
    dH.setAttribute("class", "dim-line");
    dH.setAttribute("marker-start", "url(#arrow-dim-start)");
    dH.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dH, h_px, pDim);
    gDimensions.appendChild(dH);

    [baseY, baseY - h_px].forEach(y => {
      const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ext.setAttribute("x1", y === baseY ? halfW : 0); ext.setAttribute("y1", y);
      ext.setAttribute("x2", halfW + 52); ext.setAttribute("y2", y);
      ext.setAttribute("class", "ext-line");
      gDimensions.appendChild(ext);
    });

    gDimensions.innerHTML += `
      <g transform="translate(0, ${baseY + 34})">
        <g style="${popDim}">
          <rect x="-24" y="-8" width="48" height="16" class="meas-badge-bg"/>
          <text x="0" y="0" class="meas-badge-text" text-anchor="middle">${base.toFixed(0)}</text>
        </g>
      </g>
      <g transform="translate(${halfW + 46}, ${baseY - h_px / 2})">
        <g style="${popDim}">
          <rect x="-8" y="-14" width="16" height="28" class="meas-badge-bg"/>
          <text x="0" y="0" class="meas-badge-text" text-anchor="middle" transform="rotate(-90 0 0)">${height.toFixed(0)}</text>
        </g>
      </g>
    `;
  }

  updateVideoHUD(p, "Tangent Parabola", hudTool, hudText);
}
