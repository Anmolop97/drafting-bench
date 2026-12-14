// ==========================================================================
// METHOD 5: RECTANGULAR HYPERBOLA (POINT P0 & ASYMPTOTES - Q5: x0=50, y0=35 mm)
// ==========================================================================

function solveHyperbolaRectangular(p) {
  const gAxes = document.getElementById("g-axes");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  const x0 = state.distX || 50;
  const y0 = state.distY || 35;
  const c = x0 * y0; // 1750 mm^2

  const ox = -230;
  const oy = 185;
  const s = 2.7;
  const x0_px = x0 * s;
  const y0_px = y0 * s;
  const p0_x = ox + x0_px;
  const p0_y = oy - y0_px;

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Point P0 Distance from Y-Axis</td><td>x0 coordinate datum</td><td>${x0.toFixed(2)} mm</td></tr>
      <tr><td>Point P0 Distance from X-Axis</td><td>y0 coordinate datum</td><td>${y0.toFixed(2)} mm</td></tr>
      <tr><td>Boyle's Law Constant (c = x*y)</td><td>Product of coordinates (xy = c)</td><td>${c.toFixed(2)} mm^2</td></tr>
      <tr><td>Tangent Intercept on Y-Axis (OT1)</td><td>OT1 = 2 x y0</td><td>${(2 * y0).toFixed(2)} mm</td></tr>
      <tr><td>Tangent Intercept on X-Axis (OT2)</td><td>OT2 = 2 x x0</td><td>${(2 * x0).toFixed(2)} mm</td></tr>
      <tr><td>Tangent &amp; Normal at P0</td><td>Normal is perpendicular (90 deg) to Tangent</td><td>Angle: 90.0 deg</td></tr>
    `;
  }

  let hudTool = "📐 T-Square & Set-Square (2H Pencil)";
  let hudText = "Blank sheet ready.";

  // Phase 1: Orthogonal Asymptotes OX & OY (0.00 -> 0.12)
  if (p > 0.0) {
    const p1 = Math.min(1.0, p / 0.12);
    hudTool = "📐 T-Square & Set-Square (2H Pencil)";
    hudText = "Step 1: Draw perpendicular asymptotes OX and OY intersecting at origin O.";

    const axOX = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axOX.setAttribute("x1", ox - 15); axOX.setAttribute("y1", oy);
    axOX.setAttribute("x2", ox + 430); axOX.setAttribute("y2", oy);
    axOX.setAttribute("class", "axis-line");
    setStrokeDraw(axOX, 445, p1);
    gAxes.appendChild(axOX);

    const axOY = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axOY.setAttribute("x1", ox); axOY.setAttribute("y1", oy + 15);
    axOY.setAttribute("x2", ox); axOY.setAttribute("y2", oy - 360);
    axOY.setAttribute("class", "axis-line");
    setStrokeDraw(axOY, 375, p1);
    gAxes.appendChild(axOY);

    if (p > 0.06) {
      const popAx = getPopStyle(p, 0.06);
      gLabels.innerHTML += `
        <g style="${popAx}"><text x="${ox - 14}" y="${oy + 16}" class="pt-label" font-weight="bold" fill="#64748b">O</text></g>
        <g style="${popAx}"><text x="${ox + 400}" y="${oy - 8}" class="pt-label" font-weight="bold">X (Asymptote)</text></g>
        <g style="${popAx}"><text x="${ox + 8}" y="${oy - 350}" class="pt-label" font-weight="bold">Y (Asymptote)</text></g>
      `;
    }
  }

  // Phase 2: Locate Point P0 (50, 35) & Datum Lines (0.12 -> 0.28)
  if (p > 0.12) {
    const p2 = Math.min(1.0, (p - 0.12) / 0.16);
    hudTool = "📏 Ruler & 2H Pencil";
    hudText = `Step 2: Locate P0 at x0 = ${x0} mm from OY and y0 = ${y0} mm from OX; draw horizontal & vertical datum lines through P0.`;

    const lH = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lH.setAttribute("x1", ox); lH.setAttribute("y1", p0_y);
    lH.setAttribute("x2", ox + 380); lH.setAttribute("y2", p0_y);
    lH.setAttribute("class", "proj-line");
    setStrokeDraw(lH, 380, p2);
    gConstruction.appendChild(lH);

    const lV = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lV.setAttribute("x1", p0_x); lV.setAttribute("y1", oy);
    lV.setAttribute("x2", p0_x); lV.setAttribute("y2", oy - 320);
    lV.setAttribute("class", "proj-line");
    setStrokeDraw(lV, 320, p2);
    gConstruction.appendChild(lV);

    if (p > 0.20) {
      const dotP0 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dotP0.setAttribute("cx", p0_x); dotP0.setAttribute("cy", p0_y); dotP0.setAttribute("r", 3.5);
      dotP0.setAttribute("class", "locus-dot");
      dotP0.setAttribute("style", "fill:#dc2626 !important;");
      gProjectors.appendChild(dotP0);

      const popP0 = getPopStyle(p, 0.20);
      gLabels.innerHTML += `
        <g style="${popP0}">
          <text x="${p0_x + 8}" y="${p0_y - 8}" class="pt-label" font-weight="bold" fill="#dc2626">P0 (${x0}, ${y0})</text>
          <text x="${p0_x}" y="${oy + 14}" class="pt-label" font-weight="bold" text-anchor="middle" fill="#dc2626">A</text>
          <text x="${ox - 12}" y="${p0_y + 4}" class="pt-label" font-weight="bold" text-anchor="end" fill="#dc2626">B</text>
        </g>
      `;

      gDimensions.innerHTML += `
        <g transform="translate(${(ox + p0_x) / 2}, ${oy + 18})">
          <g style="${popP0}">
            <rect x="-24" y="-8" width="48" height="16" class="meas-badge-bg"/>
            <text x="0" y="0" class="meas-badge-text" text-anchor="middle">${x0.toFixed(0)} mm</text>
          </g>
        </g>
        <g transform="translate(${ox - 28}, ${(oy + p0_y) / 2})">
          <g style="${popP0}">
            <rect x="-8" y="-20" width="16" height="40" class="meas-badge-bg"/>
            <text x="0" y="0" class="meas-badge-text" text-anchor="middle" transform="rotate(-90 0 0)">${y0.toFixed(0)} mm</text>
          </g>
        </g>
      `;
    }
  }

  // Phase 3: Textbook Ray-Intersection Construction (0.28 -> 0.72)
  // Right of P0 (1'-4' on B-P0, rays cross P0-A at 1-4); Above P0 (5'-7' on P0-A ext., rays cross B-P0 at 5-7)
  const pts = [
    { xi: 155, mode: "right", num: 1 },
    { xi: 120, mode: "right", num: 2 },
    { xi: 90,  mode: "right", num: 3 },
    { xi: 68,  mode: "right", num: 4 },
    { xi: 36,  mode: "up",    num: 5 },
    { xi: 28,  mode: "up",    num: 6 },
    { xi: 22,  mode: "up",    num: 7 }
  ];
  if (p > 0.28) {
    const phaseStart = 0.28;
    const phaseSpan = 0.44;
    const perSpan = phaseSpan / pts.length;

    for (let idx = 0; idx < pts.length; idx++) {
      const ptStart = phaseStart + idx * perSpan;
      if (p <= ptStart) break;

      const sp = Math.min(1.0, (p - ptStart) / perSpan);
      const { xi, mode, num } = pts[idx];
      const yi = c / xi;
      const kx = ox + xi * s;
      const ky = oy - yi * s;
      const isCurrent = sp < 1.0 && p < 0.72;

      // Ray endpoint k' and datum-crossing point k
      const kPrimeX = mode === "right" ? kx : p0_x;
      const kPrimeY = mode === "right" ? p0_y : ky;
      const kCrossX = mode === "right" ? p0_x : kx;
      const kCrossY = mode === "right" ? ky : p0_y;

      if (isCurrent) {
        hudTool = "📐 Straightedge & Drafter (Ray Intersection)";
        hudText = mode === "right"
          ? `Step 3.${num}: Ray O->${num}' crosses P0-A at ${num}; horizontal from ${num} & vertical from ${num}' meet on curve.`
          : `Step 3.${num}: Ray O->${num}' crosses B-P0 at ${num}; horizontal from ${num}' & vertical from ${num} meet on curve.`;
      }

      // 1) Ray from O to k' (sp: 0.00 -> 0.40)
      const pRay = Math.min(1.0, sp / 0.40);
      const ray = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ray.setAttribute("x1", ox); ray.setAttribute("y1", oy);
      ray.setAttribute("x2", kPrimeX); ray.setAttribute("y2", kPrimeY);
      ray.setAttribute("class", "proj-line");
      if (isCurrent && sp < 0.45) ray.setAttribute("style", "stroke:#2563eb; stroke-width:1.15;");
      setStrokeDraw(ray, Math.hypot(kPrimeX - ox, kPrimeY - oy), pRay);
      gConstruction.appendChild(ray);

      // Intersection dot k on datum line + labels k and k'
      if (sp > 0.35) {
        const crossDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        crossDot.setAttribute("cx", kCrossX); crossDot.setAttribute("cy", kCrossY);
        crossDot.setAttribute("r", 2.0);
        crossDot.setAttribute("style", "fill:#2563eb !important;");
        gProjectors.appendChild(crossDot);

        if (mode === "right") {
          gLabels.innerHTML += `
            <text x="${kPrimeX}" y="${kPrimeY - 5}" class="pt-label" text-anchor="middle" style="font-size:8px; fill:#dc2626;">${num}'</text>
            <text x="${kCrossX - 7}" y="${kCrossY + 3}" class="pt-label" text-anchor="end" style="font-size:8px; fill:#2563eb;">${num}</text>
          `;
        } else {
          gLabels.innerHTML += `
            <text x="${kPrimeX + 6}" y="${kPrimeY + 3}" class="pt-label" style="font-size:8px; fill:#dc2626;">${num}'</text>
            <text x="${kCrossX}" y="${kCrossY + 11}" class="pt-label" text-anchor="middle" style="font-size:8px; fill:#2563eb;">${num}</text>
          `;
        }
      }

      // 2) Orthogonal projectors from k' and k meeting at (kx, ky) (sp: 0.40 -> 0.85)
      if (sp > 0.40) {
        const pProj = Math.min(1.0, (sp - 0.40) / 0.45);
        const p1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
        p1.setAttribute("x1", kPrimeX); p1.setAttribute("y1", kPrimeY);
        p1.setAttribute("x2", kx); p1.setAttribute("y2", ky);
        p1.setAttribute("class", "proj-line");
        if (isCurrent && sp < 0.88) p1.setAttribute("style", "stroke:#2563eb; stroke-width:1.0;");
        setStrokeDraw(p1, Math.hypot(kx - kPrimeX, ky - kPrimeY), pProj);
        gProjectors.appendChild(p1);

        const p2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
        p2.setAttribute("x1", kCrossX); p2.setAttribute("y1", kCrossY);
        p2.setAttribute("x2", kx); p2.setAttribute("y2", ky);
        p2.setAttribute("class", "proj-line");
        if (isCurrent && sp < 0.88) p2.setAttribute("style", "stroke:#2563eb; stroke-width:1.0;");
        setStrokeDraw(p2, Math.hypot(kx - kCrossX, ky - kCrossY), pProj);
        gProjectors.appendChild(p2);
      }

      if (sp > 0.80) {
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", kx); dot.setAttribute("cy", ky);
        dot.setAttribute("r", isCurrent ? 3.3 : 2.3);
        dot.setAttribute("class", "locus-dot");
        dot.setAttribute("style", "fill:#dc2626 !important;");
        gProjectors.appendChild(dot);
      }
    }

    if (p > 0.50) {
      const popC = getPopStyle(p, 0.50);
      gDimensions.innerHTML += `
        <g transform="translate(${ox + 260}, ${oy - 140})">
          <g style="${popC}">
            <rect x="-60" y="-8" width="120" height="16" class="meas-badge-bg"/>
            <text x="0" y="0" class="meas-badge-text" text-anchor="middle">xy = c = ${c.toFixed(0)} mm^2</text>
          </g>
        </g>
      `;
    }
  }

  // Phase 4: Bold Smooth Hyperbolic Curve (0.72 -> 0.86)
  if (p > 0.72) {
    const pCrv = Math.min(1.0, (p - 0.72) / 0.14);
    hudTool = "🖋️ French Curve (HB Pencil 0.5 mm)";
    hudText = "Step 4: Join all plotted points through P0 smoothly with French Curve.";

    const steps = 90;
    let d = "";
    for (let st = 0; st <= steps; st++) {
      const u = st / steps;
      const currX = 20 + u * 140;
      const currY = c / currX;
      const hpx = ox + currX * s;
      const hpy = oy - currY * s;
      d += (st === 0 ? "M " : "L ") + hpx.toFixed(2) + " " + hpy.toFixed(2) + " ";
    }
    const cPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    cPath.setAttribute("d", d); cPath.setAttribute("class", "ellipse-curve");
    const arcLen = cPath.getTotalLength ? (cPath.getTotalLength() || 450) : 450;
    setStrokeDraw(cPath, arcLen, pCrv);
    gCurve.appendChild(cPath);
  }

  // Phase 5: Tangent T-T' & Normal N-N' at P0 (0.86 -> 1.00)
  if (p > 0.86) {
    const pTan = Math.min(1.0, (p - 0.86) / 0.14);
    hudTool = "📐 Set-Square & Protractor (90 deg Normal)";
    hudText = `Step 5: Mark T1 = 2*y0 (${2 * y0} mm) on OY & T2 = 2*x0 (${2 * x0} mm) on OX; draw Tangent T-T' and perpendicular Normal N-N' at P0.`;

    const t1_x = ox;
    const t1_y = oy - (2 * y0 * s);
    const t2_x = ox + (2 * x0 * s);
    const t2_y = oy;

    const tanAngle = Math.atan2(t2_y - t1_y, t2_x - t1_x);
    const tanLen = Math.hypot(t2_x - t1_x, t2_y - t1_y);
    const ext = 40;
    const tx1 = t1_x - ext * Math.cos(tanAngle);
    const ty1 = t1_y - ext * Math.sin(tanAngle);
    const tx2 = t2_x + ext * Math.cos(tanAngle);
    const ty2 = t2_y + ext * Math.sin(tanAngle);

    const lTan = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lTan.setAttribute("x1", tx1); lTan.setAttribute("y1", ty1);
    lTan.setAttribute("x2", tx2); lTan.setAttribute("y2", ty2);
    lTan.setAttribute("class", "dim-line");
    lTan.setAttribute("stroke", "#2563eb");
    lTan.setAttribute("stroke-width", "1.4");
    setStrokeDraw(lTan, tanLen + 2 * ext, pTan);
    gDimensions.appendChild(lTan);

    const normAngle = tanAngle + Math.PI / 2;
    const normLen = 120;
    const nx1 = p0_x - normLen * Math.cos(normAngle);
    const ny1 = p0_y - normLen * Math.sin(normAngle);
    const nx2 = p0_x + normLen * Math.cos(normAngle);
    const ny2 = p0_y + normLen * Math.sin(normAngle);

    const lNorm = document.createElementNS("http://www.w3.org/2000/svg", "line");
    lNorm.setAttribute("x1", nx1); lNorm.setAttribute("y1", ny1);
    lNorm.setAttribute("x2", nx2); lNorm.setAttribute("y2", ny2);
    lNorm.setAttribute("class", "dim-line");
    lNorm.setAttribute("stroke", "#dc2626");
    lNorm.setAttribute("stroke-width", "1.4");
    setStrokeDraw(lNorm, 2 * normLen, pTan);
    gDimensions.appendChild(lNorm);

    const popTan = getPopStyle(pTan, 0.35);
    gDimensions.innerHTML += `
      <g transform="translate(${tx2 + 4}, ${ty2 + 12})">
        <g style="${popTan}">
          <rect x="0" y="-8" width="85" height="16" class="meas-badge-bg" stroke="#2563eb"/>
          <text x="42" y="0" class="meas-badge-text" text-anchor="middle" fill="#1d4ed8" font-weight="bold">Tangent T-T'</text>
        </g>
      </g>
      <g transform="translate(${nx1}, ${ny1 - 12})">
        <g style="${popTan}">
          <rect x="-40" y="-8" width="80" height="16" class="meas-badge-bg" stroke="#dc2626"/>
          <text x="0" y="0" class="meas-badge-text" text-anchor="middle" fill="#b91c1c" font-weight="bold">Normal N-N'</text>
        </g>
      </g>
      <g transform="translate(${ox - 34}, ${t1_y})">
        <g style="${popTan}">
          <rect x="-22" y="-7" width="44" height="14" class="meas-badge-bg"/>
          <text x="0" y="0" class="meas-badge-text" text-anchor="middle">T1 (${2 * y0})</text>
        </g>
      </g>
      <g transform="translate(${t2_x}, ${oy + 18})">
        <g style="${popTan}">
          <rect x="-24" y="-7" width="48" height="14" class="meas-badge-bg"/>
          <text x="0" y="0" class="meas-badge-text" text-anchor="middle">T2 (${2 * x0})</text>
        </g>
      </g>
    `;
  }

  updateVideoHUD(p, "Rectangular Hyperbola", hudTool, hudText);
}
