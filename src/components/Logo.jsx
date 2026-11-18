/** The angelcloud mark, copied from frontend/src/components/logo.tsx. */
export const MARK = [
  '.......TTTTTT.......',
  '......T......T......',
  '.......TTTTTT.......',
  '....................',
  '........OOOO........',
  '......OOPPPPOO......',
  '.....OPLLPPPPPO.OO..',
  '..OO.OPLPPPPPPPOPPO.',
  '.OPPOPPPPPPPPPPPPPO.',
  'OPPPPPPKPPPPKPPPPPPO',
  'OPPPPBPPPPPPPPBPPPPO',
  'OPPPPPPPPKKPPPPPPPPO',
  '.OOOOOOOOOOOOOOOOOO.',
];

export const MARK_COLORS = {
  T: 'var(--docs-brand-turquoise)',
  O: '#7a62d6',
  P: '#c4b5ff',
  L: '#efeaff',
  K: '#3b2a6b',
  B: '#f27fae',
};

export function pixelRuns(map, colors, top = 0) {
  const runs = [];
  map.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      let w = 1;
      while (row[x + w] === c) w += 1;
      if (colors[c]) runs.push({ x, y: y + top, w, fill: colors[c], key: `${c}${x},${y + top}` });
      x += w;
    }
  });
  return runs;
}

export default function Logo({ className = 'docs-logo', halo = true }) {
  const top = halo ? 0 : 4;
  return (
    <svg viewBox={`0 ${top} 20 ${13 - top}`} className={className} shapeRendering="crispEdges" aria-hidden="true">
      {pixelRuns(halo ? MARK : MARK.slice(top), MARK_COLORS, top).map((r) => (
        <rect key={r.key} x={r.x} y={r.y} width={r.w} height="1" fill={r.fill} />
      ))}
    </svg>
  );
}
