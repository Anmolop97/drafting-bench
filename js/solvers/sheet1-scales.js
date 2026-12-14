// ==========================================================================
// SHEET 1: PLAIN & DIAGONAL SCALES WITH ON-SHEET CALCULATIONS
// ==========================================================================

function renderSheetCalculations(gCalc, p, lines) {
  if (!gCalc || p <= 0) return;
  const popBox = getPopStyle(p, 0.01, 0.04);
  const rowStep = 22;
  let rowsHtml = "";
  lines.forEach((line, idx) => {
    const startP = 0.03 + idx * 0.05;
    if (p >= startP) {
      const popL = getPopStyle(p, startP, 0.04);
      const cls = line.highlight ? "calc-line-highlight" : "calc-line";
      rowsHtml += `<g style="${popL}"><text x="14" y="${36 + idx * rowStep}" class="${cls}">${line.text}</text></g>`;
    }
  });
  const boxH = 26 + lines.length * rowStep;
  gCalc.innerHTML = `
    <g style="${popBox}">
      <rect x="0" y="0" width="760" height="${boxH}" class="calc-sheet-box"/>
      <text x="14" y="17" class="calc-sheet-title">CONSTRUCTION &amp; R.F. CALCULATION:</text>
      ${rowsHtml}
    </g>
  `;
}

// --------------------------------------------------------------------------
// SHEET 1 - PROBLEM 1: PLAIN SCALE (1 cm = 1 m, max 6 m, show 4 m 6 dm)
// --------------------------------------------------------------------------
function solvePlainScaleQ1(p) {
  const gCalc = document.getElementById("g-calculations");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  const maxM = 6;
  const lenCm = 6;
  const targetM = 4;
  const targetDm = 6;

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Scale Given</td><td>1 cm represents 1 m</td><td>1 cm : 100 cm</td></tr>
      <tr><td>R.F.</td><td>Dimension of Drawing / Object</td><td>1 / 100</td></tr>
      <tr><td>Length of Scale</td><td>R.F. x Max Distance (6 m = 600 cm)</td><td>6.00 cm (60 mm)</td></tr>
      <tr><td>Main Divisions</td><td>6 equal parts (1 m each)</td><td>1.00 cm / div</td></tr>
      <tr><td>Sub-Divisions (Left)</td><td>10 equal parts (1 dm each)</td><td>1.00 mm / div</td></tr>
      <tr><td>Measured Distance</td><td>4 m right + 6 dm left</td><td>4 m 6 dm (4.60 cm)</td></tr>
    `;
  }

  let hudTool = "✏️ Calculation & 2H Pencil";
  let hudText = "Blank sheet ready.";

  // Phase 1: On-Sheet R.F. & Length Calculation (0.00 -> 0.24)
  renderSheetCalculations(gCalc, p, [
    { text: "a) R.F. = Dimension of Drawing / Dimension of Object = 1 cm / 1 m = 1 / 100" },
    { text: "b) Length of Scale = R.F. x Max Distance = (1 / 100) x 600 cm = 6.0 cm", highlight: true },
    { text: "c) Divide 6 cm into 6 main parts (1 m each); divide 1st part into 10 parts (1 dm each)." }
  ]);
  if (p > 0.0 && p < 0.24) {
    hudTool = "🧮 R.F. & Scale Length Calculation";
    hudText = "Step 1: Calculate R.F. = 1 cm / 1 m = 1/100, and Length of Scale = (1/100) x 600 cm = 6 cm.";
  }

  // Drawn enlarged cleanly on sheet so 1 cm = 72 px (6 cm = 432 px)
  const cmPx = 72;
  const totalW = lenCm * cmPx; // 432
  const barH = 38;
  const leftX = -totalW / 2; // -216
  const botY = 40;
  const topY = botY - barH;

  // Phase 2: Main 6 cm Scale Bar & 6 Equal Divisions (0.24 -> 0.50)
  if (p > 0.24) {
    const p2 = Math.min(1.0, (p - 0.24) / 0.26);
    hudTool = "📐 Mini-Drafter & Acute-Angle Division";
    hudText = "Step 2: Draw 6 cm bar (height ~1 cm) and divide into 6 equal 1 m parts using acute-angle line.";

    const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bar.setAttribute("x", leftX); bar.setAttribute("y", topY);
    bar.setAttribute("width", totalW); bar.setAttribute("height", barH);
    bar.setAttribute("class", "ellipse-curve");
    bar.setAttribute("style", "stroke-width:1.6;");
    setStrokeDraw(bar, 2 * (totalW + barH), Math.min(1.0, p2 / 0.45));
    gCurve.appendChild(bar);

    // Acute-angle division line from bottom-left (leftX, botY)
    const ang = 0.58;
    const auxLen = totalW * 0.85;
    const auxEndX = leftX + auxLen * Math.cos(ang);
    const auxEndY = botY + auxLen * Math.sin(ang);
    const pAux = Math.min(1.0, Math.max(0, (p2 - 0.3) / 0.7));

    const lAux = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAux.setAttribute("x1", leftX); lAux.setAttribute("y1", botY);
    lAux.setAttribute("x2", auxEndX); lAux.setAttribute("y2", auxEndY);
    lAux.setAttribute("class", "proj-line");
    setStrokeDraw(lAux, auxLen, pAux);
    gConstruction.appendChild(lAux);

    for (let i = 1; i <= maxM; i++) {
      if (pAux >= i / maxM) {
        const divX = leftX + i * cmPx;
        const axX = leftX + (i / maxM) * (auxEndX - leftX);
        const axY = botY + (i / maxM) * (auxEndY - botY);

        const par = document.createElementNS("http://www.w3.org/2000/svg", "line");
        par.setAttribute("x1", axX); par.setAttribute("y1", axY);
        par.setAttribute("x2", divX); par.setAttribute("y2", botY);
        par.setAttribute("class", "proj-line");
        gConstruction.appendChild(par);
        gLabels.insertAdjacentHTML("beforeend", `<text x="${axX - 6}" y="${axY + 10}" class="pt-label" style="font-size:7.5px;">${i}'</text>`);

        if (i < maxM) {
          const vDiv = document.createElementNS("http://www.w3.org/2000/svg", "line");
          vDiv.setAttribute("x1", divX); vDiv.setAttribute("y1", botY);
          vDiv.setAttribute("x2", divX); vDiv.setAttribute("y2", topY);
          vDiv.setAttribute("class", "axis-line");
          vDiv.setAttribute("style", "stroke-dasharray:none; stroke-width:0.9;");
          gConstruction.appendChild(vDiv);
        }

        const lbl = i === 1 ? "0" : (i - 1).toString();
        gLabels.insertAdjacentHTML("beforeend", `<text x="${divX}" y="${botY + 13}" class="pt-label" text-anchor="middle">${lbl}</text>`);
      }
    }
    if (pAux > 0.2) {
      gLabels.insertAdjacentHTML("beforeend", `
        <text x="${leftX}" y="${botY + 13}" class="pt-label" text-anchor="middle">10</text>
        <text x="${leftX - 24}" y="${botY + 13}" class="pt-label" style="font-size:8px;">dm</text>
        <text x="${leftX + totalW + 18}" y="${botY + 13}" class="pt-label" style="font-size:8px;">m</text>
      `);
    }
  }

  // Phase 3: Sub-divide Left 1 m Block into 10 Decimeters (0.50 -> 0.78)
  if (p > 0.50) {
    const p3 = Math.min(1.0, (p - 0.50) / 0.28);
    hudTool = "📐 Set-Square (10 Sub-Divisions)";
    hudText = "Step 3: Sub-divide the left 1 m block into 10 equal parts (1 dm each) using steep acute-angle line.";

    const subAuxX = leftX + 20;
    const subAuxY = botY + 150;
    const lSub = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lSub.setAttribute("x1", leftX); lSub.setAttribute("y1", botY);
    lSub.setAttribute("x2", subAuxX); lSub.setAttribute("y2", subAuxY);
    lSub.setAttribute("class", "proj-line");
    setStrokeDraw(lSub, Math.hypot(20, 150), Math.min(1.0, p3 / 0.3));
    gProjectors.appendChild(lSub);

    for (let s = 1; s <= 10; s++) {
      if (p3 >= s / 10) {
        const sx = leftX + cmPx * (1 - s / 10);
        const axX = leftX + ((10 - s) / 10) * 20;
        const axY = botY + ((10 - s) / 10) * 150;

        if (s < 10) {
          const vSub = document.createElementNS("http://www.w3.org/2000/svg", "line");
          vSub.setAttribute("x1", sx); vSub.setAttribute("y1", botY);
          vSub.setAttribute("x2", sx); vSub.setAttribute("y2", topY);
          vSub.setAttribute("class", "proj-line");
          vSub.setAttribute("style", "stroke:#64748b; stroke-width:0.65;");
          gProjectors.appendChild(vSub);

          const parS = document.createElementNS("http://www.w3.org/2000/svg", "line");
          parS.setAttribute("x1", axX); parS.setAttribute("y1", axY);
          parS.setAttribute("x2", sx); parS.setAttribute("y2", botY);
          parS.setAttribute("class", "proj-line");
          parS.setAttribute("style", "stroke:#cbd5e1; stroke-width:0.5;");
          gProjectors.appendChild(parS);
        }
      }
    }
  }

  // Phase 4: Mark & Dimension 4 m 6 dm (0.78 -> 1.00)
  if (p > 0.78) {
    const p4 = Math.min(1.0, (p - 0.78) / 0.22);
    hudTool = "📏 Dimensioning (4 m 6 dm)";
    hudText = "Complete! Mark 6 dm left of 0 and 4 m right of 0 -> Total = 4 m 6 dm (4.6 cm on scale).";

    const xLeftMark = leftX + cmPx * (1 - targetDm / 10); // 6 dm left of 0
    const xRightMark = leftX + (1 + targetM) * cmPx;       // 4 m right of 0
    const dimY = topY - 28;

    [xLeftMark, xRightMark].forEach(x => {
      const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ext.setAttribute("x1", x); ext.setAttribute("y1", topY);
      ext.setAttribute("x2", x); ext.setAttribute("y2", dimY - 6);
      ext.setAttribute("class", "ext-line");
      ext.setAttribute("style", "stroke:#dc2626; stroke-width:0.9;");
      gDimensions.appendChild(ext);
    });

    const dLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dLine.setAttribute("x1", xLeftMark); dLine.setAttribute("y1", dimY);
    dLine.setAttribute("x2", xRightMark); dLine.setAttribute("y2", dimY);
    dLine.setAttribute("class", "dim-line");
    dLine.setAttribute("marker-start", "url(#arrow-dim-start)");
    dLine.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dLine, xRightMark - xLeftMark, p4);
    gDimensions.appendChild(dLine);

    const popM = getPopStyle(p4, 0.35);
    gDimensions.insertAdjacentHTML("beforeend", `
      <g transform="translate(${(xLeftMark + xRightMark) / 2}, ${dimY})">
        <g style="${popM}">
          <rect x="-34" y="-8" width="68" height="16" class="meas-badge-bg" stroke="#dc2626"/>
          <text x="0" y="0" class="meas-badge-text" fill="#b91c1c">${targetM} m ${targetDm} dm</text>
        </g>
      </g>
    `);
  }

  updateVideoHUD(p, "Plain Scale (Q1)", hudTool, hudText);
}

