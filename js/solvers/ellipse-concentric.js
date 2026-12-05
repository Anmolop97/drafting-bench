// ==========================================================================
// METHOD 1: ELLIPSE (CONCENTRIC CIRCLE METHOD - Q1: 130x80 mm)
// ==========================================================================

function solveEllipseConcentric(p) {
  const gAxes = document.getElementById("g-axes");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  const major = state.major || 130;
  const minor = state.minor || 80;
  const a_mm = major / 2;
  const b_mm = minor / 2;
  const a_px = a_mm * MM_TO_PX * state.scale;
  const b_px = b_mm * MM_TO_PX * state.scale;
  const sectors = 12;
  const angleStep = 30;

  const vertLen60 = Math.abs(a_mm * Math.sin(Math.PI / 3) - b_mm * Math.sin(Math.PI / 3));
  const horizLen60 = Math.abs(a_mm * Math.cos(Math.PI / 3) - b_mm * Math.cos(Math.PI / 3));
  const vertLen30 = Math.abs(a_mm * Math.sin(Math.PI / 6) - b_mm * Math.sin(Math.PI / 6));
  const horizLen30 = Math.abs(a_mm * Math.cos(Math.PI / 6) - b_mm * Math.cos(Math.PI / 6));

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Major Axis Line (AB)</td><td>Full horizontal length</td><td>${major.toFixed(2)} mm</td></tr>
      <tr><td>Minor Axis Line (CD)</td><td>Full vertical length</td><td>${minor.toFixed(2)} mm</td></tr>
      <tr><td>Major Circle Radius (OA)</td><td>R = AB / 2</td><td>${a_mm.toFixed(2)} mm</td></tr>
      <tr><td>Minor Circle Radius (OC)</td><td>r = CD / 2</td><td>${b_mm.toFixed(2)} mm</td></tr>
      <tr><td>Sector Angle (Delta Theta)</td><td>360 deg / 12 sectors</td><td>30.0 deg</td></tr>
      <tr><td>Vertical Projector (60 deg)</td><td>From outer circle down</td><td>${vertLen60.toFixed(2)} mm</td></tr>
      <tr><td>Horizontal Projector (60 deg)</td><td>From inner circle out</td><td>${horizLen60.toFixed(2)} mm</td></tr>
      <tr><td>Vertical Projector (30 deg)</td><td>From outer circle down</td><td>${vertLen30.toFixed(2)} mm</td></tr>
      <tr><td>Horizontal Projector (30 deg)</td><td>From inner circle out</td><td>${horizLen30.toFixed(2)} mm</td></tr>
    `;
  }

  let hudTool = "📐 T-Square & Set-Square (2H Pencil)";
  let hudText = "Blank sheet ready.";

  // Phase 1: Axes AB & CD (0.00 -> 0.12)
  if (p > 0.0) {
    const p1 = Math.min(1.0, p / 0.12);
    hudTool = "📐 T-Square & Set-Square (2H Pencil)";
    hudText = `Step 1: Draw orthogonal axes AB = ${major} mm (OA = ${a_mm} mm) and CD = ${minor} mm (OC = ${b_mm} mm) at center O.`;

    const axMaj = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axMaj.setAttribute("x1", -a_px - 35); axMaj.setAttribute("y1", 0);
    axMaj.setAttribute("x2", a_px + 35); axMaj.setAttribute("y2", 0);
    axMaj.setAttribute("class", "axis-line");
    setStrokeDraw(axMaj, (a_px + 35) * 2, p1);
    gAxes.appendChild(axMaj);

    const axMin = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axMin.setAttribute("x1", 0); axMin.setAttribute("y1", -a_px - 22);
    axMin.setAttribute("x2", 0); axMin.setAttribute("y2", a_px + 22);
    axMin.setAttribute("class", "axis-line");
    setStrokeDraw(axMin, (a_px + 22) * 2, p1);
    gAxes.appendChild(axMin);

    if (p > 0.06) {
      const popAx = getPopStyle(p, 0.06);
      gLabels.innerHTML += `
        <g style="${popAx}"><text x="${-a_px - 16}" y="-6" class="pt-label" font-weight="bold">A</text></g>
        <g style="${popAx}"><text x="${a_px + 8}" y="-6" class="pt-label" font-weight="bold">B</text></g>
        <g style="${popAx}"><text x="6" y="${-b_px - 6}" class="pt-label" font-weight="bold">C</text></g>
        <g style="${popAx}"><text x="6" y="${b_px + 12}" class="pt-label" font-weight="bold">D</text></g>
        <g style="${popAx}"><text x="-13" y="-6" class="pt-label" font-weight="bold" fill="#64748b">O</text></g>
      `;
    }
  }

  // Phase 2: Concentric Circles (0.12 -> 0.26)
  if (p > 0.12) {
    const p2 = Math.min(1.0, (p - 0.12) / 0.14);
    hudTool = "🧭 Compass (2H Pencil)";
    hudText = `Step 2: Draw Major Circle R = ${a_mm} mm (${(a_mm / 10).toFixed(1)} cm) & Minor Circle r = ${b_mm} mm (${(b_mm / 10).toFixed(1)} cm) from O.`;

    const cMajor = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    cMajor.setAttribute("cx", 0); cMajor.setAttribute("cy", 0); cMajor.setAttribute("r", a_px);
    cMajor.setAttribute("class", "aux-circle");
    setStrokeDraw(cMajor, 2 * Math.PI * a_px, p2);
    gConstruction.appendChild(cMajor);

    const cMinor = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    cMinor.setAttribute("cx", 0); cMinor.setAttribute("cy", 0); cMinor.setAttribute("r", b_px);
    cMinor.setAttribute("class", "aux-circle");
    setStrokeDraw(cMinor, 2 * Math.PI * b_px, p2);
    gConstruction.appendChild(cMinor);
  }

  // Phase 3: 12 Equal Radial Sector Lines (30 deg each) (0.26 -> 0.40)
  if (p > 0.26) {
    const p3 = Math.min(1.0, (p - 0.26) / 0.14);
    hudTool = "📐 30°-60° Set-Square (2H Pencil)";
    hudText = "Step 3: Divide circles into 12 equal 30 deg sectors passing through O.";

    for (let i = 0; i < sectors; i++) {
      const thetaDeg = i * angleStep;
      const thetaRad = (thetaDeg * Math.PI) / 180;
      const cos = Math.cos(thetaRad);
      const sin = Math.sin(thetaRad);

      const rayFrac = Math.min(1.0, Math.max(0.0, (p3 * sectors - i * 0.7) / 0.6));
      if (rayFrac > 0) {
        const ray = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ray.setAttribute("x1", 0); ray.setAttribute("y1", 0);
        ray.setAttribute("x2", a_px * cos); ray.setAttribute("y2", -a_px * sin);
        ray.setAttribute("class", "proj-line");
        setStrokeDraw(ray, a_px, rayFrac);
        gConstruction.appendChild(ray);

        if (rayFrac >= 0.85 && thetaDeg % 90 !== 0) {
          const lx = (a_px + 13) * cos;
          const ly = -(a_px + 13) * sin;
          gLabels.innerHTML += `<text x="${lx}" y="${ly + 3.5}" class="pt-label" text-anchor="middle" style="font-size:8px;">${i + 1}</text>`;
        }
      }
    }
  }

  // Phase 4: Slow Point-by-Point Projectors & Locus Dots (0.40 -> 0.76)
  // 8 non-axis sector points plotted one by one
  if (p > 0.40) {
    const phaseStart = 0.40;
    const phaseSpan = 0.36; // 0.40 -> 0.76
    const rayAngles = [30, 60, 120, 150, 210, 240, 300, 330];
    const perPtSpan = phaseSpan / rayAngles.length;

    for (let idx = 0; idx < rayAngles.length; idx++) {
      const ptStart = phaseStart + idx * perPtSpan;
      if (p <= ptStart) break;

      const sp = Math.min(1.0, (p - ptStart) / perPtSpan);
      const deg = rayAngles[idx];
      const rad = (deg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);

      const px = a_px * cos; const py = -a_px * sin;
      const qx = b_px * cos; const qy = -b_px * sin;
      const rx = px; const ry = qy;
      const isCurrent = sp < 1.0 && p < 0.76;

      if (isCurrent) {
        hudTool = "📐 Drafter Projectors (Pointing)";
        if (sp < 0.4) {
          hudText = `Step 4.${idx + 1} (${deg} deg): Drop VERTICAL line from outer circle towards major axis.`;
        } else if (sp < 0.8) {
          hudText = `Step 4.${idx + 1} (${deg} deg): Draw HORIZONTAL line from inner circle to meet vertical.`;
        } else {
          hudText = `Step 4.${idx + 1} (${deg} deg): Intersection marks ellipse locus point P${idx + 1}!`;
        }
      }

      // Vertical projector from outer circle (sp: 0.00 -> 0.40)
      const pV = Math.min(1.0, sp / 0.40);
      const vProj = document.createElementNS("http://www.w3.org/2000/svg", "line");
      vProj.setAttribute("x1", px); vProj.setAttribute("y1", py);
      vProj.setAttribute("x2", rx); vProj.setAttribute("y2", ry);
      vProj.setAttribute("class", "proj-line");
      if (isCurrent && sp < 0.45) vProj.setAttribute("style", "stroke:#2563eb; stroke-width:1.2;");
      setStrokeDraw(vProj, Math.abs(ry - py), pV);
      gProjectors.appendChild(vProj);

      // Horizontal projector from inner circle (sp: 0.40 -> 0.80)
      if (sp > 0.40) {
        const pH = Math.min(1.0, (sp - 0.40) / 0.40);
        const hProj = document.createElementNS("http://www.w3.org/2000/svg", "line");
        hProj.setAttribute("x1", qx); hProj.setAttribute("y1", qy);
        hProj.setAttribute("x2", rx); hProj.setAttribute("y2", ry);
        hProj.setAttribute("class", "proj-line");
        if (isCurrent && sp < 0.82) hProj.setAttribute("style", "stroke:#2563eb; stroke-width:1.2;");
        setStrokeDraw(hProj, Math.abs(rx - qx), pH);
        gProjectors.appendChild(hProj);
      }

      // Locus dot & label (sp: 0.78 -> 1.00)
      if (sp > 0.78) {
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", rx); dot.setAttribute("cy", ry);
        dot.setAttribute("r", isCurrent ? 3.4 : 2.2);
        dot.setAttribute("class", "locus-dot");
        if (isCurrent) dot.setAttribute("style", "fill:#dc2626 !important;");
        gProjectors.appendChild(dot);

        const offX = cos >= 0 ? 7 : -16;
        const offY = sin >= 0 ? -5 : 10;
        gLabels.innerHTML += `<text x="${rx + offX}" y="${ry + offY}" class="pt-label" style="font-size:7.5px; fill:${isCurrent ? "#dc2626" : "#1e3a8a"};">P${idx + 1}</text>`;
      }
    }
  }

  // Phase 5: Bold HB Ellipse Curve (0.76 -> 0.90)
  if (p > 0.76) {
    const pCrv = Math.min(1.0, (p - 0.76) / 0.14);
    hudTool = "🖋️ French Curve (HB Pencil 0.5 mm)";
    hudText = "Step 5: Join A -> P2 -> P1 -> D -> P8 -> P7 -> B -> P6 -> P5 -> C -> P4 -> P3 -> A smoothly with French Curve.";

    const steps = 120;
    let d = "";
    for (let s = 0; s <= steps; s++) {
      const t = (s / steps) * 2 * Math.PI;
      const ex = a_px * Math.cos(t);
      const ey = -b_px * Math.sin(t);
      d += (s === 0 ? "M " : "L ") + ex.toFixed(2) + " " + ey.toFixed(2) + " ";
    }
    d += "Z";
    const cPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    cPath.setAttribute("d", d);
    cPath.setAttribute("class", "ellipse-curve");
    const totalLen = Math.PI * (3 * (a_px + b_px) - Math.sqrt((3 * a_px + b_px) * (a_px + 3 * b_px)));
    setStrokeDraw(cPath, totalLen, pCrv);
    gCurve.appendChild(cPath);
  }

  // Phase 6: Bottom Stacked Dimensions (80 & 130) matching Class Sheet (0.90 -> 1.00)
  if (p > 0.90) {
    const pDim = Math.min(1.0, (p - 0.90) / 0.10);
    hudTool = "📏 Ruler & 2H Pencil";
    hudText = `Complete! Ellipse drawn with Major = ${major} mm and Minor = ${minor} mm.`;

    const yMinDim = a_px + 24;
    const yMajDim = a_px + 50;

    // Minor diameter (80) at bottom
    const dMin = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dMin.setAttribute("x1", -b_px); dMin.setAttribute("y1", yMinDim);
    dMin.setAttribute("x2", b_px); dMin.setAttribute("y2", yMinDim);
    dMin.setAttribute("class", "dim-line");
    dMin.setAttribute("marker-start", "url(#arrow-dim-start)");
    dMin.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dMin, 2 * b_px, pDim);
    gDimensions.appendChild(dMin);

    [-b_px, b_px].forEach(x => {
      const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ext.setAttribute("x1", x); ext.setAttribute("y1", 0);
      ext.setAttribute("x2", x); ext.setAttribute("y2", yMinDim + 6);
      ext.setAttribute("class", "ext-line");
      gDimensions.appendChild(ext);
    });

    // Major diameter (130) below it
    const dMaj = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dMaj.setAttribute("x1", -a_px); dMaj.setAttribute("y1", yMajDim);
    dMaj.setAttribute("x2", a_px); dMaj.setAttribute("y2", yMajDim);
    dMaj.setAttribute("class", "dim-line");
    dMaj.setAttribute("marker-start", "url(#arrow-dim-start)");
    dMaj.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dMaj, 2 * a_px, pDim);
    gDimensions.appendChild(dMaj);

    [-a_px, a_px].forEach(x => {
      const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ext.setAttribute("x1", x); ext.setAttribute("y1", 0);
      ext.setAttribute("x2", x); ext.setAttribute("y2", yMajDim + 6);
      ext.setAttribute("class", "ext-line");
      gDimensions.appendChild(ext);
    });

    const popDim = getPopStyle(pDim, 0.4);
    gDimensions.innerHTML += `
      <g transform="translate(0, ${yMinDim})">
        <g style="${popDim}">
          <rect x="-20" y="-8" width="40" height="16" class="meas-badge-bg"/>
          <text x="0" y="0" class="meas-badge-text" text-anchor="middle">${minor.toFixed(0)}</text>
        </g>
      </g>
      <g transform="translate(0, ${yMajDim})">
        <g style="${popDim}">
          <rect x="-24" y="-8" width="48" height="16" class="meas-badge-bg"/>
          <text x="0" y="0" class="meas-badge-text" text-anchor="middle">${major.toFixed(0)}</text>
        </g>
      </g>
    `;
  }

  updateVideoHUD(p, "Concentric Circles", hudTool, hudText);
}
