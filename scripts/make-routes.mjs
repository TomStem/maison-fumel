// Precomputes the direct driving route from the house to each place in app/data/places.json,
// plus notable sights (castles, abbeys, remarkable churches from OpenStreetMap) along it,
// and writes app/data/routes.json. Visitors never call a routing or map service.
// A place can set "minutes" and "km" to override the computed values, and "via" points to make the
// line follow a particular road. "router": "osrm" uses a second routing service, for where the default
// one draws a detour. Run with `npm run routes`.
// Each sight carries its wikidata id; photo, credit and Wikipedia links for it live in app/data/sights.json
// and the texts under page.area.sights in the locale files, so a re-run never wipes them.
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { house, places } = JSON.parse(await readFile(join(root, 'app/data/places.json'), 'utf8'));

const server = 'https://valhalla1.openstreetmap.de/route';
const tolerance = 0.00005; // degrees, roughly 5 m
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Valhalla encodes polylines with 6 decimals.
const decode = (str) => {
  const points = [];
  let index = 0;
  let lat = 0;
  let lng = 0;
  const next = () => {
    let result = 0;
    let shift = 0;
    let byte;
    do {
      byte = str.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    return result & 1 ? ~(result >> 1) : result >> 1;
  };
  while (index < str.length) {
    lat += next();
    lng += next();
    points.push([lat / 1e6, lng / 1e6]);
  }
  return points;
};

// Output uses 5 decimals (about 1 m), the standard polyline format.
const encode = (points) => {
  let prevLat = 0;
  let prevLng = 0;
  const put = (value) => {
    let v = value < 0 ? ~(value << 1) : value << 1;
    let out = '';
    while (v >= 0x20) {
      out += String.fromCharCode((0x20 | (v & 0x1f)) + 63);
      v >>= 5;
    }
    return out + String.fromCharCode(v + 63);
  };
  return points
    .map(([lat, lng]) => {
      const la = Math.round(lat * 1e5);
      const ln = Math.round(lng * 1e5);
      const out = put(la - prevLat) + put(ln - prevLng);
      prevLat = la;
      prevLng = ln;
      return out;
    })
    .join('');
};

// Douglas-Peucker
const simplify = (points, tol) => {
  const keep = new Array(points.length).fill(false);
  keep[0] = keep[points.length - 1] = true;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let max = 0;
    let at = -1;
    const [ay, ax] = points[a];
    const [by, bx] = points[b];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1e-12;
    for (let i = a + 1; i < b; i++) {
      const [py, px] = points[i];
      const d = Math.abs(dy * (px - ax) - dx * (py - ay)) / len;
      if (d > max) {
        max = d;
        at = i;
      }
    }
    if (max > tol) {
      keep[at] = true;
      stack.push([a, at], [at, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
};

const osrm = async (locations) => {
  const coords = locations.map(({ lat, lng }) => `${lng},${lat}`).join(';');
  const response = await fetch(
    `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=polyline6&continue_straight=true`,
    { headers: { 'User-Agent': 'maison-fumel-routes/1.0' } },
  );
  if (!response.ok) throw new Error(`OSRM ${response.status}: ${await response.text()}`);
  const [best] = (await response.json()).routes;
  return {
    minutes: Math.round(best.duration / 60),
    km: Math.round(best.distance / 1000),
    points: simplify(decode(best.geometry), tolerance),
  };
};

const route = async (locations) => {
  const body = {
    locations: locations.map(({ lat, lng, type = 'break' }) => ({ lat, lon: lng, type })),
    costing: 'auto',
    directions_type: 'none',
  };
  const response = await fetch(server, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'User-Agent': 'maison-fumel-routes/1.0' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Valhalla ${response.status}: ${await response.text()}`);
  const { trip } = await response.json();
  const points = simplify(decode(trip.legs[0].shape), tolerance);
  return {
    minutes: Math.round(trip.summary.time / 60),
    km: Math.round(trip.summary.length),
    points,
  };
};

// Distances in metres on a flat approximation, fine at this scale.
const mPerDeg = 111320;
const cos = Math.cos((house.lat * Math.PI) / 180);
const metres = ([lat, lng], [lat2, lng2]) => Math.hypot((lat2 - lat) * mPerDeg, (lng2 - lng) * mPerDeg * cos);

// Distance of a point to the route and how far along the route it is.
const locate = (points, p) => {
  let best = { off: Infinity, along: 0 };
  let walked = 0;
  for (let i = 1; i < points.length; i++) {
    const [a, b] = [points[i - 1], points[i]];
    const len = metres(a, b);
    const t = len
      ? Math.max(0, Math.min(1, (((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1]) * cos * cos) /
          ((b[0] - a[0]) ** 2 + ((b[1] - a[1]) * cos) ** 2)) || 0))
      : 0;
    const off = metres([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], p);
    if (off < best.off) best = { off, along: walked + len * t };
    walked += len;
  }
  return { ...best, total: walked };
};

const overpass = 'https://overpass-api.de/api/interpreter';
const maxSights = 4;
const corridor = 1000; // metres from the route
const keepClear = 2000; // metres around the house and the destination

// Castles, abbeys and palaces that have a wikipedia/wikidata entry, and churches or chapels
// with a wikipedia article and a heritage listing. Ruins, towers, farms etc. are left out.
const candidates = async (points) => {
  // A shorter line for the query that stays within ~300 m of the road; pickSights filters exactly.
  const coords = simplify(points, 0.003).join(',');
  const near = `(around:${corridor + 300},${coords})`;
  const query = `[out:json][timeout:60];(
    nwr["historic"~"^(castle|abbey|palace)$"]["wikidata"]${near};
    nwr["historic"~"^(castle|abbey|palace)$"]["wikipedia"]${near};
    nwr["building"~"^(cathedral|church|chapel)$"]["wikipedia"]["heritage"]${near};
    node["place"~"^(city|town|village)$"]["name"](around:2500,${coords});
  );out center tags;`;
  let response;
  for (let wait = 10000; ; wait *= 2) {
    response = await fetch(overpass, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'maison-fumel-routes/1.0' },
      body: 'data=' + encodeURIComponent(query),
    });
    if (response.ok) break;
    if (![429, 504].includes(response.status) || wait > 80000) {
      throw new Error(`Overpass ${response.status}: ${await response.text()}`);
    }
    await sleep(wait); // the public server is busy: back off and retry
  }
  const { elements } = await response.json();
  const villages = elements.filter((e) => e.tags.place);
  return elements
    .filter((e) => e.tags.name && !e.tags.place)
    .map((e) => {
      const at = [e.lat ?? e.center.lat, e.lon ?? e.center.lon];
      // A church name alone ("Église Saint-Louis") says little: add the nearest village.
      const village = e.tags.historic
        ? undefined
        : villages.sort((a, b) => metres(at, [a.lat, a.lon]) - metres(at, [b.lat, b.lon]))[0]?.tags.name;
      return {
        id: e.tags.wikidata,
        name: village ? `${e.tags.name} (${village})` : e.tags.name,
        lat: at[0],
        lng: at[1],
        rank: e.tags.historic ? 2 : 1, // castles and abbeys before churches
      };
    });
};

const pickSights = (points, found, place) => {
  const { total } = locate(points, points[0]);
  const spacing = Math.min(total / (maxSights * 2), 8000);
  const chosen = [];
  const sorted = found
    .map((s) => ({ ...s, ...locate(points, [s.lat, s.lng]) }))
    .filter(
      (s) =>
        s.off <= corridor &&
        metres([s.lat, s.lng], [house.lat, house.lng]) > keepClear &&
        metres([s.lat, s.lng], [place.lat, place.lng]) > keepClear,
    )
    .sort((a, b) => b.rank - a.rank || a.off - b.off);
  for (const s of sorted) {
    const duplicate = chosen.some(
      (c) => c.name.toLowerCase() === s.name.toLowerCase() || metres([c.lat, c.lng], [s.lat, s.lng]) < 500,
    );
    if (duplicate || chosen.some((c) => Math.abs(c.along - s.along) < spacing)) continue;
    // Plain churches only fill up to two sights: they are no reason on their own to look out the window.
    if (s.rank === 1 && chosen.length >= 2) continue;
    chosen.push(s);
    if (chosen.length === maxSights) break;
  }
  return chosen
    .sort((a, b) => a.along - b.along)
    .map(({ id, name, lat, lng }) => ({ id, name, lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5 }));
};

const routes = {};

for (const place of places) {
  const via = (place.via ?? []).map((point) => ({ ...point, type: 'through' }));
  const { minutes, km, points } = await (place.router === 'osrm' ? osrm : route)([house, ...via, place]);
  await sleep(1100);
  const sights = pickSights(points, await candidates(points), place);
  await sleep(3000);
  routes[place.key] = { minutes: place.minutes ?? minutes, km: place.km ?? km, line: encode(points), sights };
  console.log(place.key, routes[place.key].minutes, routes[place.key].km, sights.map((s) => s.name).join(' | ') || '-');
}

// Sights without curated info still work (name only), but are worth a look.
const curated = JSON.parse(await readFile(join(root, 'app/data/sights.json'), 'utf8'));
for (const [key, { sights }] of Object.entries(routes)) {
  for (const s of sights) {
    if (!s.id) console.warn(`WARNING ${key}: "${s.name}" has no wikidata id, so no info can be attached`);
    else if (!curated[s.id]) console.warn(`WARNING ${key}: "${s.name}" (${s.id}) has no entry in app/data/sights.json`);
  }
}

await writeFile(join(root, 'app/data/routes.json'), JSON.stringify(routes) + '\n');