// --------------------------------------------------------------------------
// SHEET 1 - PROBLEM 4: DIAGONAL SCALE (Delhi-Agra 200 km = 5 cm, max 600 km)
// Show: 222 km, 336 km, 459 km, 569 km
// --------------------------------------------------------------------------
function solveDiagonalScaleQ4(p) {
  const gCalc = document.getElementById("g-calculations");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Map Scale</td><td>5 cm represents 200 km</td><td>5 cm : 200 x 10^5 cm</td></tr>
      <tr><td>R.F.</td><td>5 / (200 x 10^5)</td><td>1 / 40,00,000</td></tr>
      <tr><td>Length of Scale</td><td>(1 / 40,00,000) x 600 x 10^5 cm</td><td>15.00 cm (150 mm)</td></tr>
      <tr><td>Main Divisions</td><td>6 equal parts (100 km each)</td><td>2.50 cm / div</td></tr>
      <tr><td>Sub-Divisions &amp; Rows</td><td>10 tens (10 km) x 10 units (1 km)</td><td>10 x 10 Diagonal Grid</td></tr>
      <tr><td>Distances Marked</td><td>222 km, 336 km, 459 km, 569 km</td><td>4 Stacked Arrows</td></tr>
    `;
  }

  let hudTool = "✏️ Calculation & 2H Pencil";
  let hudText = "Blank sheet ready.";

  // Phase 1: On-Sheet R.F. & Length of Scale Calculation (0.00 -> 0.22)
  renderSheetCalculations(gCalc, p, [
    { text: "R.F. = 5 cm / 200 km = 5 / (200 x 1000 x 100) = 1 / 40,00,000" },
    { text: "Length of Scale = R.F. x Max Distance = (1 / 40,00,000) x 600 x 10^5 = 15 cm", highlight: true },
    { text: "Divide 15 cm into 6 parts (100 km each), 1st part into 10 (10 km), height into 10 (1 km)." }
  ]);
  if (p > 0.0 && p < 0.22) {
    hudTool = "🧮 R.F. & Scale Length Calculation";
    hudText = "Step 1: R.F. = 5 cm / 200 km = 1/40,00,000; Length of Scale = (1/40,00,000) x 600 km = 15 cm.";
  }

  // Scale Bar Geometry (15 cm drawn at 34 px/cm -> 510 px wide)
  const blockW = 85;
  const totalW = 6 * blockW; // 510
  const barH = 110;          // 10 rows x 11 px
  const rowH = barH / 10;
  const leftX = -totalW / 2; // -255
  const botY = 145;
  const topY = botY - barH;  // 35

  // Phase 2: Main 15 cm Rectangle, Acute-Angle 6-Part Division & 6 Blocks of 100 km (0.22 -> 0.42)
  if (p > 0.22) {
    const p2 = Math.min(1.0, (p - 0.22) / 0.20);
    hudTool = "📐 Mini-Drafter & Acute-Angle Division";
    hudText = "Step 2: Draw 15 cm rectangle and divide into 6 main blocks (100 km each) using acute-angle line.";

    const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bar.setAttribute("x", leftX); bar.setAttribute("y", topY);
    bar.setAttribute("width", totalW); bar.setAttribute("height", barH);
    bar.setAttribute("class", "ellipse-curve");
    bar.setAttribute("style", "stroke-width:1.5;");
    setStrokeDraw(bar, 2 * (totalW + barH), Math.min(1.0, p2 / 0.35));
    gCurve.appendChild(bar);

    // Acute-angle division ray (6 parts) from bottom-left (leftX, botY) going down-right
    const angMain = 0.50;
    const auxMainLen = 280;
    const auxMainEndX = leftX + auxMainLen * Math.cos(angMain);
    const auxMainEndY = botY + auxMainLen * Math.sin(angMain);
    const pAuxMain = Math.min(1.0, Math.max(0, (p2 - 0.25) / 0.75));

    if (pAuxMain > 0) {
      const lAuxMain = document.createElementNS("http://www.w3.org/2000/svg", "line");
      lAuxMain.setAttribute("x1", leftX); lAuxMain.setAttribute("y1", botY);
      lAuxMain.setAttribute("x2", auxMainEndX); lAuxMain.setAttribute("y2", auxMainEndY);
      lAuxMain.setAttribute("class", "proj-line");
      setStrokeDraw(lAuxMain, auxMainLen, pAuxMain);
      gConstruction.appendChild(lAuxMain);
    }

    for (let i = 1; i <= 6; i++) {
      if (pAuxMain >= i / 6) {
        const divX = leftX + i * blockW;
        const axX = leftX + (i / 6) * (auxMainEndX - leftX);
        const axY = botY + (i / 6) * (auxMainEndY - botY);

        const par = document.createElementNS("http://www.w3.org/2000/svg", "line");
        par.setAttribute("x1", axX); par.setAttribute("y1", axY);
        par.setAttribute("x2", divX); par.setAttribute("y2", botY);
        par.setAttribute("class", "proj-line");
        gConstruction.appendChild(par);
        gLabels.insertAdjacentHTML("beforeend", `<text x="${axX - 4}" y="${axY + 10}" class="pt-label" style="font-size:8px;">${i}'</text>`);

        if (i < 6) {
          const vLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
          vLine.setAttribute("x1", divX); vLine.setAttribute("y1", botY);
          vLine.setAttribute("x2", divX); vLine.setAttribute("y2", topY);
          vLine.setAttribute("class", "axis-line");
          vLine.setAttribute("style", "stroke-dasharray:none; stroke-width:0.9;");
          gConstruction.appendChild(vLine);
        }
      }
    }

    if (p2 > 0.5) {
      const labels = ["100", "0", "100", "200", "300", "400", "500"];
      labels.forEach((lbl, idx) => {
        gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX + idx * blockW}" y="${botY + 13}" class="pt-label" text-anchor="middle">${lbl}</text>`);
      });
      gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX + totalW + 18}" y="${botY + 13}" class="pt-label" style="font-size:8.5px;">km</text>`);
    }
  }

  // Phase 3: Acute-Angle 10-Part Height & Sub-Division + 10 Diagonals (0.42 -> 0.72)
  if (p > 0.42) {
    const p3 = Math.min(1.0, (p - 0.42) / 0.30);
    hudTool = "📐 Diagonal Grid Construction (2H Pencil)";
    hudText = "Step 3: Divide height & 1st block into 10 parts via acute-angle rays, then draw 10 diagonals.";

    // 1) Acute-angle ray for 10 vertical rows (1 km each) from top-left (leftX, topY) going up-left
    const angVert = 3.70;
    const auxVertLen = 140;
    const auxVertEndX = leftX + auxVertLen * Math.cos(angVert);
    const auxVertEndY = topY + auxVertLen * Math.sin(angVert);
    const pAuxVert = Math.min(1.0, p3 / 0.45);

    const lAuxVert = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAuxVert.setAttribute("x1", leftX); lAuxVert.setAttribute("y1", topY);
    lAuxVert.setAttribute("x2", auxVertEndX); lAuxVert.setAttribute("y2", auxVertEndY);
    lAuxVert.setAttribute("class", "proj-line");
    setStrokeDraw(lAuxVert, auxVertLen, pAuxVert);
    gConstruction.appendChild(lAuxVert);

    for (let r = 1; r <= 10; r++) {
      if (pAuxVert >= r / 10) {
        const axX = leftX + (r / 10) * (auxVertEndX - leftX);
        const axY = topY + (r / 10) * (auxVertEndY - topY);
        const targetY = topY + r * rowH;

        const parV = document.createElementNS("http://www.w3.org/2000/svg", "line");
        parV.setAttribute("x1", axX); parV.setAttribute("y1", axY);
        parV.setAttribute("x2", leftX); parV.setAttribute("y2", targetY);
        parV.setAttribute("class", "proj-line");
        gConstruction.appendChild(parV);
        gLabels.insertAdjacentHTML("beforeend", `<text x="${axX - 5}" y="${axY - 4}" class="pt-label" text-anchor="end" style="font-size:7.5px;">${r}</text>`);

        if (r < 10) {
          const y = botY - r * rowH;
          const hLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
          hLine.setAttribute("x1", leftX); hLine.setAttribute("y1", y);
          hLine.setAttribute("x2", leftX + totalW); hLine.setAttribute("y2", y);
          hLine.setAttribute("class", "proj-line");
          hLine.setAttribute("style", "stroke:#94a3b8; stroke-width:0.65;");
          gConstruction.appendChild(hLine);
          gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX - 8}" y="${y + 3}" class="pt-label" text-anchor="end" style="font-size:7.5px;">${r}</text>`);
        }
      }
    }
    gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX - 8}" y="${topY + 3}" class="pt-label" text-anchor="end" style="font-size:7.5px;">10</text>`);

    // 2) Acute-angle ray for 10 sub-divisions (10 km each) from (leftX, botY) going down-left
    const angSub = 2.15;
    const auxSubLen = 140;
    const auxSubEndX = leftX + auxSubLen * Math.cos(angSub);
    const auxSubEndY = botY + auxSubLen * Math.sin(angSub);
    const pAuxSub = Math.min(1.0, Math.max(0, (p3 - 0.20) / 0.45));

    if (pAuxSub > 0) {
      const lAuxSub = document.createElementNS("http://www.w3.org/2000/svg", "line");
      lAuxSub.setAttribute("x1", leftX); lAuxSub.setAttribute("y1", botY);
      lAuxSub.setAttribute("x2", auxSubEndX); lAuxSub.setAttribute("y2", auxSubEndY);
      lAuxSub.setAttribute("class", "proj-line");
      setStrokeDraw(lAuxSub, auxSubLen, pAuxSub);
      gConstruction.appendChild(lAuxSub);
    }

    const subW = blockW / 10;
    for (let k = 1; k <= 10; k++) {
      if (pAuxSub >= k / 10) {
        const axX = leftX + (k / 10) * (auxSubEndX - leftX);
        const axY = botY + (k / 10) * (auxSubEndY - botY);
        const divSubX = leftX + k * subW;

        const parS = document.createElementNS("http://www.w3.org/2000/svg", "line");
        parS.setAttribute("x1", axX); parS.setAttribute("y1", axY);
        parS.setAttribute("x2", divSubX); parS.setAttribute("y2", botY);
        parS.setAttribute("class", "proj-line");
        gConstruction.appendChild(parS);
        gLabels.insertAdjacentHTML("beforeend", `<text x="${axX - 6}" y="${axY + 4}" class="pt-label" text-anchor="end" style="font-size:7.5px;">${k}</text>`);
      }
    }

    // 3) 10 slanted diagonals in left block (joining bottom k*10 to top (k+1)*10)
    for (let k = 0; k < 10; k++) {
      if (p3 >= 0.45 + (k / 10) * 0.55) {
        const xBot = leftX + blockW - k * subW;       // 0, 10, 20... from 0 going left
        const xTop = leftX + blockW - (k + 1) * subW; // shifted 1 step left at top
        const diag = document.createElementNS("http://www.w3.org/2000/svg", "line");
        diag.setAttribute("x1", xBot); diag.setAttribute("y1", botY);
        diag.setAttribute("x2", xTop); diag.setAttribute("y2", topY);
        diag.setAttribute("class", "proj-line");
        diag.setAttribute("style", "stroke:#475569; stroke-width:0.75;");
        gProjectors.appendChild(diag);
      }
    }
    if (p3 > 0.65) {
      gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX + blockW - 5 * subW}" y="${botY + 13}" class="pt-label" text-anchor="middle" style="font-size:7.5px;">50</text>`);
    }
  }

  // Phase 4: Mark 222 km, 336 km, 459 km, 569 km with Circled Points & Stacked Arrows (0.72 -> 1.00)
  if (p > 0.72) {
    const readings = [
      { val: 222, h: 2, t: 2, u: 2, yOff: 22 },
      { val: 336, h: 3, t: 3, u: 6, yOff: 44 },
      { val: 459, h: 4, t: 5, u: 9, yOff: 66 },
      { val: 569, h: 5, t: 6, u: 9, yOff: 88 }
    ];
    const perR = 0.28 / readings.length;

    readings.forEach((rd, idx) => {
      const rStart = 0.72 + idx * perR;
      if (p <= rStart) return;
      const sr = Math.min(1.0, (p - rStart) / perR);
      if (sr < 1.0) {
        hudTool = "🎯 Reading Diagonal Scale";
        hudText = `Step 4.${idx + 1}: Locate ${rd.val} km -> ${rd.h}00 km right of 0, diagonal ${rd.t}0 km, row ${rd.u} km!`;
      } else if (idx === readings.length - 1) {
        hudTool = "📏 Complete (Diagonal Scale Q4)";
        hudText = "Complete! All 4 distances (222 km, 336 km, 459 km, 569 km) marked on 15 cm Diagonal Scale.";
      }

      const subW = blockW / 10;
      const xLeftDot = leftX + blockW - (rd.t + rd.u / 10) * subW;
      const yDot = botY - rd.u * rowH;
      const xRightMark = leftX + (1 + rd.h) * blockW;
      const dimY = topY - rd.yOff;

      // Circled locus dot at exact diagonal intersection
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", xLeftDot); dot.setAttribute("cy", yDot); dot.setAttribute("r", 3.5);
      dot.setAttribute("fill", "none"); dot.setAttribute("stroke", "#dc2626"); dot.setAttribute("stroke-width", "1.3");
      gDimensions.appendChild(dot);

      const cDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      cDot.setAttribute("cx", xLeftDot); cDot.setAttribute("cy", yDot); cDot.setAttribute("r", 1.5);
      cDot.setAttribute("style", "fill:#dc2626 !important;");
      gDimensions.appendChild(cDot);

      // Extension lines up to stacked arrow
      [[xLeftDot, yDot], [xRightMark, topY]].forEach(([ex, ey]) => {
        const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ext.setAttribute("x1", ex); ext.setAttribute("y1", ey);
        ext.setAttribute("x2", ex); ext.setAttribute("y2", dimY - 4);
        ext.setAttribute("class", "ext-line");
        gDimensions.appendChild(ext);
      });

      const dLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
      dLine.setAttribute("x1", xLeftDot); dLine.setAttribute("y1", dimY);
      dLine.setAttribute("x2", xRightMark); dLine.setAttribute("y2", dimY);
      dLine.setAttribute("class", "dim-line");
      dLine.setAttribute("marker-start", "url(#arrow-dim-start)");
      dLine.setAttribute("marker-end", "url(#arrow-dim-end)");
      setStrokeDraw(dLine, xRightMark - xLeftDot, sr);
      gDimensions.appendChild(dLine);

      if (sr > 0.4) {
        gDimensions.insertAdjacentHTML("beforeend", `
          <g transform="translate(${(xLeftDot + xRightMark) / 2}, ${dimY})">
            <rect x="-26" y="-7.5" width="52" height="15" class="meas-badge-bg"/>
            <text x="0" y="0" class="meas-badge-text" style="font-size:8px;">${rd.val} km</text>
          </g>
        `);
      }
    });
  }

  updateVideoHUD(p, "Diagonal Scale (Q4)", hudTool, hudText);
}

