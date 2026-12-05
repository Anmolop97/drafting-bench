// ==========================================================================
// METHOD 2: ELLIPSE (OBLONG / RECTANGLE METHOD - Q2: 150x90 mm)
// Corners: G (top-left), H (top-right), E (bottom-left), F (bottom-right)
// Axes: AB (Major = 150 mm), CD (Minor = 90 mm), Center O
// Sequential 12-point intersection plotting + live HUD narration
// ==========================================================================

function solveEllipseOblong(p) {
  const gAxes = document.getElementById("g-axes");
  const gConstruction = document.getElementById("g-construction");
  const gProjectors = document.getElementById("g-projectors");
  const gCurve = document.getElementById("g-curve");
  const gLabels = document.getElementById("g-labels");
  const gDimensions = document.getElementById("g-dimensions");
  const ledgerBody = document.getElementById("ledger-body");

  const major = state.major || 150;
  const minor = state.minor || 90;
  const a_px = (major / 2) * MM_TO_PX * state.scale;
  const b_px = (minor / 2) * MM_TO_PX * state.scale;
  const n = 4;

  if (ledgerBody) {
    ledgerBody.innerHTML = `
      <tr><td>Major Axis AB</td><td>Enclosing rectangle width</td><td>${major.toFixed(2)} mm</td></tr>
      <tr><td>Minor Axis CD</td><td>Enclosing rectangle height</td><td>${minor.toFixed(2)} mm</td></tr>
      <tr><td>Rectangle Corners</td><td>G (top-L), H (top-R), E (bot-L), F (bot-R)</td><td>${major.toFixed(0)} x ${minor.toFixed(0)} mm</td></tr>
      <tr><td>Semi-Major (OA, OB)</td><td>4 parts via Acute Angle method</td><td>${(major / 8).toFixed(2)} mm/div</td></tr>
      <tr><td>Vertical Sides (AG, AE, BH, BF)</td><td>4 parts via Acute Angle method</td><td>${(minor / 8).toFixed(2)} mm/div</td></tr>
      <tr><td>Locus Points</td><td>12 intersections across 4 quadrants</td><td>True Ellipse</td></tr>
    `;
  }

  let hudTool = "📐 T-Square & Set-Square (2H Pencil)";
  let hudText = "Blank sheet ready.";

  // Phase 1: Datum Axes AB & CD (0.00 -> 0.12)
  if (p > 0.0) {
    const p1 = Math.min(1.0, p / 0.12);
    hudTool = "📐 T-Square & Set-Square (2H Pencil)";
    hudText = `Step 1: Draw Major Axis AB = ${major} mm and Minor Axis CD = ${minor} mm intersecting at O.`;

    const axMaj = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axMaj.setAttribute("x1", -a_px - 25); axMaj.setAttribute("y1", 0);
    axMaj.setAttribute("x2", a_px + 25); axMaj.setAttribute("y2", 0);
    axMaj.setAttribute("class", "axis-line");
    setStrokeDraw(axMaj, (a_px + 25) * 2, p1);
    gAxes.appendChild(axMaj);

    const axMin = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axMin.setAttribute("x1", 0); axMin.setAttribute("y1", -b_px - 25);
    axMin.setAttribute("x2", 0); axMin.setAttribute("y2", b_px + 25);
    axMin.setAttribute("class", "axis-line");
    setStrokeDraw(axMin, (b_px + 25) * 2, p1);
    gAxes.appendChild(axMin);

    if (p > 0.06) {
      const popAx = getPopStyle(p, 0.06);
      gLabels.innerHTML += `
        <g style="${popAx}"><text x="${-a_px - 14}" y="4" class="pt-label" font-weight="bold">A</text></g>
        <g style="${popAx}"><text x="${a_px + 8}" y="4" class="pt-label" font-weight="bold">B</text></g>
        <g style="${popAx}"><text x="-4" y="${-b_px - 8}" class="pt-label" font-weight="bold">C</text></g>
        <g style="${popAx}"><text x="-4" y="${b_px + 16}" class="pt-label" font-weight="bold">D</text></g>
        <g style="${popAx}"><text x="-12" y="-6" class="pt-label" font-weight="bold" fill="#64748b">O</text></g>
      `;
    }
  }

  // Phase 2: Enclosing Rectangle GHFE (0.12 -> 0.24)
  if (p > 0.12) {
    const p2 = Math.min(1.0, (p - 0.12) / 0.12);
    hudTool = "📐 Mini-Drafter (2H Pencil)";
    hudText = `Step 2: Draw enclosing rectangle GHFE (${major} mm x ${minor} mm) around AB and CD.`;

    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", -a_px); rect.setAttribute("y", -b_px);
    rect.setAttribute("width", 2 * a_px); rect.setAttribute("height", 2 * b_px);
    rect.setAttribute("class", "proj-line");
    rect.setAttribute("fill", "none");
    setStrokeDraw(rect, 4 * (a_px + b_px), p2);
    gConstruction.appendChild(rect);

    if (p > 0.18) {
      const popCorn = getPopStyle(p, 0.18);
      gLabels.innerHTML += `
        <g style="${popCorn}"><text x="${-a_px - 14}" y="${-b_px - 4}" class="pt-label" font-weight="bold">G</text></g>
        <g style="${popCorn}"><text x="${a_px + 6}" y="${-b_px - 4}" class="pt-label" font-weight="bold">H</text></g>
        <g style="${popCorn}"><text x="${-a_px - 14}" y="${b_px + 14}" class="pt-label" font-weight="bold">E</text></g>
        <g style="${popCorn}"><text x="${a_px + 6}" y="${b_px + 14}" class="pt-label" font-weight="bold">F</text></g>
      `;
    }
  }

  // Phase 3: Divisions on OA, OB, AG, AE, BH, BF (0.24 -> 0.38)
  if (p > 0.24) {
    const p3 = Math.min(1.0, (p - 0.24) / 0.14);
    hudTool = "📏 Divider & Acute-Angle Method";
    hudText = `Step 3: Divide OA, OB (${major / 2} mm) and sides AG, AE, BH, BF (${minor / 2} mm) into 4 equal parts via Acute-Angle Line Division.`;

    let divHtml = "";
    for (let k = 1; k < n; k++) {
      if (p3 >= (k - 1) / (n - 1)) {
        const xOA = -a_px * (1 - k / n);
        const xOB = a_px * (k / n);
        const yTop = -b_px * (1 - k / n);
        const yBot = b_px * (k / n);

        divHtml += `
          <circle cx="${xOA}" cy="0" r="1.6" class="locus-dot"/>
          <text x="${xOA - 3}" y="-6" class="pt-label" style="font-size:8px;">${k}</text>
          <circle cx="${xOB}" cy="0" r="1.6" class="locus-dot"/>
          <text x="${xOB - 3}" y="-6" class="pt-label" style="font-size:8px;">${n - k}</text>
          <circle cx="${-a_px}" cy="${yTop}" r="1.6" class="locus-dot"/>
          <text x="${-a_px - 12}" y="${yTop + 3}" class="pt-label" style="font-size:8px;">${k}</text>
          <circle cx="${-a_px}" cy="${yBot}" r="1.6" class="locus-dot"/>
          <text x="${-a_px - 12}" y="${yBot + 3}" class="pt-label" style="font-size:8px;">${k}</text>
          <circle cx="${a_px}" cy="${yTop}" r="1.6" class="locus-dot"/>
          <text x="${a_px + 6}" y="${yTop + 3}" class="pt-label" style="font-size:8px;">${k}'</text>
          <circle cx="${a_px}" cy="${yBot}" r="1.6" class="locus-dot"/>
          <text x="${a_px + 6}" y="${yBot + 3}" class="pt-label" style="font-size:8px;">${k}'</text>
        `;
      }
    }
    gLabels.innerHTML += divHtml;
  }

  // Phase 4: Slow Point-by-Point Ray Intersections (12 points across 4 quadrants) (0.38 -> 0.76)
  if (p > 0.38) {
    const phaseStart = 0.38;
    const phaseSpan = 0.38;
    const rays = [];

    // Q2: Top-Left (3 points)
    for (let k = 1; k < n; k++) {
      const yS = -b_px * (1 - k / n), xA = -a_px * (k / n);
      const mC = (yS + b_px) / (-a_px), mD = -b_px / xA;
      const xI = (2 * b_px) / (mC - mD), yI = mD * xI + b_px;
      rays.push({ q: "Top-Left", sX: -a_px, sY: yS, fromC: true, xI, yI, lbl: `P${k}`, desc: `Ray C->${k} (AG) meets extended line D->${n - k} (OA)` });
    }
    // Q1: Top-Right (3 points)
    for (let k = 1; k < n; k++) {
      const yS = -b_px * (1 - k / n), xA = a_px * (k / n);
      const mC = (yS + b_px) / a_px, mD = -b_px / xA;
      const xI = (2 * b_px) / (mC - mD), yI = mD * xI + b_px;
      rays.push({ q: "Top-Right", sX: a_px, sY: yS, fromC: true, xI, yI, lbl: `P${k}'`, desc: `Ray C->${k}' (BH) meets extended line D->${n - k} (OB)` });
    }
    // Q3: Bottom-Left (3 points)
    for (let k = 1; k < n; k++) {
      const yS = b_px * (k / n), xA = -a_px * (1 - k / n);
      const mD = (yS - b_px) / (-a_px), mC = b_px / xA;
      const xI = (-2 * b_px) / (mD - mC), yI = mC * xI - b_px;
      rays.push({ q: "Bot-Left", sX: -a_px, sY: yS, fromC: false, xI, yI, lbl: `Q${k}`, desc: `Ray D->${k} (AE) meets extended line C->${k} (OA)` });
    }
    // Q4: Bottom-Right (3 points)
    for (let k = 1; k < n; k++) {
      const yS = b_px * (k / n), xA = a_px * (1 - k / n);
      const mD = (yS - b_px) / a_px, mC = b_px / xA;
      const xI = (-2 * b_px) / (mD - mC), yI = mC * xI - b_px;
      rays.push({ q: "Bot-Right", sX: a_px, sY: yS, fromC: false, xI, yI, lbl: `Q${k}'`, desc: `Ray D->${k}' (BF) meets extended line C->${k} (OB)` });
    }

    const perSpan = phaseSpan / rays.length;
    for (let idx = 0; idx < rays.length; idx++) {
      const ptStart = phaseStart + idx * perSpan;
      if (p <= ptStart) break;

      const sp = Math.min(1.0, (p - ptStart) / perSpan);
      const r = rays[idx];
      const isCurrent = sp < 1.0 && p < 0.76;

      if (isCurrent) {
        hudTool = "📐 Straightedge & Pencil (Pointing)";
        hudText = `Step 4.${idx + 1} (${r.q}): ${r.desc} -> ${r.lbl}!`;
      }

      const origin1Y = r.fromC ? -b_px : b_px;
      const origin2Y = r.fromC ? b_px : -b_px;

      // First ray: vertex to side
      const pR1 = Math.min(1.0, sp / 0.40);
      const ray1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ray1.setAttribute("x1", 0); ray1.setAttribute("y1", origin1Y);
      ray1.setAttribute("x2", r.sX); ray1.setAttribute("y2", r.sY);
      ray1.setAttribute("class", "proj-line");
      if (isCurrent && sp < 0.45) ray1.setAttribute("style", "stroke:#2563eb; stroke-width:1.2;");
      setStrokeDraw(ray1, Math.hypot(r.sX, r.sY - origin1Y), pR1);
      gConstruction.appendChild(ray1);

      // Second extended ray: opposite vertex through axis to intersection
      if (sp > 0.40) {
        const pR2 = Math.min(1.0, (sp - 0.40) / 0.40);
        const ray2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ray2.setAttribute("x1", 0); ray2.setAttribute("y1", origin2Y);
        ray2.setAttribute("x2", r.xI); ray2.setAttribute("y2", r.yI);
        ray2.setAttribute("class", "proj-line");
        if (isCurrent && sp < 0.82) ray2.setAttribute("style", "stroke:#2563eb; stroke-width:1.2;");
        setStrokeDraw(ray2, Math.hypot(r.xI, r.yI - origin2Y), pR2);
        gConstruction.appendChild(ray2);
      }

      // Intersection dot
      if (sp > 0.78) {
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", r.xI); dot.setAttribute("cy", r.yI);
        dot.setAttribute("r", isCurrent ? 3.4 : 2.2);
        dot.setAttribute("class", "locus-dot");
        if (isCurrent) dot.setAttribute("style", "fill:#dc2626 !important;");
        gProjectors.appendChild(dot);
      }
    }
  }

  // Phase 5: Bold HB Ellipse Curve (0.76 -> 0.90)
  if (p > 0.76) {
    const pCrv = Math.min(1.0, (p - 0.76) / 0.14);
    hudTool = "🖋️ French Curve (HB Pencil 0.5 mm)";
    hudText = "Step 5: Join A -> P1..P3 -> C -> P3'..P1' -> B -> Q1'..Q3' -> D -> Q3..Q1 -> A smoothly with French Curve.";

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
    cPath.setAttribute("d", d); cPath.setAttribute("class", "ellipse-curve");
    const totalLen = Math.PI * (3 * (a_px + b_px) - Math.sqrt((3 * a_px + b_px) * (a_px + 3 * b_px)));
    setStrokeDraw(cPath, totalLen, pCrv);
    gCurve.appendChild(cPath);
  }

  // Phase 6: Dimensions (0.90 -> 1.00)
  if (p > 0.90) {
    const pDim = Math.min(1.0, (p - 0.90) / 0.10);
    const popDim = getPopStyle(p, 0.92);
    hudTool = "📏 Ruler & 2H Pencil";
    hudText = `Complete! Oblong Ellipse drawn for ${major} mm x ${minor} mm.`;

    const dMaj = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dMaj.setAttribute("x1", -a_px); dMaj.setAttribute("y1", b_px + 38);
    dMaj.setAttribute("x2", a_px); dMaj.setAttribute("y2", b_px + 38);
    dMaj.setAttribute("class", "dim-line");
    dMaj.setAttribute("marker-start", "url(#arrow-dim-start)");
    dMaj.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dMaj, 2 * a_px, pDim);
    gDimensions.appendChild(dMaj);

    [-a_px, a_px].forEach(x => {
      const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ext.setAttribute("x1", x); ext.setAttribute("y1", b_px);
      ext.setAttribute("x2", x); ext.setAttribute("y2", b_px + 44);
      ext.setAttribute("class", "ext-line");
      gDimensions.appendChild(ext);
    });

    const dMin = document.createElementNS("http://www.w3.org/2000/svg", "line");
    dMin.setAttribute("x1", a_px + 38); dMin.setAttribute("y1", -b_px);
    dMin.setAttribute("x2", a_px + 38); dMin.setAttribute("y2", b_px);
    dMin.setAttribute("class", "dim-line");
    dMin.setAttribute("marker-start", "url(#arrow-dim-start)");
    dMin.setAttribute("marker-end", "url(#arrow-dim-end)");
    setStrokeDraw(dMin, 2 * b_px, pDim);
    gDimensions.appendChild(dMin);

    [-b_px, b_px].forEach(y => {
      const ext = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ext.setAttribute("x1", a_px); ext.setAttribute("y1", y);
      ext.setAttribute("x2", a_px + 44); ext.setAttribute("y2", y);
      ext.setAttribute("class", "ext-line");
      gDimensions.appendChild(ext);
    });

    gDimensions.innerHTML += `
      <g transform="translate(0, ${b_px + 38})">
        <g style="${popDim}">
          <rect x="-24" y="-8" width="48" height="16" class="meas-badge-bg"/>
          <text x="0" y="0" class="meas-badge-text" text-anchor="middle">${major.toFixed(0)}</text>
        </g>
      </g>
      <g transform="translate(${a_px + 38}, 0)">
        <g style="${popDim}">
          <rect x="-8" y="-16" width="16" height="32" class="meas-badge-bg"/>
          <text x="0" y="0" class="meas-badge-text" text-anchor="middle" transform="rotate(-90 0 0)">${minor.toFixed(0)}</text>
        </g>
      </g>
    `;
  }

  updateVideoHUD(p, "Oblong Method", hudTool, hudText);
}
