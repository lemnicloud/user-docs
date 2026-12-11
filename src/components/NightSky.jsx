import { useId } from 'react';

/** A faint star field and a pixel cloud sea, from frontend/src/components/night-sky.tsx and pixel-horizon.tsx. */

const LAYERS = [
  {
    id: 'far',
    stars: [
      { x: 14, y: 22, s: 1, min: 0.25, max: 0.7, dur: '3.4s', delay: '-0.7s' },
      { x: 126, y: 48, s: 1, min: 0.25, max: 0.75, dur: '2.8s', delay: '-1.4s' },
      { x: 68, y: 92, s: 1, min: 0.25, max: 0.65, dur: '3.9s', delay: '-0.3s' },
      { x: 96, y: 140, s: 1, min: 0.25, max: 0.7, dur: '3.1s', delay: '-4.6s' },
      { x: 8, y: 198, s: 1, min: 0.25, max: 0.65, dur: '5.3s', delay: '-2.0s' },
      { x: 36, y: 250, s: 1, min: 0.25, max: 0.7, dur: '2.9s', delay: '-4.2s' },
      { x: 62, y: 292, s: 1, min: 0.25, max: 0.65, dur: '3.3s', delay: '-2.6s' },
      { x: 140, y: 372, s: 1, min: 0.25, max: 0.7, dur: '4.6s', delay: '-4.8s' },
      { x: 48, y: 400, s: 1, min: 0.25, max: 0.65, dur: '3.8s', delay: '-0.2s' },
      { x: 24, y: 448, s: 1, min: 0.25, max: 0.7, dur: '3.0s', delay: '-5.6s' },
      { x: 72, y: 470, s: 1, min: 0.25, max: 0.6, dur: '4.4s', delay: '-1.3s' },
      { x: 40, y: 520, s: 1, min: 0.25, max: 0.6, dur: '5.2s', delay: '-0.8s' },
      { x: 92, y: 546, s: 1, min: 0.25, max: 0.65, dur: '3.7s', delay: '-4.0s' },
    ],
  },
  {
    id: 'mid',
    stars: [
      { x: 42, y: 36, s: 1, min: 0.25, max: 0.9, dur: '4.7s', delay: '-2.2s' },
      { x: 28, y: 74, s: 1, min: 0.25, max: 0.9, dur: '5.1s', delay: '-3.3s' },
      { x: 148, y: 110, s: 1, min: 0.25, max: 0.8, dur: '6.0s', delay: '-2.8s' },
      { x: 54, y: 162, s: 1, min: 0.25, max: 0.9, dur: '4.9s', delay: '-0.9s' },
      { x: 132, y: 176, s: 1, min: 0.25, max: 0.8, dur: '2.6s', delay: '-3.7s' },
      { x: 118, y: 228, s: 1, min: 0.25, max: 0.9, dur: '4.5s', delay: '-1.8s' },
      { x: 150, y: 268, s: 1, min: 0.25, max: 0.85, dur: '5.7s', delay: '-0.4s' },
      { x: 100, y: 312, s: 1, min: 0.25, max: 0.9, dur: '4.1s', delay: '-5.2s' },
      { x: 84, y: 354, s: 1, min: 0.25, max: 0.8, dur: '2.7s', delay: '-1.6s' },
      { x: 108, y: 424, s: 1, min: 0.25, max: 0.9, dur: '5.9s', delay: '-2.4s' },
      { x: 128, y: 492, s: 1, min: 0.25, max: 0.85, dur: '2.5s', delay: '-3.5s' },
      { x: 30, y: 304, s: 1, min: 0.25, max: 0.9, dur: '3.5s', delay: '-4.9s' },
    ],
  },
  {
    id: 'near',
    stars: [
      { x: 88, y: 18, s: 2, min: 0.3, max: 1, dur: '5.5s', delay: '-4.1s', sparkle: true },
      { x: 112, y: 80, s: 1, min: 0.25, max: 1, dur: '4.3s', delay: '-5.0s' },
      { x: 20, y: 128, s: 2, min: 0.28, max: 0.95, dur: '5.8s', delay: '-1.1s', sparkle: true },
      { x: 76, y: 210, s: 2, min: 0.25, max: 0.85, dur: '3.6s', delay: '-5.4s' },
      { x: 18, y: 336, s: 2, min: 0.28, max: 1, dur: '5.4s', delay: '-3.0s', sparkle: true },
      { x: 52, y: 58, s: 2, min: 0.3, max: 1, dur: '5.0s', delay: '-2.9s', sparkle: true },
      { x: 124, y: 154, s: 2, min: 0.28, max: 0.95, dur: '4.2s', delay: '-0.5s' },
    ],
  },
];

const TILES = [
  { dx: 0, dy: 0 },
  { dx: 160, dy: 0 },
  { dx: 0, dy: 640 },
  { dx: 160, dy: 640 },
];