// --------------------------------------------------------------------------
// SHEET 1 - PROBLEM 5: DIAGONAL SCALE (Land 1.28 ha = 8 sq cm, show 438 m)
// --------------------------------------------------------------------------
function solveDiagonalScaleQ5(p) {
  const gCalc = document.getElementById("g-calculations");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Area Given</td><td>8 sq cm = 1.28 hectares</td><td>1 sq cm = 1600 sq m</td></tr>
      <tr><td>Linear Scale</td><td>sqrt(1 sq cm) = sqrt(1600 sq m)</td><td>1 cm = 40 m</td></tr>
      <tr><td>R.F.</td><td>1 cm / (40 x 100 cm)</td><td>1 / 4,000</td></tr>
      <tr><td>Length of Scale</td><td>(1 / 4000) x 500 x 100 cm</td><td>12.50 cm (125 mm)</td></tr>
      <tr><td>Main Divisions</td><td>5 equal parts (100 m each)</td><td>2.50 cm / div</td></tr>
      <tr><td>Distance Marked</td><td>400 m + 30 m + 8 m</td><td>438 m</td></tr>
    `;
  }

  let hudTool = "✏️ Calculation & 2H Pencil";
  let hudText = "Blank sheet ready.";

  // Phase 1: Area-to-Linear R.F. Calculation (0.00 -> 0.24)
  renderSheetCalculations(gCalc, p, [
    { text: "a) 1 ha = 10,000 sq m  =>  8 sq cm = 12,800 sq m  =>  1 sq cm = 12,800 / 8 = 1,600 sq m" },
    { text: "b) Linear Scale: sqrt(1 sq cm) = sqrt(1,600 sq m)  =>  1 cm = 40 m" },
    { text: "c) R.F. = 1 cm / 40 m = 1 / (40 x 100) = 1 / 4,000" },
    { text: "d) Max = 500 m  =>  Length of Scale = (1 / 4,000) x 500 x 100 cm = 12.5 cm", highlight: true }
  ]);
  if (p > 0.0 && p < 0.24) {
    hudTool = "🧮 Area-to-Linear R.F. Calculation";
    hudText = "Step 1: sqrt(1.28 ha / 8 sq cm) -> 1 cm = 40 m -> R.F. = 1/4000 -> Length = 12.5 cm (for 500 m).";
  }

  const blockW = 92;
  const totalW = 5 * blockW; // 460
  const barH = 110;
  const rowH = barH / 10;
  const leftX = -totalW / 2;
  const botY = 140;
  const topY = botY - barH;

  if (p > 0.24) {
    const p2 = Math.min(1.0, (p - 0.24) / 0.22);
    hudTool = "📐 Mini-Drafter & Acute-Angle Division";
    hudText = "Step 2: Draw 12.5 cm bar and divide into 5 equal parts (100 m each) using acute-angle line.";

    const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bar.setAttribute("x", leftX); bar.setAttribute("y", topY);
    bar.setAttribute("width", totalW); bar.setAttribute("height", barH);
    bar.setAttribute("class", "ellipse-curve");
    bar.setAttribute("style", "stroke-width:1.5;");
    setStrokeDraw(bar, 2 * (totalW + barH), Math.min(1.0, p2 / 0.35));
    gCurve.appendChild(bar);

    // Acute-angle division ray (5 parts) from bottom-left (leftX, botY) going down-right
    const angMain = 0.50;
    const auxMainLen = 250;
    const auxMainEndX = leftX + auxMainLen * Math.cos(angMain);
    const auxMainEndY = botY + auxMainLen * Math.sin(angMain);
    const pAuxMain = Math.min(1.0, Math.max(0, (p2 - 0.25) / 0.75));

    if (pAuxMain > 0) {
      const lAuxMain = document.createElementNS("http://www.w3.org/2000/svg", "line");
      lAuxMain.setAttribute("x1", leftX); lAuxMain.setAttribute("y1", botY);
      lAuxMain.setAttribute("x2", auxMainEndX); lAuxMain.setAttribute("y2", auxMainEndY);
      lAuxMain.setAttribute("class", "proj-line");
      setStrokeDraw(lAuxMain, auxMainLen, pAuxMain);
      gConstruction.appendChild(lAuxMain);
    }

    for (let i = 1; i <= 5; i++) {
      if (pAuxMain >= i / 5) {
        const divX = leftX + i * blockW;
        const axX = leftX + (i / 5) * (auxMainEndX - leftX);
        const axY = botY + (i / 5) * (auxMainEndY - botY);

        const par = document.createElementNS("http://www.w3.org/2000/svg", "line");
        par.setAttribute("x1", axX); par.setAttribute("y1", axY);
        par.setAttribute("x2", divX); par.setAttribute("y2", botY);
        par.setAttribute("class", "proj-line");
        gConstruction.appendChild(par);
        gLabels.insertAdjacentHTML("beforeend", `<text x="${axX - 4}" y="${axY + 10}" class="pt-label" style="font-size:8px;">${i}'</text>`);

        if (i < 5) {
          const vLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
          vLine.setAttribute("x1", divX); vLine.setAttribute("y1", botY);
          vLine.setAttribute("x2", divX); vLine.setAttribute("y2", topY);
          vLine.setAttribute("class", "axis-line");
          vLine.setAttribute("style", "stroke-dasharray:none; stroke-width:0.9;");
          gConstruction.appendChild(vLine);
        }
      }
    }
    if (p2 > 0.5) {
      ["100", "0", "100", "200", "300", "400"].forEach((lbl, idx) => {
        gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX + idx * blockW}" y="${botY + 13}" class="pt-label" text-anchor="middle">${lbl}</text>`);
      });
      gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX + totalW + 16}" y="${botY + 13}" class="pt-label" style="font-size:8.5px;">m</text>`);
    }
  }

  if (p > 0.46) {
    const p3 = Math.min(1.0, (p - 0.46) / 0.28);
    hudTool = "📐 Diagonal Grid (10 m x 1 m)";
    hudText = "Step 3: Divide height & 1st block into 10 parts via acute-angle rays, then draw 10 diagonals.";

    // 1) Acute-angle ray for 10 vertical rows (1 m each) from top-left (leftX, topY) going up-left
    const angVert = 3.70;
    const auxVertLen = 140;
    const auxVertEndX = leftX + auxVertLen * Math.cos(angVert);
    const auxVertEndY = topY + auxVertLen * Math.sin(angVert);
    const pAuxVert = Math.min(1.0, p3 / 0.45);

    const lAuxVert = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAuxVert.setAttribute("x1", leftX); lAuxVert.setAttribute("y1", topY);
    lAuxVert.setAttribute("x2", auxVertEndX); lAuxVert.setAttribute("y2", auxVertEndY);
    lAuxVert.setAttribute("class", "proj-line");
    setStrokeDraw(lAuxVert, auxVertLen, pAuxVert);
    gConstruction.appendChild(lAuxVert);

    for (let r = 1; r <= 10; r++) {
      if (pAuxVert >= r / 10) {
        const axX = leftX + (r / 10) * (auxVertEndX - leftX);
        const axY = topY + (r / 10) * (auxVertEndY - topY);
        const targetY = topY + r * rowH;

        const parV = document.createElementNS("http://www.w3.org/2000/svg", "line");
        parV.setAttribute("x1", axX); parV.setAttribute("y1", axY);
        parV.setAttribute("x2", leftX); parV.setAttribute("y2", targetY);
        parV.setAttribute("class", "proj-line");
        gConstruction.appendChild(parV);
        gLabels.insertAdjacentHTML("beforeend", `<text x="${axX - 5}" y="${axY - 4}" class="pt-label" text-anchor="end" style="font-size:7.5px;">${r}</text>`);

        if (r < 10) {
          const y = botY - r * rowH;
          const hLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
          hLine.setAttribute("x1", leftX); hLine.setAttribute("y1", y);
          hLine.setAttribute("x2", leftX + totalW); hLine.setAttribute("y2", y);
          hLine.setAttribute("class", "proj-line");
          hLine.setAttribute("style", "stroke:#94a3b8; stroke-width:0.65;");
          gConstruction.appendChild(hLine);
          gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX - 8}" y="${y + 3}" class="pt-label" text-anchor="end" style="font-size:7.5px;">${r}</text>`);
        }
      }
    }
    gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX - 8}" y="${topY + 3}" class="pt-label" text-anchor="end" style="font-size:7.5px;">10</text>`);

    // 2) Acute-angle ray for 10 sub-divisions (10 m each) from (leftX, botY) going down-left
    const angSub = 2.15;
    const auxSubLen = 140;
    const auxSubEndX = leftX + auxSubLen * Math.cos(angSub);
    const auxSubEndY = botY + auxSubLen * Math.sin(angSub);
    const pAuxSub = Math.min(1.0, Math.max(0, (p3 - 0.20) / 0.45));

    if (pAuxSub > 0) {
      const lAuxSub = document.createElementNS("http://www.w3.org/2000/svg", "line");
      lAuxSub.setAttribute("x1", leftX); lAuxSub.setAttribute("y1", botY);
      lAuxSub.setAttribute("x2", auxSubEndX); lAuxSub.setAttribute("y2", auxSubEndY);
      lAuxSub.setAttribute("class", "proj-line");
      setStrokeDraw(lAuxSub, auxSubLen, pAuxSub);
      gConstruction.appendChild(lAuxSub);
    }

    const subW = blockW / 10;
    for (let k = 1; k <= 10; k++) {
      if (pAuxSub >= k / 10) {
        const axX = leftX + (k / 10) * (auxSubEndX - leftX);
        const axY = botY + (k / 10) * (auxSubEndY - botY);
        const divSubX = leftX + k * subW;

        const parS = document.createElementNS("http://www.w3.org/2000/svg", "line");
        parS.setAttribute("x1", axX); parS.setAttribute("y1", axY);
        parS.setAttribute("x2", divSubX); parS.setAttribute("y2", botY);
        parS.setAttribute("class", "proj-line");
        gConstruction.appendChild(parS);
        gLabels.insertAdjacentHTML("beforeend", `<text x="${axX - 6}" y="${axY + 4}" class="pt-label" text-anchor="end" style="font-size:7.5px;">${k}</text>`);
      }
    }

    // 3) 10 slanted diagonals in left block (10 m each)
    for (let k = 0; k < 10; k++) {
      if (p3 >= 0.45 + (k / 10) * 0.55) {
        const xBot = leftX + blockW - k * subW;
        const xTop = leftX + blockW - (k + 1) * subW;
        const diag = document.createElementNS("http://www.w3.org/2000/svg", "line");
        diag.setAttribute("x1", xBot); diag.setAttribute("y1", botY);
        diag.setAttribute("x2", xTop); diag.setAttribute("y2", topY);
        diag.setAttribute("class", "proj-line");
        diag.setAttribute("style", "stroke:#475569; stroke-width:0.75;");
        gProjectors.appendChild(diag);
      }
    }
    if (p3 > 0.65) {
      gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX + blockW - 5 * subW}" y="${botY + 13}" class="pt-label" text-anchor="middle" style="font-size:7.5px;">50</text>`);
    }
  }

  if (p > 0.74) {
    const p4 = Math.min(1.0, (p - 0.74) / 0.26);
    hudTool = "🎯 Reading 438 m on Diagonal Scale";
    hudText = "Complete! Locate 400 m right of 0, diagonal 30 m, row 8 m -> Total = 438 m.";

    const subW = blockW / 10;
    const xLeftDot = leftX + blockW - 3.8 * subW; // 30 m + 8 m
    const yDot = botY - 8 * rowH;
    const xRightMark = leftX + 5 * blockW;        // 400 m
    const dimY = topY - 30;

    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("cx", xLeftDot); dot.setAttribute("cy", yDot); dot.setAttribute("r", 3.5);
    dot.setAttribute("fill", "none"); dot.setAttribute("stroke", "#dc2626"); dot.setAttribute("stroke-width", "1.3");
    gDimensions.appendChild(dot);

    const cDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    cDot.setAttribute("cx", xLeftDot); cDot.setAttribute("cy", yDot); cDot.setAttribute("r", 1.5);
    cDot.setAttribute("style", "fill:#dc2626 !important;");
    gDimensions.appendChild(cDot);

    [[xLeftDot, yDot], [xRightMark, topY]].forEach(([ex, ey]) => {
      const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ext.setAttribute("x1", ex); ext.setAttribute("y1", ey);
      ext.setAttribute("x2", ex); ext.setAttribute("y2", dimY - 4);
      ext.setAttribute("class", "ext-line");
      gDimensions.appendChild(ext);
    });

    const dLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dLine.setAttribute("x1", xLeftDot); dLine.setAttribute("y1", dimY);
    dLine.setAttribute("x2", xRightMark); dLine.setAttribute("y2", dimY);
    dLine.setAttribute("class", "dim-line");
    dLine.setAttribute("marker-start", "url(#arrow-dim-start)");
    dLine.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dLine, xRightMark - xLeftDot, p4);
    gDimensions.appendChild(dLine);

    if (p4 > 0.4) {
      gDimensions.insertAdjacentHTML("beforeend", `
        <g transform="translate(${(xLeftDot + xRightMark) / 2}, ${dimY})">
          <rect x="-26" y="-8" width="52" height="16" class="meas-badge-bg" stroke="#dc2626"/>
          <text x="0" y="0" class="meas-badge-text" fill="#b91c1c">438 m</text>
        </g>
      `);
    }
  }

  updateVideoHUD(p, "Diagonal Scale (Q5)", hudTool, hudText);
}

