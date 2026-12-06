// Bakes the map of the footer's globe from Natural Earth (the world-atlas package, 1:110m): coastlines
// and country borders as lines in whole tenths of a degree, small enough to fetch when the footer comes near.
//
//   node scripts/globe.mjs          writes public/globe.json
//   node scripts/globe.mjs --test
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

/** A TopoJSON topology of countries → { coast, border }: lists of lines, each a flat list of numbers:
 *  lon*10 and lat*10 of the first point, then the step to each next point. An arc one country uses is a
 *  coast, an arc two share is a border. The cut the data makes along the 180th meridian is not drawn, and
 *  lines wholly south of `south` degrees are left out (the globe never shows them). */
export const lines = (topo, south = -60) => {
  const used = new Map();
  const count = (a) => (Array.isArray(a) ? a.forEach(count) : used.set(a < 0 ? ~a : a, (used.get(a < 0 ? ~a : a) ?? 0) + 1));
  topo.objects.countries.geometries.forEach((geo) => count(geo.arcs));
  const [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate, out = { coast: [], border: [] };
  topo.arcs.forEach((arc, i) => {
    const into = used.get(i) > 1 ? out.border : out.coast;
    let x = 0, y = 0, line = [], px, py, north = -Infinity;
    const end = () => {
      if (line.length > 2 && north > south * 10) into.push(line);
      (line = []), (north = -Infinity);
    };
    for (const [dx, dy] of arc) {
      (x += dx), (y += dy);
      const lon = Math.round((x * sx + tx) * 10), lat = Math.round((y * sy + ty) * 10);
      if (line.length && lon === px && lat === py) continue;
      if (line.length && Math.abs(lon) === 1800 && Math.abs(px) === 1800) end();
      line.push(line.length ? lon - px : lon, line.length ? lat - py : lat);
      (px = lon), (py = lat), (north = Math.max(north, lat));
    }
    end();
  });
  return out;
};

if (process.argv.includes('--test')) {
  const { default: assert } = await import('node:assert/strict');
  // two countries: arc 0 is theirs in common, arc 1 belongs to one, arc 2 runs down the 180th meridian
  const topo = {
    transform: { scale: [1, 1], translate: [0, 0] },
    objects: { countries: { geometries: [{ arcs: [[0, 1]] }, { arcs: [[[~0, 2]]] }] } },
    arcs: [[[10, 10], [5, 0]], [[15, 10], [0, 5], [0, 0], [2, 1]], [[180, 0], [0, 10], [0, 10]]],
  };
  assert.deepEqual(lines(topo), { coast: [[150, 100, 0, 50, 20, 10]], border: [[100, 100, 50, 0]] }, 'shared arcs are borders, repeats and the 180th meridian go');
  assert.deepEqual(lines(topo, 16).coast, [], 'what lies south of the view is left out');
  console.log('globe.mjs: ok');
} else {
  const map = lines(createRequire(import.meta.url)('world-atlas/countries-110m.json'));
  const json = JSON.stringify(map);
  writeFileSync(new URL('../public/globe.json', import.meta.url), json);
  console.log(`public/globe.json: ${map.coast.length} coasts, ${map.border.length} borders, ${(json.length / 1024).toFixed(1)} KiB`);
}