// The pixel cloud sea along the bottom, a copy of frontend/src/components/pixel-horizon.tsx;
// change both together. It is drawn at a fixed size, HORIZON_SCALE screen pixels per art pixel,
// and repeats sideways, so it never stretches however wide the pane is. Two layers of round
// cumulus tops, a dim, taller one at the back and a brighter one in front with a lit rim, each
// drifting at its own pace (custom.css).
const HORIZON_SCALE = 4;
const HORIZON_W = 120;
const HORIZON_H = 26;
const HORIZON_BACK = [[8, 11], [29, 7], [47, 13], [69, 9], [87, 12], [107, 8]];
const HORIZON_FRONT = [[0, 7], [15, 5], [27, 8], [41, 5], [54, 7], [65, 4], [77, 8], [92, 6], [103, 7], [114, 5]];

/** Each column's height: a base, plus the tallest dome over it. Domes wrap at the tile's edges,
    and each has a flat two-pixel crown. */
function horizonHeights(bumps, base, squash) {
  return Array.from({ length: HORIZON_W }, (_, x) => {
    let top = 0;
    for (const [cx, r] of bumps) {
      const dx = Math.abs(x + 0.5 - cx);
      const d = Math.min(dx, HORIZON_W - dx);
      if (d < r) top = Math.max(top, Math.floor(Math.sqrt(r * r - d * d) * squash));
    }
    return base + top;
  });
}

/** Columns of equal height merged into one rectangle each, down to the bottom (or `depth` deep). */
function horizonColumns(hs, depth) {
  let d = '';
  for (let x = 0; x < hs.length; ) {
    let end = x + 1;
    while (end < hs.length && hs[end] === hs[x]) end++;
    const w = end - x;
    d += `M${x} ${HORIZON_H - hs[x]}h${w}v${depth ?? hs[x]}h${-w}z`;
    x = end;
  }
  return d;
}

const backHeights = horizonHeights(HORIZON_BACK, 5, 1);
const frontHeights = horizonHeights(HORIZON_FRONT, 3, 0.9);
const HORIZON_PATHS = {
  back: horizonColumns(backHeights),
  front: horizonColumns(frontHeights),
  rim: horizonColumns(frontHeights, 1),
};
const TILE_PX = HORIZON_W * HORIZON_SCALE;
const HEIGHT_PX = HORIZON_H * HORIZON_SCALE;

function PixelHorizon() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const back = `${id}-horizon-back`;
  const front = `${id}-horizon-front`;
  return (
    <svg className="night-horizon" height={HEIGHT_PX} shapeRendering="crispEdges" style={{ '--horizon-tile': `${TILE_PX}px` }}>
      <defs>
        <pattern id={back} width={TILE_PX} height={HEIGHT_PX} patternUnits="userSpaceOnUse">
          <path className="night-cloud-back" d={HORIZON_PATHS.back} transform={`scale(${HORIZON_SCALE})`} />
        </pattern>
        <pattern id={front} width={TILE_PX} height={HEIGHT_PX} patternUnits="userSpaceOnUse">
          <path className="night-cloud-front" d={HORIZON_PATHS.front} transform={`scale(${HORIZON_SCALE})`} />
          <path className="night-cloud-rim" d={HORIZON_PATHS.rim} transform={`scale(${HORIZON_SCALE})`} />
        </pattern>
      </defs>
      <rect className="night-horizon-back" width={4096 + TILE_PX} height={HEIGHT_PX} fill={`url(#${back})`} />
      <rect className="night-horizon-front" width={4096 + TILE_PX} height={HEIGHT_PX} fill={`url(#${front})`} />
    </svg>
  );
}

function starStyle(s) {
  return {
    '--star-dur': s.dur,
    '--star-delay': s.delay,
    '--star-min': String(s.min),
    '--star-max': String(s.max),
  };
}

function StarGroup({ star, tx, ty }) {
  const x = star.x + tx;
  const y = star.y + ty;
  const style = starStyle(star);
  return (
    <g>
      <rect className="night-star" x={x} y={y} width={star.s} height={star.s} style={style} />
      {star.sparkle && (
        <>
          <rect className="night-plus" x={x - 1} y={y} width={1} height={star.s} style={style} />
          <rect className="night-plus" x={x + star.s} y={y} width={1} height={star.s} style={style} />
          <rect className="night-plus" x={x} y={y - 1} width={star.s} height={1} style={style} />
          <rect className="night-plus" x={x} y={y + star.s} width={star.s} height={1} style={style} />
        </>
      )}
    </g>
  );
}

export default function NightSky() {
  return (
    <div className="night-sky" aria-hidden="true">
      <svg viewBox="0 0 160 640" preserveAspectRatio="xMidYMax slice" className="night-sky__svg" shapeRendering="crispEdges">
        {LAYERS.map((layer) => (
          <g key={layer.id} className={`night-layer night-layer-${layer.id}`}>
            {TILES.map((tile) => (
              <g key={`${tile.dx}-${tile.dy}`}>
                {layer.stars.map((star, i) => (
                  <StarGroup key={i} star={star} tx={tile.dx} ty={tile.dy} />
                ))}
              </g>
            ))}
          </g>
        ))}
        <g className="night-shoot">
          <rect x="0" y="0" width="2" height="1" opacity="0.9" />
          <rect x="-3" y="1" width="2" height="1" opacity="0.45" />
          <rect x="-6" y="2" width="1" height="1" opacity="0.2" />
        </g>
      </svg>
      <PixelHorizon />
    </div>
  );
}