// --------------------------------------------------------------------------
// SHEET 1 - PROBLEM 2: PLAIN SCALE (45 cm = 36 km, max 12 km, show 8.3 km)
// --------------------------------------------------------------------------
function solvePlainScaleQ2(p) {
  const gCalc = document.getElementById("g-calculations");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  const maxKm = 12;
  const targetKm = 8;
  const targetHm = 3;

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Map Scale</td><td>45 cm represents 36 km</td><td>45 cm : 36 x 10^5 cm</td></tr>
      <tr><td>R.F.</td><td>45 / (36 x 1000 x 100)</td><td>1 / 80,000</td></tr>
      <tr><td>Length of Scale</td><td>(1 / 80,000) x 12 x 10^5 cm</td><td>15.00 cm (150 mm)</td></tr>
      <tr><td>Main Divisions</td><td>12 equal parts (1 km each)</td><td>1.25 cm / div</td></tr>
      <tr><td>Sub-Divisions (Left)</td><td>10 equal parts (1 hm each)</td><td>1.25 mm / div</td></tr>
      <tr><td>Measured Distance</td><td>8 km right + 3 hm left</td><td>8 km 3 hm (8.3 km)</td></tr>
    `;
  }

  let hudTool = "✏️ Calculation & 2H Pencil";
  let hudText = "Blank sheet ready.";

  renderSheetCalculations(gCalc, p, [
    { text: "a) R.F. = 45 cm / 36 km = 45 / (36 x 1000 x 100) = 1 / 80,000" },
    { text: "b) Length of Scale = (1 / 80,000) x 12 km = (1 / 80,000) x 12 x 10^5 = 15.0 cm", highlight: true },
    { text: "c) Divide 15 cm into 12 parts (1 km each); divide 1st part into 10 parts (1 hm each)." }
  ]);
  if (p > 0.0 && p < 0.24) {
    hudTool = "🧮 R.F. & Scale Length Calculation";
    hudText = "Step 1: R.F. = 45 cm / 36 km = 1/80,000; Length of Scale = (1/80,000) x 12 km = 15 cm.";
  }

  const divW = 42;
  const totalW = maxKm * divW; // 504
  const barH = 38;
  const leftX = -totalW / 2;   // -252
  const botY = 40;
  const topY = botY - barH;

  if (p > 0.24) {
    const p2 = Math.min(1.0, (p - 0.24) / 0.26);
    hudTool = "📐 Mini-Drafter & Acute-Angle Division";
    hudText = "Step 2: Draw 15 cm bar and divide into 12 equal parts (1 km each) using acute-angle line.";

    const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bar.setAttribute("x", leftX); bar.setAttribute("y", topY);
    bar.setAttribute("width", totalW); bar.setAttribute("height", barH);
    bar.setAttribute("class", "ellipse-curve");
    bar.setAttribute("style", "stroke-width:1.6;");
    setStrokeDraw(bar, 2 * (totalW + barH), Math.min(1.0, p2 / 0.45));
    gCurve.appendChild(bar);

    const ang = 0.54;
    const auxLen = totalW * 0.88;
    const auxEndX = leftX + auxLen * Math.cos(ang);
    const auxEndY = botY + auxLen * Math.sin(ang);
    const pAux = Math.min(1.0, Math.max(0, (p2 - 0.3) / 0.7));

    const lAux = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAux.setAttribute("x1", leftX); lAux.setAttribute("y1", botY);
    lAux.setAttribute("x2", auxEndX); lAux.setAttribute("y2", auxEndY);
    lAux.setAttribute("class", "proj-line");
    setStrokeDraw(lAux, auxLen, pAux);
    gConstruction.appendChild(lAux);

    for (let i = 1; i <= maxKm; i++) {
      if (pAux >= i / maxKm) {
        const divX = leftX + i * divW;
        const axX = leftX + (i / maxKm) * (auxEndX - leftX);
        const axY = botY + (i / maxKm) * (auxEndY - botY);

        const par = document.createElementNS("http://www.w3.org/2000/svg", "line");
        par.setAttribute("x1", axX); par.setAttribute("y1", axY);
        par.setAttribute("x2", divX); par.setAttribute("y2", botY);
        par.setAttribute("class", "proj-line");
        gConstruction.appendChild(par);
        gLabels.insertAdjacentHTML("beforeend", `<text x="${axX - 5}" y="${axY + 10}" class="pt-label" style="font-size:7px;">${i}</text>`);

        if (i < maxKm) {
          const vDiv = document.createElementNS("http://www.w3.org/2000/svg", "line");
          vDiv.setAttribute("x1", divX); vDiv.setAttribute("y1", botY);
          vDiv.setAttribute("x2", divX); vDiv.setAttribute("y2", topY);
          vDiv.setAttribute("class", "axis-line");
          vDiv.setAttribute("style", "stroke-dasharray:none; stroke-width:0.9;");
          gConstruction.appendChild(vDiv);
        }

        const lbl = i === 1 ? "0" : (i - 1).toString();
        gLabels.insertAdjacentHTML("beforeend", `<text x="${divX}" y="${botY + 13}" class="pt-label" text-anchor="middle" style="font-size:8px;">${lbl}</text>`);
      }
    }
    if (pAux > 0.2) {
      gLabels.insertAdjacentHTML("beforeend", `
        <text x="${leftX}" y="${botY + 13}" class="pt-label" text-anchor="middle" style="font-size:8px;">10</text>
        <text x="${leftX - 22}" y="${botY + 13}" class="pt-label" style="font-size:8px;">hm</text>
        <text x="${leftX + totalW + 18}" y="${botY + 13}" class="pt-label" style="font-size:8px;">km</text>
      `);
    }
  }

  if (p > 0.50) {
    const p3 = Math.min(1.0, (p - 0.50) / 0.28);
    hudTool = "📐 Set-Square (10 Hectometer Sub-Divisions)";
    hudText = "Step 3: Sub-divide the left 1 km block into 10 equal parts (1 hm each).";

    const subAuxX = leftX + 18;
    const subAuxY = botY + 145;
    const lSub = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lSub.setAttribute("x1", leftX); lSub.setAttribute("y1", botY);
    lSub.setAttribute("x2", subAuxX); lSub.setAttribute("y2", subAuxY);
    lSub.setAttribute("class", "proj-line");
    setStrokeDraw(lSub, Math.hypot(18, 145), Math.min(1.0, p3 / 0.3));
    gProjectors.appendChild(lSub);

    for (let s = 1; s < 10; s++) {
      if (p3 >= s / 10) {
        const sx = leftX + divW * (1 - s / 10);
        const axX = leftX + ((10 - s) / 10) * 18;
        const axY = botY + ((10 - s) / 10) * 145;

        const vSub = document.createElementNS("http://www.w3.org/2000/svg", "line");
        vSub.setAttribute("x1", sx); vSub.setAttribute("y1", botY);
        vSub.setAttribute("x2", sx); vSub.setAttribute("y2", topY);
        vSub.setAttribute("class", "proj-line");
        vSub.setAttribute("style", "stroke:#64748b; stroke-width:0.65;");
        gProjectors.appendChild(vSub);

        const parS = document.createElementNS("http://www.w3.org/2000/svg", "line");
        parS.setAttribute("x1", axX); parS.setAttribute("y1", axY);
        parS.setAttribute("x2", sx); parS.setAttribute("y2", botY);
        parS.setAttribute("class", "proj-line");
        parS.setAttribute("style", "stroke:#cbd5e1; stroke-width:0.5;");
        gProjectors.appendChild(parS);
      }
    }
  }

  if (p > 0.78) {
    const p4 = Math.min(1.0, (p - 0.78) / 0.22);
    hudTool = "📏 Dimensioning (8 km 3 hm)";
    hudText = "Complete! Mark 3 hm left of 0 and 8 km right of 0 -> Total = 8 km 3 hm (8.3 km).";

    const xLeftMark = leftX + divW * (1 - targetHm / 10);
    const xRightMark = leftX + (1 + targetKm) * divW;
    const dimY = topY - 28;

    [xLeftMark, xRightMark].forEach(x => {
      const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ext.setAttribute("x1", x); ext.setAttribute("y1", topY);
      ext.setAttribute("x2", x); ext.setAttribute("y2", dimY - 6);
      ext.setAttribute("class", "ext-line");
      ext.setAttribute("style", "stroke:#dc2626; stroke-width:0.9;");
      gDimensions.appendChild(ext);
    });

    const dLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dLine.setAttribute("x1", xLeftMark); dLine.setAttribute("y1", dimY);
    dLine.setAttribute("x2", xRightMark); dLine.setAttribute("y2", dimY);
    dLine.setAttribute("class", "dim-line");
    dLine.setAttribute("marker-start", "url(#arrow-dim-start)");
    dLine.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dLine, xRightMark - xLeftMark, p4);
    gDimensions.appendChild(dLine);

    const popM = getPopStyle(p4, 0.35);
    gDimensions.insertAdjacentHTML("beforeend", `
      <g transform="translate(${(xLeftMark + xRightMark) / 2}, ${dimY})">
        <g style="${popM}">
          <rect x="-36" y="-8" width="72" height="16" class="meas-badge-bg" stroke="#dc2626"/>
          <text x="0" y="0" class="meas-badge-text" fill="#b91c1c">${targetKm} km ${targetHm} hm</text>
        </g>
      </g>
    `);
  }

  updateVideoHUD(p, "Plain Scale (Q2)", hudTool, hudText);
}

// --------------------------------------------------------------------------
// SHEET 1 - DYNAMIC AUTO-SOLVED PLAIN / DIAGONAL SCALE (ANY EXAM QUESTION)
// --------------------------------------------------------------------------
function solveDynamicScale(p) {
  const ds = state.dynScale;
  if (!ds) {
    solvePlainScaleQ1(p);
    return;
  }

  const gCalc = document.getElementById("g-calculations");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  const isDiag = ds.type === "diagonal";
  const mainDivs = Math.max(2, Math.min(12, ds.mainDivs || 6));
  const mainStep = ds.mainStep || 1;
  const maxTotal = mainDivs * mainStep;

  if (ledgerBody) {
    const readingsStr = (ds.readings && ds.readings.length)
      ? ds.readings.map(r => r.label).join(", ")
      : "—";
    ledgerBody.innerHTML = `
      <tr><td>Scale Type</td><td>${isDiag ? "Diagonal Scale (3 units)" : "Plain Scale (2 units)"}</td><td>${ds.mainUnit} / ${ds.subUnit}</td></tr>
      <tr><td>R.F.</td><td>${ds.rfFormula}</td><td>1 / ${ds.rfDenom.toLocaleString()}</td></tr>
      <tr><td>Length of Scale</td><td>R.F. x ${maxTotal} ${ds.mainUnit}</td><td>${ds.lengthCm.toFixed(2)} cm</td></tr>
      <tr><td>Main Divisions</td><td>${mainDivs} equal parts (${mainStep} ${ds.mainUnit} each)</td><td>${(ds.lengthCm / mainDivs).toFixed(2)} cm / div</td></tr>
      <tr><td>Sub-Divisions</td><td>Left block into 10 parts${isDiag ? " x 10 rows" : ""}</td><td>${(mainStep / 10).toFixed(mainStep < 10 ? 1 : 0)} ${ds.mainUnit} / sub</td></tr>
      <tr><td>Target Reading(s)</td><td>Marked on scale</td><td>${readingsStr}</td></tr>
    `;
  }

  let hudTool = "🧮 R.F. & Scale Length Calculation";
  let hudText = "Step 1: Compute R.F. and Length of Scale.";

  renderSheetCalculations(gCalc, p, [
    { text: `a) R.F. = ${ds.rfFormula}` },
    { text: `b) Length of Scale = ${ds.lengthFormula}`, highlight: true },
    { text: `c) Divide ${ds.lengthCm.toFixed(1)} cm into ${mainDivs} parts (${mainStep} ${ds.mainUnit} each); subdivide 1st part into 10${isDiag ? " (diag. 10 rows)" : ""}.` }
  ]);

  const totalW = Math.min(480, Math.max(340, ds.lengthCm * 30));
  const blockW = totalW / mainDivs;
  const barH = isDiag ? 140 : 38;
  const leftX = -totalW / 2;
  const botY = isDiag ? 95 : 40;
  const topY = botY - barH;

  // Phase 2: Main Bar + Acute-Angle Division (0.24 -> 0.50)
  if (p > 0.24) {
    const p2 = Math.min(1.0, (p - 0.24) / 0.26);
    hudTool = "📐 Mini-Drafter & Acute-Angle Division";
    hudText = `Step 2: Draw ${ds.lengthCm.toFixed(1)} cm bar and divide into ${mainDivs} equal parts (${mainStep} ${ds.mainUnit} each).`;

    const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bar.setAttribute("x", leftX); bar.setAttribute("y", topY);
    bar.setAttribute("width", totalW); bar.setAttribute("height", barH);
    bar.setAttribute("class", "ellipse-curve");
    bar.setAttribute("style", "stroke-width:1.6;");
    setStrokeDraw(bar, 2 * (totalW + barH), Math.min(1.0, p2 / 0.45));
    gCurve.appendChild(bar);

    const ang = 0.56;
    const auxLen = totalW * 0.85;
    const auxEndX = leftX + auxLen * Math.cos(ang);
    const auxEndY = botY + auxLen * Math.sin(ang);
    const pAux = Math.min(1.0, Math.max(0, (p2 - 0.3) / 0.7));

    const lAux = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lAux.setAttribute("x1", leftX); lAux.setAttribute("y1", botY);
    lAux.setAttribute("x2", auxEndX); lAux.setAttribute("y2", auxEndY);
    lAux.setAttribute("class", "proj-line");
    setStrokeDraw(lAux, auxLen, pAux);
    gConstruction.appendChild(lAux);

    for (let i = 1; i <= mainDivs; i++) {
      if (pAux >= i / mainDivs) {
        const divX = leftX + i * blockW;
        const axX = leftX + (i / mainDivs) * (auxEndX - leftX);
        const axY = botY + (i / mainDivs) * (auxEndY - botY);

        const par = document.createElementNS("http://www.w3.org/2000/svg", "line");
        par.setAttribute("x1", axX); par.setAttribute("y1", axY);
        par.setAttribute("x2", divX); par.setAttribute("y2", botY);
        par.setAttribute("class", "proj-line");
        gConstruction.appendChild(par);

        if (i < mainDivs) {
          const vDiv = document.createElementNS("http://www.w3.org/2000/svg", "line");
          vDiv.setAttribute("x1", divX); vDiv.setAttribute("y1", botY);
          vDiv.setAttribute("x2", divX); vDiv.setAttribute("y2", topY);
          vDiv.setAttribute("class", "axis-line");
          vDiv.setAttribute("style", "stroke-dasharray:none; stroke-width:0.9;");
          gConstruction.appendChild(vDiv);
        }

        const lbl = ((i - 1) * mainStep).toString();
        gLabels.insertAdjacentHTML("beforeend", `<text x="${divX}" y="${botY + 13}" class="pt-label" text-anchor="middle">${lbl}</text>`);
      }
    }
    if (pAux > 0.2) {
      const leftTopLbl = isDiag ? mainStep.toString() : "10";
      gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX}" y="${botY + 13}" class="pt-label" text-anchor="middle">${leftTopLbl}</text>`);
      gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX - 24}" y="${botY + 13}" class="pt-label" style="font-size:8px;">${ds.subUnit}</text>`);
      gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX + totalW + 16}" y="${botY + 13}" class="pt-label" style="font-size:8px;">${ds.mainUnit}</text>`);
    }
  }

  // Phase 3: Sub-divide Left Block (0.50 -> 0.76)
  if (p > 0.50) {
    const p3 = Math.min(1.0, (p - 0.50) / 0.26);
    const subW = blockW / 10;

    if (isDiag) {
      hudTool = "📐 Horizontal Rows & 10 Diagonals";
      hudText = "Step 3: Draw 10 horizontal rows, divide 1st block into 10 parts, and join diagonals.";
      const rowH = barH / 10;

      for (let r = 1; r <= 9; r++) {
        if (p3 >= (r / 10) * 0.45) {
          const ry = botY - r * rowH;
          const hLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
          hLine.setAttribute("x1", leftX); hLine.setAttribute("y1", ry);
          hLine.setAttribute("x2", leftX + totalW); hLine.setAttribute("y2", ry);
          hLine.setAttribute("class", "axis-line");
          hLine.setAttribute("style", "stroke-dasharray:none; stroke-width:0.65; stroke:#94a3b8;");
          gConstruction.appendChild(hLine);
          gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX - 8}" y="${ry + 3}" class="pt-label" text-anchor="end" style="font-size:7.5px;">${r}</text>`);
        }
      }
      gLabels.insertAdjacentHTML("beforeend", `<text x="${leftX - 8}" y="${topY + 3}" class="pt-label" text-anchor="end" style="font-size:7.5px;">10</text>`);

      for (let k = 0; k < 10; k++) {
        if (p3 >= 0.45 + (k / 10) * 0.55) {
          const xBot = leftX + blockW - k * subW;
          const xTop = leftX + blockW - (k + 1) * subW;
          const diag = document.createElementNS("http://www.w3.org/2000/svg", "line");
          diag.setAttribute("x1", xBot); diag.setAttribute("y1", botY);
          diag.setAttribute("x2", xTop); diag.setAttribute("y2", topY);
          diag.setAttribute("class", "proj-line");
          diag.setAttribute("style", "stroke:#475569; stroke-width:0.75;");
          gProjectors.appendChild(diag);
        }
      }
    } else {
      hudTool = "📐 Set-Square (10 Sub-Divisions)";
      hudText = `Step 3: Sub-divide the left block into 10 equal parts (${ds.subUnit}).`;
      const subAuxX = leftX + 20;
      const subAuxY = botY + 130;
      const lSub = document.createElementNS("http://www.w3.org/2000/svg", "line");
      lSub.setAttribute("x1", leftX); lSub.setAttribute("y1", botY);
      lSub.setAttribute("x2", subAuxX); lSub.setAttribute("y2", subAuxY);
      lSub.setAttribute("class", "proj-line");
      setStrokeDraw(lSub, Math.hypot(20, 130), Math.min(1.0, p3 / 0.3));
      gProjectors.appendChild(lSub);

      for (let s = 1; s <= 10; s++) {
        if (p3 >= s / 10) {
          const sx = leftX + blockW * (1 - s / 10);
          const axX = leftX + ((10 - s) / 10) * 20;
          const axY = botY + ((10 - s) / 10) * 130;
          if (s < 10) {
            const vSub = document.createElementNS("http://www.w3.org/2000/svg", "line");
            vSub.setAttribute("x1", sx); vSub.setAttribute("y1", botY);
            vSub.setAttribute("x2", sx); vSub.setAttribute("y2", topY);
            vSub.setAttribute("class", "proj-line");
            vSub.setAttribute("style", "stroke:#475569; stroke-width:0.7;");
            gProjectors.appendChild(vSub);
          }
          const pSub = document.createElementNS("http://www.w3.org/2000/svg", "line");
          pSub.setAttribute("x1", axX); pSub.setAttribute("y1", axY);
          pSub.setAttribute("x2", sx); pSub.setAttribute("y2", botY);
          pSub.setAttribute("class", "proj-line");
          pSub.setAttribute("style", "stroke:#94a3b8; stroke-width:0.65;");
          gProjectors.appendChild(pSub);
        }
      }
    }
  }

  // Phase 4: Mark Target Readings (0.76 -> 1.00)
  if (p > 0.76 && ds.readings && ds.readings.length > 0) {
    const p4 = Math.min(1.0, (p - 0.76) / 0.24);
    hudTool = "🎯 Marking Target Reading(s)";
    hudText = `Complete! Marked ${ds.readings.map(r => r.label).join(", ")} on the scale.`;

    const subW = blockW / 10;
    const rowH = barH / 10;
    ds.readings.forEach((rd, idx) => {
      const rightBlocks = Math.min(mainDivs - 1, Math.max(0, Math.floor(rd.value / mainStep)));
      const rem = Math.max(0, rd.value - rightBlocks * mainStep);
      const xRightMark = leftX + (1 + rightBlocks) * blockW;

      let xLeftMark, yLeftMark;
      if (isDiag) {
        const sub100 = Math.round((rem / mainStep) * 100);
        const tens = Math.floor(sub100 / 10);
        const ones = sub100 % 10;
        xLeftMark = leftX + blockW - (tens + ones / 10) * subW;
        yLeftMark = botY - ones * rowH;

        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", xLeftMark); dot.setAttribute("cy", yLeftMark); dot.setAttribute("r", 3.5);
        dot.setAttribute("fill", "none"); dot.setAttribute("stroke", "#dc2626"); dot.setAttribute("stroke-width", "1.3");
        gDimensions.appendChild(dot);

        const cDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        cDot.setAttribute("cx", xLeftMark); cDot.setAttribute("cy", yLeftMark); cDot.setAttribute("r", 1.5);
        cDot.setAttribute("style", "fill:#dc2626 !important;");
        gDimensions.appendChild(cDot);
      } else {
        xLeftMark = leftX + blockW * (1 - rem / mainStep);
        yLeftMark = topY;
      }

      const dimY = topY - 26 - idx * 24;
      [[xLeftMark, yLeftMark], [xRightMark, topY]].forEach(([ex, ey]) => {
        const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ext.setAttribute("x1", ex); ext.setAttribute("y1", ey);
        ext.setAttribute("x2", ex); ext.setAttribute("y2", dimY - 4);
        ext.setAttribute("class", "ext-line");
        gDimensions.appendChild(ext);
      });

      const dLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
      dLine.setAttribute("x1", xLeftMark); dLine.setAttribute("y1", dimY);
      dLine.setAttribute("x2", xRightMark); dLine.setAttribute("y2", dimY);
      dLine.setAttribute("class", "dim-line");
      dLine.setAttribute("marker-start", "url(#arrow-dim-start)");
      dLine.setAttribute("marker-end", "url(#arrow-dim-end)");
      setStrokeDraw(dLine, Math.max(1, xRightMark - xLeftMark), p4);
      gDimensions.appendChild(dLine);

      if (p4 > 0.35) {
        const bw = Math.max(54, rd.label.length * 7 + 14);
        gDimensions.insertAdjacentHTML("beforeend", `
          <g transform="translate(${(xLeftMark + xRightMark) / 2}, ${dimY})">
            <rect x="${-bw / 2}" y="-8" width="${bw}" height="16" class="meas-badge-bg" stroke="#dc2626"/>
            <text x="0" y="0" class="meas-badge-text" fill="#b91c1c">${rd.label}</text>
          </g>
        `);
      }
    });
  }

  updateVideoHUD(p, isDiag ? "Diagonal Scale (Auto)" : "Plain Scale (Auto)", hudTool, hudText);
}
