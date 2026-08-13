import React from 'react';

// ---- 3D Vector Math Utilities ----
function rotateY(point, angleRad) {
  const [x, y, z] = point;
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  return [x * cos - z * sin, y, x * sin + z * cos];
}

function rotateX(point, angleRad) {
  const [x, y, z] = point;
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  return [x, y * cos - z * sin, y * sin + z * cos];
}

function project(point, width, height, scale) {
  const [x, y] = point;
  const cx = width / 2;
  const cy = height / 2 + height * 0.12;
  return [cx + x * scale, cy - y * scale];
}

function isFaceVisible(p0, p1, p2) {
  const [x0, y0] = p0;
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  return (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0) > 0;
}

function shadeColor(hex, percent) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.min(255, Math.max(0, Math.round(r + (percent / 100) * 255)));
  g = Math.min(255, Math.max(0, Math.round(g + (percent / 100) * 255)));
  b = Math.min(255, Math.max(0, Math.round(b + (percent / 100) * 255)));
  return `rgb(${r},${g},${b})`;
}

export default function FractionBar3D({
  whole = 2,
  numerator = 3,
  denominator = 4,
  highlight = null, // 'whole' | 'fraction' | 'improper' | 'numberline'
  rotationX = -18,
  rotationY = 16,
  size = 240,
  onSegmentClick = null,
  tallyMode = null,
  activeTallyList = [],
}) {
  const width = Math.max(340, size * 1.5);
  const height = Math.max(260, size * 1.12);
  const scale = size * 0.082; // Increased scale for large 3D bars!
  const angleRadX = (rotationX * Math.PI) / 180;
  const angleRadY = (rotationY * Math.PI) / 180;

  const unitH = 8.5;  // Height of 1 whole
  const barW = 2.4;   // Thicker bar width
  const barD = 2.4;   // Thicker bar depth
  const gap = 1.6;    // Wider spacing to prevent label collision

  const totalBars = whole + (numerator > 0 ? 1 : 0);
  const startX = -((totalBars - 1) * (barW + gap)) / 2;

  const transform = (p) => {
    let r = rotateY(p, angleRadY);
    r = rotateX(r, angleRadX);
    return r;
  };

  const polys = [];

  // ---- Glowing Floor Plate ----
  {
    const fw = (totalBars * (barW + gap)) / 2 + 1.2;
    const floorPts3D = [
      [-fw, 0, -2.0], [fw, 0, -2.0], [fw, 0, 2.0], [-fw, 0, 2.0],
    ].map(transform);
    const projected = floorPts3D.map((p) => project(p, width, height, scale));
    const avgZ = floorPts3D.reduce((a, p) => a + p[2], 0) / 4;
    polys.push({
      pts: projected,
      fill: 'rgba(74, 52, 133, 0.25)',
      stroke: 'rgba(255, 190, 26, 0.4)',
      strokeW: 2,
      z: avgZ - 999,
      key: 'floor'
    });
  }

  let totalSegmentIdx = 0;

  const getBarColors = (barIndex) => {
    const palettes = [
      { front: '#2563EB', back: '#1D4ED8', right: '#0284C7', left: '#0369A1', top: '#FFBE1A', bottom: '#1E3A8A', label: '#38BDF8' }, // Bar 1: Vibrant Royal Blue & Cyan with Gold Top
      { front: '#10B981', back: '#059669', right: '#14B8A6', left: '#0D9488', top: '#F97316', bottom: '#064E3B', label: '#34D399' }, // Bar 2: Emerald Green & Teal with Coral Top
      { front: '#F97316', back: '#EA580C', right: '#F59E0B', left: '#D97706', top: '#EC4899', bottom: '#7C2D12', label: '#FF8A50' }, // Bar 3: Sunset Orange & Amber with Hot Pink Top
      { front: '#8B5CF6', back: '#7C3AED', right: '#A855F7', left: '#9333EA', top: '#34D399', bottom: '#4C1D95', label: '#C084FC' }  // Bar 4: Vivid Purple & Indigo with Mint Top
    ];
    return palettes[barIndex % palettes.length];
  };

  const drawUnitBox = (barIndex, cx, fillFraction, baseColors, isFractionBar, isHighlightedPart) => {
    const h = Math.max(0.35, unitH * fillFraction);
    const hw = barW / 2;
    const hd = barD / 2;

    const verts = [
      [cx - hw, 0, hd], [cx + hw, 0, hd], [cx + hw, h, hd], [cx - hw, h, hd],
      [cx - hw, 0, -hd], [cx + hw, 0, -hd], [cx + hw, h, -hd], [cx - hw, h, -hd],
    ];

    // All 6 faces defined for complete 360-degree visibility
    const faceDefs = [
      { idx: [0, 1, 2, 3], faceColor: baseColors.front, name: 'front' },
      { idx: [5, 4, 7, 6], faceColor: baseColors.back, name: 'back' },
      { idx: [1, 5, 6, 2], faceColor: baseColors.right, name: 'right' },
      { idx: [4, 0, 3, 7], faceColor: baseColors.left, name: 'left' },
      { idx: [3, 2, 6, 7], faceColor: baseColors.top, name: 'top' },
      { idx: [0, 1, 5, 4], faceColor: baseColors.bottom, name: 'bottom' }
    ];

    const projectedVerts = verts.map((v) => {
      const r = transform(v);
      return { p: project(r, width, height, scale), z: r[2] };
    });

    faceDefs.forEach((f) => {
      const p0 = projectedVerts[f.idx[0]].p;
      const p1 = projectedVerts[f.idx[1]].p;
      const p2 = projectedVerts[f.idx[2]].p;
      if (!isFaceVisible(p0, p1, p2)) return;
      const pts = f.idx.map((ix) => projectedVerts[ix].p);
      const avgZ = f.idx.reduce((a, ix) => a + projectedVerts[ix].z, 0) / f.idx.length;
      polys.push({
        pts,
        fill: f.faceColor,
        stroke: isHighlightedPart ? '#FFBE1A' : 'rgba(255,255,255,0.45)',
        strokeW: isHighlightedPart ? 2.5 : 1.5,
        z: avgZ,
        key: `unit-${barIndex}-${f.name}`,
      });
    });

    // Outline of full unit (dashed glass outline with gold glow if highlighted)
    const outlineVerts = [
      [cx - hw, 0, hd + 0.02], [cx + hw, 0, hd + 0.02], [cx + hw, unitH, hd + 0.02], [cx - hw, unitH, hd + 0.02],
    ].map((v) => project(transform(v), width, height, scale));
    polys.push({
      pts: outlineVerts,
      line: true,
      closed: true,
      stroke: isHighlightedPart ? '#FFBE1A' : 'rgba(255,255,255,0.55)',
      strokeW: isHighlightedPart ? 3 : 2,
      dash: '4 4',
      z: 9000 + barIndex,
      key: `outline-${barIndex}`
    });

    // Denominator segment grid lines across full height
    for (let s = 1; s < denominator; s++) {
      const gy = unitH * (s / denominator);
      const p1 = project(transform([cx - hw, gy, hd + 0.03]), width, height, scale);
      const p2 = project(transform([cx + hw, gy, hd + 0.03]), width, height, scale);
      polys.push({
        pts: [p1, p2],
        line: true,
        stroke: isHighlightedPart ? '#FFBE1A' : 'rgba(255,255,255,0.5)',
        strokeW: 2.2,
        z: 9100 + barIndex * 100 + s,
        key: `gridline-${barIndex}-${s}`,
      });
      totalSegmentIdx++;
    }

    // Evenly space bar labels across bottom of SVG canvas to prevent overlap in 360 rotation
    const stepX = width / (totalBars + 1);
    const labelX = stepX * (barIndex + 1);
    const labelY = height - 28;
    polys.push({
      key: `label-${barIndex}`,
      textLabel: isFractionBar ? `Bar ${barIndex + 1}: ${numerator}/${denominator}` : `Bar ${barIndex + 1}: 1 whole`,
      x: labelX,
      y: labelY,
      stepX: stepX,
      z: 99999,
      strong: (isFractionBar && highlight === 'fraction') || (!isFractionBar && highlight === 'whole'),
      labelColor: baseColors.label
    });
  };

  // Render Whole Bars
  for (let i = 0; i < whole; i++) {
    const cx = startX + i * (barW + gap);
    const isHigh = highlight === 'whole' || highlight === 'improper';
    const colors = getBarColors(i);
    drawUnitBox(i, cx, 1, colors, false, isHigh);
  }

  // Render Fraction Bar
  if (numerator > 0) {
    const cx = startX + whole * (barW + gap);
    const isHigh = highlight === 'fraction' || highlight === 'improper';
    const colors = getBarColors(whole);
    drawUnitBox(whole, cx, numerator / denominator, colors, true, isHigh);
  }

  // ---- Improper fraction badge ----
  if (highlight === 'improper') {
    const improperNum = whole * denominator + numerator;
    polys.push({
      key: 'improper-badge',
      textLabel: `✨ ${improperNum}/${denominator} total slices ✨`,
      x: width / 2,
      y: 22,
      z: 99999,
      strong: true,
      big: true,
      labelColor: '#FFBE1A'
    });
  }

  // ---- Number line strip ----
  if (highlight === 'numberline') {
    const lineY = height - 26;
    const lineX1 = width * 0.12;
    const lineX2 = width * 0.88;
    const position = whole + numerator / denominator;
    polys.push({
      key: 'numline',
      numberLineY: lineY,
      numberLineX1: lineX1,
      numberLineX2: lineX2,
      wholeVal: whole,
      dotFrac: numerator / denominator,
      z: 99998
    });
  }

  polys.sort((a, b) => a.z - b.z);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ overflow: 'visible' }}>
      {polys.map((el) => {
        if (el.numberLineY !== undefined) {
          const dotX = el.numberLineX1 + (el.numberLineX2 - el.numberLineX1) * el.dotFrac;
          return (
            <g key="numline-group">
              <line x1={el.numberLineX1} y1={el.numberLineY} x2={el.numberLineX2} y2={el.numberLineY} stroke="#f0eaff" strokeWidth="3" />
              <line x1={el.numberLineX1} y1={el.numberLineY - 8} x2={el.numberLineX1} y2={el.numberLineY + 8} stroke="#f0eaff" strokeWidth="3" />
              <line x1={el.numberLineX2} y1={el.numberLineY - 8} x2={el.numberLineX2} y2={el.numberLineY + 8} stroke="#f0eaff" strokeWidth="3" />
              <text x={el.numberLineX1} y={el.numberLineY + 22} textAnchor="middle" fontSize="13" fontWeight="900" fill="#f0eaff">{el.wholeVal}</text>
              <text x={el.numberLineX2} y={el.numberLineY + 22} textAnchor="middle" fontSize="13" fontWeight="900" fill="#f0eaff">{el.wholeVal + 1}</text>
              <circle cx={dotX} cy={el.numberLineY} r="8" fill="#FFBE1A" stroke="#130A2A" strokeWidth="2.5" />
            </g>
          );
        }
        if (el.textLabel) {
          const maxPillWidth = el.stepX ? Math.min(80, Math.floor(el.stepX) - 6) : 80;
          const pillW = el.big ? 190 : Math.max(48, maxPillWidth);

          return (
            <g key={el.key}>
              {/* Background pill for text label so it never collides or bleeds */}
              <rect
                x={el.x - pillW / 2}
                y={el.y - (el.big ? 18 : 14)}
                width={pillW}
                height={el.big ? 26 : 22}
                rx="10"
                fill="rgba(19, 10, 42, 0.95)"
                stroke={el.strong || el.big ? '#FFBE1A' : 'rgba(255,255,255,0.25)'}
                strokeWidth="1.5"
              />
              <text
                x={el.x}
                y={el.y}
                textAnchor="middle"
                fontSize={el.big ? 14 : el.strong ? 11 : 10}
                fontWeight="900"
                fill={el.labelColor || (el.big || el.strong ? '#FFBE1A' : '#ffffff')}
              >
                {el.textLabel}
              </text>
            </g>
          );
        }
        if (el.line) {
          if (el.closed) {
            return (
              <polygon
                key={el.key}
                points={el.pts.map((p) => p.join(',')).join(' ')}
                fill="none"
                stroke={el.stroke}
                strokeWidth={el.strokeW || 1.5}
                strokeDasharray={el.dash || 'none'}
              />
            );
          }
          return (
            <line
              key={el.key}
              x1={el.pts[0][0]} y1={el.pts[0][1]}
              x2={el.pts[1][0]} y2={el.pts[1][1]}
              stroke={el.stroke}
              strokeWidth={el.strokeW || 2}
              strokeDasharray={el.dash || 'none'}
            />
          );
        }
        return (
          <polygon
            key={el.key}
            points={el.pts.map((p) => p.join(',')).join(' ')}
            fill={el.fill}
            stroke={el.stroke}
            strokeWidth={el.strokeW || "1.2"}
          />
        );
      })}
    </svg>
  );
}
