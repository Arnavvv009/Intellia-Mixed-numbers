import React from 'react';

// ---- 3D Vector Math Utilities (same approach as the bar-graph / clock engine) ----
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
  const cy = height / 2 + height * 0.16;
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

/**
 * FractionBar3D — renders a rotatable, highlight-able 3D fraction-bar model of a mixed number.
 * Whole-number bars are drawn as fully-shaded unit boxes; the fraction part is drawn as one
 * more unit box divided into `denominator` equal segments with only `numerator` shaded.
 * Parallel component to BarGraph3D.jsx / Clock3D.jsx, but for mixed-number anatomy.
 */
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
  const width = size * 1.4;
  const height = size * 1.05;
  const scale = size * 0.052;
  const angleRadX = (rotationX * Math.PI) / 180;
  const angleRadY = (rotationY * Math.PI) / 180;

  const unitH = 7.5; // world height representing "1 whole"
  const barW = 1.7;
  const barD = 1.7;
  const gap = 1.0;

  const totalBars = whole + (numerator > 0 ? 1 : 0);
  const startX = -((totalBars - 1) * (barW + gap)) / 2;

  const transform = (p) => {
    let r = rotateY(p, angleRadY);
    r = rotateX(r, angleRadX);
    return r;
  };

  const polys = [];

  // ---- Floor plate ----
  {
    const fw = (totalBars * (barW + gap)) / 2 + 1;
    const floorPts3D = [
      [-fw, 0, -1.4], [fw, 0, -1.4], [fw, 0, 1.4], [-fw, 0, 1.4],
    ].map(transform);
    const projected = floorPts3D.map((p) => project(p, width, height, scale));
    const avgZ = floorPts3D.reduce((a, p) => a + p[2], 0) / 4;
    polys.push({ pts: projected, fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.06)', z: avgZ - 999, key: 'floor' });
  }

  let totalSegmentIdx = 0;

  const drawUnitBox = (barIndex, cx, fillFraction, baseColor, isFractionBar) => {
    const h = Math.max(0.2, unitH * fillFraction);
    const hw = barW / 2;
    const hd = barD / 2;

    const verts = [
      [cx - hw, 0, hd], [cx + hw, 0, hd], [cx + hw, h, hd], [cx - hw, h, hd],
      [cx - hw, 0, -hd], [cx + hw, 0, -hd], [cx + hw, h, -hd], [cx - hw, h, -hd],
    ];
    const faceDefs = [
      { idx: [0, 1, 2, 3], shift: 14, name: 'front' },
      { idx: [1, 5, 6, 2], shift: -8, name: 'right' },
      { idx: [3, 2, 6, 7], shift: 26, name: 'top' },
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
        pts, fill: shadeColor(baseColor, f.shift), stroke: 'rgba(0,0,0,0.25)', z: avgZ,
        key: `unit-${barIndex}-${f.name}`,
      });
    });

    // Outline of the FULL unit (dashed) so denominator segments are visible even when partly filled
    const outlineVerts = [
      [cx - hw, 0, hd + 0.02], [cx + hw, 0, hd + 0.02], [cx + hw, unitH, hd + 0.02], [cx - hw, unitH, hd + 0.02],
    ].map((v) => project(transform(v), width, height, scale));
    polys.push({ pts: outlineVerts, line: true, closed: true, stroke: 'rgba(255,255,255,0.35)', strokeW: 1.2, dash: '3 3', z: 9000 + barIndex, key: `outline-${barIndex}` });

    // Denominator gridlines across the FULL unit height
    for (let s = 1; s < denominator; s++) {
      const gy = unitH * (s / denominator);
      const p1 = project(transform([cx - hw, gy, hd + 0.03]), width, height, scale);
      const p2 = project(transform([cx + hw, gy, hd + 0.03]), width, height, scale);
      const segIsShaded = isFractionBar ? s <= numerator : true;
      polys.push({
        pts: [p1, p2], line: true,
        stroke: highlight === 'fraction' && isFractionBar ? 'rgba(255,190,26,0.7)' : 'rgba(255,255,255,0.25)',
        strokeW: 1, z: 9100 + barIndex * 100 + s, key: `gridline-${barIndex}-${s}`,
      });
      totalSegmentIdx++;
    }

    // Label under the bar
    const labelAnchor3D = transform([cx, -0.7, hd]);
    const labelProj = project(labelAnchor3D, width, height, scale);
    polys.push({
      key: `label-${barIndex}`,
      textLabel: isFractionBar ? `${numerator}/${denominator}` : '1 whole',
      x: labelProj[0], y: labelProj[1], z: labelAnchor3D[2] + 950,
      strong: (isFractionBar && highlight === 'fraction') || (!isFractionBar && highlight === 'whole'),
    });
  };

  for (let i = 0; i < whole; i++) {
    const cx = startX + i * (barW + gap);
    const dim = highlight === 'fraction';
    drawUnitBox(i, cx, 1, dim ? '#4d3b84' : '#4A90D9', false);
  }
  if (numerator > 0) {
    const cx = startX + whole * (barW + gap);
    const dim = highlight === 'whole';
    drawUnitBox(whole, cx, numerator / denominator, dim ? '#4d3b84' : '#FF8A50', true);
  }

  // ---- Improper fraction badge ----
  if (highlight === 'improper') {
    const improperNum = whole * denominator + numerator;
    polys.push({
      key: 'improper-badge',
      textLabel: `${improperNum}/${denominator} total parts`,
      x: width / 2, y: 26, z: 99999, strong: true, big: true,
    });
  }

  // ---- Number line strip ----
  if (highlight === 'numberline') {
    const lineY = height - 22;
    const lineX1 = width * 0.12;
    const lineX2 = width * 0.88;
    const span = lineX2 - lineX1;
    const position = whole + numerator / denominator;
    const markerX = lineX1 + span * ((position - whole) / 1 + (whole - whole)); // relative segment whole..whole+1
    const dotX = lineX1 + span * 0.5;
    polys.push({ key: 'numline', numberLineY: lineY, numberLineX1: lineX1, numberLineX2: lineX2, wholeVal: whole, dotFrac: numerator / denominator, z: 99998 });
  }

  polys.sort((a, b) => a.z - b.z);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ overflow: 'visible' }}>
      {polys.map((el) => {
        if (el.numberLineY !== undefined) {
          const dotX = el.numberLineX1 + (el.numberLineX2 - el.numberLineX1) * el.dotFrac;
          return (
            <g key="numline-group">
              <line x1={el.numberLineX1} y1={el.numberLineY} x2={el.numberLineX2} y2={el.numberLineY} stroke="#f0eaff" strokeWidth="2.5" />
              <line x1={el.numberLineX1} y1={el.numberLineY - 8} x2={el.numberLineX1} y2={el.numberLineY + 8} stroke="#f0eaff" strokeWidth="2.5" />
              <line x1={el.numberLineX2} y1={el.numberLineY - 8} x2={el.numberLineX2} y2={el.numberLineY + 8} stroke="#f0eaff" strokeWidth="2.5" />
              <text x={el.numberLineX1} y={el.numberLineY + 22} textAnchor="middle" fontSize="12" fontWeight="800" fill="#f0eaff">{el.wholeVal}</text>
              <text x={el.numberLineX2} y={el.numberLineY + 22} textAnchor="middle" fontSize="12" fontWeight="800" fill="#f0eaff">{el.wholeVal + 1}</text>
              <circle cx={dotX} cy={el.numberLineY} r="7" fill="#ffbe1a" stroke="#241454" strokeWidth="2" />
            </g>
          );
        }
        if (el.textLabel) {
          return (
            <text
              key={el.key}
              x={el.x} y={el.y}
              textAnchor="middle"
              fontSize={el.big ? 18 : el.strong ? 15 : 13}
              fontWeight={el.strong || el.big ? 900 : 700}
              fill={el.big ? '#ffbe1a' : el.strong ? '#ffbe1a' : '#f0eaff'}
            >
              {el.textLabel}
            </text>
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
                strokeWidth={el.strokeW || 1}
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
              strokeWidth={el.strokeW || 1.5}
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
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}
