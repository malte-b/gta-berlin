import { utm33, type Origin } from './geo';
import { t } from './i18n';
import { DATA } from './world';

/**
 * Point layers: datasets shown as labelled markers in the city.
 *
 * Two sources, one shape:
 *  - baked by pipeline/build_layers.py from Berlin's WFS services into
 *    data/layers/, already in world metres;
 *  - a GeoJSON or CSV file dropped onto the page, or a feature type of any
 *    WFS that allows browser requests (gdi.berlin.de does). Read and
 *    converted here, in the browser; files are never sent anywhere.
 *
 * GeoJSON may be WGS84 lon/lat (the standard), Berlin's own EPSG:25833 or
 * Web Mercator; the coordinates themselves give away which. A CSV is placed
 * by two columns, lat/lon or x/y in EPSG:25833, comma or semicolon separated,
 * German decimal commas allowed. Lines and areas are placed at their centre.
 * The import dialog picks the coordinate, label and attribute columns.
 */

export interface LayerPoint {
  x: number; z: number;
  /** label */
  n: string;
  /** further lines shown at the point, "key: value" for uploads */
  a: string[];
}

export interface PointLayer {
  id: string;
  name: string;
  colour: string;
  points: LayerPoint[];
  on: boolean;
  /** Baked layers came with the game; uploads can be removed again. */
  uploaded: boolean;
  attribution?: string;
}

/**
 * A dataset read but not yet placed: what the import dialog chooses from.
 * GeoJSON and WFS bring a geometry per row; CSV places by two of its columns.
 */
export interface Table {
  name: string;
  cols: string[];
  rows: Record<string, string>[];
  geom?: (Position | null)[];
  /** the coordinate system the document names, if any */
  crs?: Crs | null;
  note?: string;
}

/** Which columns place, label and describe the points. */
export interface Choice { name: string; x: string; y: string; label: string; attrs: string[] }

const UPLOAD_COLOURS = ['#f687b3', '#9f7aea', '#68d391', '#fc8181', '#63b3ed', '#faf089'];
const LABEL_KEYS = ['name', 'bezeichnung', 'titel', 'title', 'label', 'standort',
                    'schulname', 'einrichtung', 'adresse', 'address'];
const ID_KEYS = /^(fid|id|gml_id|objectid|ogc_fid|uuid|gid)$/i;
/** Lines of attributes a point carries at most. */
const MAX_ATTRS = 8;

/** The layers that came with the build. Empty if there are none. */
export async function loadBaked(): Promise<PointLayer[]> {
  try {
    const res = await fetch(DATA + 'layers/index.json');
    if (!res.ok) return [];
    const index = await res.json() as { layers: { id: string; name: string; colour: string;
                                                  file: string; attribution?: string }[] };
    return await Promise.all(index.layers.map(async (l) => {
      const data = await fetch(DATA + l.file).then((r) => r.json()) as
        { points: [number, number, string, string][] };
      return {
        id: l.id, name: l.name, colour: l.colour, on: true, uploaded: false,
        attribution: l.attribution,
        points: data.points.map(([x, z, n, d]) => ({ x, z, n, a: d ? [d] : [] })),
      };
    }));
  } catch {
    return [];
  }
}

let uploads = 0;

/** Points further than this from the world origin cannot be Berlin. */
const REACH = 60_000;

/** A dropped or picked file as a table. Throws with a readable reason. */
export async function readFile(file: File): Promise<Table> {
  const text = await file.text();
  const name = file.name.replace(/\.[^.]+$/, '');
  return /\.(csv|tsv|txt)$/i.test(file.name) ? fromCsv(text, name) : fromGeoJson(text, name);
}

/** Sensible first choices: known coordinate and label columns, a few attributes. */
export function guess(tab: Table): Choice {
  const lower = tab.cols.map((c) => c.toLowerCase());
  const find = (names: string[]) => tab.cols[lower.findIndex((c) => names.includes(c))] ?? '';
  let x = '', y = '';
  if (!tab.geom) {
    x = find(LON); y = find(LAT);
    if (!x || !y) { x = find(EAST); y = find(NORTH); }
  }
  const first = tab.rows[0] ?? {};
  const label = find(LABEL_KEYS) || tab.cols.find((c) => c !== x && c !== y && !ID_KEYS.test(c)
    && /\D/.test(first[c] ?? '') && (first[c] ?? '').length <= 60) || '';
  const attrs = tab.cols.filter((c) => ![x, y, label].includes(c) && !ID_KEYS.test(c)
    && tab.rows.some((r) => r[c])).slice(0, 5);
  return { name: tab.name, x, y, label, attrs };
}

/** The table placed as a layer, and how many of its points lay too far from
 *  Berlin to keep. Throws with a readable reason. */
export function toLayer(tab: Table, c: Choice, origin: Origin): { layer: PointLayer; outside: number } {
  if (!tab.geom && (!c.x || !c.y)) throw new Error(t('err.csvCols'));
  const all: LayerPoint[] = [];
  let bad: Position | null = null;
  tab.rows.forEach((row, i) => {
    const p = tab.geom ? tab.geom[i] : [num(row[c.x]), num(row[c.y])];
    if (!p || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return;
    const crs = tab.crs ?? guessCrs(p[0], p[1]);
    if (!crs) { bad ??= p; return; }
    const [x, z] = toWorld(p[0], p[1], crs, origin);
    const a = c.attrs.filter((k) => row[k]).slice(0, MAX_ATTRS).map((k) => `${k}: ${clean(row[k], 60)}`);
    all.push({ x, z, n: clean(row[c.label] ?? '', 80) || c.name, a });
  });
  if (!all.length) {
    const b = bad as Position | null;
    throw new Error(b ? t('err.crs', { x: b[0], y: b[1] }) : t('err.noPoints'));
  }
  // a wrong guess about columns or coordinate system lands points far away
  const points = all.filter((p) => Math.hypot(p.x, p.z) < REACH);
  if (!points.length) throw new Error(t('err.farAway', { n: all.length }));
  return {
    layer: {
      id: `upload-${++uploads}`, name: c.name,
      colour: UPLOAD_COLOURS[(uploads - 1) % UPLOAD_COLOURS.length],
      points, on: true, uploaded: true,
    },
    outside: all.length - points.length,
  };
}

function num(s: string | undefined): number {
  return Number((s ?? '').trim().replace(',', '.'));
}

function clean(s: string, max: number): string {
  return s.replace(/\s+/g, ' ').trim().slice(0, max);
}

/* --- WFS --------------------------------------------------------------------- */

/** Most feature types are a few thousand features; more would not be read. */
const WFS_MAX = 10_000;

/** The service address without its query, whatever page of it was pasted. */
export function wfsBase(input: string): { base: string; type: string } {
  let u: URL;
  try {
    u = new URL(input.trim());
  } catch {
    throw new Error(t('wfs.badUrl'));
  }
  const type = [...u.searchParams].find(([k]) => /^typenames?$/i.test(k))?.[1] ?? '';
  u.search = '';
  return { base: u.toString(), type };
}

/** The feature types a WFS offers, from its capabilities. */
export async function wfsTypes(base: string): Promise<{ name: string; title: string }[]> {
  const xml = await get(`${base}?SERVICE=WFS&REQUEST=GetCapabilities`);
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const kid = (el: Element, tag: string) =>
    [...el.children].find((c) => c.localName === tag)?.textContent?.trim() ?? '';
  const types = [...doc.getElementsByTagNameNS('*', 'FeatureType')]
    .map((ft) => ({ name: kid(ft, 'Name'), title: kid(ft, 'Title') }))
    .filter((ft) => ft.name);
  if (!types.length) throw new Error(t('wfs.noTypes'));
  return types;
}

/** One feature type as a table, asked for as GeoJSON in WGS84. */
export async function wfsTable(base: string, type: string, title: string): Promise<Table> {
  const text = await get(`${base}?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature`
    + `&TYPENAMES=${encodeURIComponent(type)}&OUTPUTFORMAT=application/json`
    + `&SRSNAME=EPSG:4326&COUNT=${WFS_MAX}`);
  if (!/^\s*\{/.test(text)) throw new Error(t('wfs.noJson'));
  const table = fromGeoJson(text, title || type.replace(/^.*:/, ''));
  const total = (JSON.parse(text) as { numberMatched?: number }).numberMatched;
  if (total && total > table.rows.length) {
    table.note = t('wfs.capped', { n: table.rows.length, total });
  }
  return table;
}

async function get(url: string): Promise<string> {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    // a refused cross-origin request looks exactly like an unreachable host
    throw new Error(t('wfs.unreachable'));
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

/* --- coordinates ------------------------------------------------------------ */

type Crs = 'wgs84' | 'utm33' | 'mercator';
type Position = number[];

/** Which system a coordinate pair is in, judged by where Berlin would be. */
function guessCrs(x: number, y: number): Crs | null {
  if (Math.abs(x) <= 180 && Math.abs(y) <= 90) return 'wgs84';
  if (x > 200_000 && x < 800_000 && y > 5_000_000 && y < 6_500_000) return 'utm33';
  if (x > 1_000_000 && x < 2_000_000 && y > 6_500_000 && y < 7_500_000) return 'mercator';
  return null;
}

function toWorld(x: number, y: number, crs: Crs, origin: Origin): [number, number] {
  let e = x, n = y;
  if (crs === 'mercator') {
    const lon = (x / 6378137) * (180 / Math.PI);
    const lat = (2 * Math.atan(Math.exp(y / 6378137)) - Math.PI / 2) * (180 / Math.PI);
    [e, n] = utm33(lon, lat);
  } else if (crs === 'wgs84') {
    // Near Berlin latitude (52) always exceeds longitude (13): a pair the
    // other way round is lat/lon, as some services and spreadsheets write it.
    [e, n] = x > y ? utm33(y, x) : utm33(x, y);
  }
  return [e - origin.e, -(n - origin.n)];
}

/* --- GeoJSON ------------------------------------------------------------------- */

interface Geometry { type: string; coordinates?: unknown; geometries?: Geometry[] }
interface Feature { geometry: Geometry | null; properties?: Record<string, unknown> | null }

function fromGeoJson(text: string, name: string): Table {
  let doc: { type?: string; features?: Feature[]; crs?: { properties?: { name?: string } } };
  try {
    doc = JSON.parse(text);
  } catch {
    throw new Error(t('err.json'));
  }
  const feats: Feature[] = doc.type === 'FeatureCollection' ? doc.features ?? []
    : doc.type === 'Feature' ? [doc as Feature] : [];
  if (!feats.length) throw new Error(t('err.noFeatures'));
  const named = doc.crs?.properties?.name ?? '';
  const crs: Crs | null = /25833/.test(named) ? 'utm33' : /3857|900913/.test(named) ? 'mercator' : null;
  const cols = new Set<string>();
  const rows = feats.map((f) => {
    const row: Record<string, string> = {};
    for (const [k, v] of Object.entries(f.properties ?? {})) {
      if (v === null || v === undefined) continue;
      cols.add(k);
      row[k] = typeof v === 'object' ? JSON.stringify(v) : String(v);
    }
    return row;
  });
  return { name, cols: [...cols], rows, geom: feats.map((f) => centre(f.geometry)), crs };
}

/** A point for any geometry: itself, or the mean of its largest part's vertices. */
function centre(g: Geometry | null): Position | null {
  if (!g) return null;
  const c = g.coordinates as unknown;
  switch (g.type) {
    case 'Point': return c as Position;
    case 'MultiPoint': return (c as Position[])[0] ?? null;
    case 'LineString': return mean(c as Position[]);
    case 'MultiLineString': return mean(largest(c as Position[][]));
    case 'Polygon': return mean((c as Position[][])[0] ?? []);
    case 'MultiPolygon': return mean(largest((c as Position[][][]).map((p) => p[0] ?? [])));
    case 'GeometryCollection': return centre(g.geometries?.[0] ?? null);
    default: return null;
  }
}

function largest(parts: Position[][]): Position[] {
  return parts.reduce((a, b) => (b.length > a.length ? b : a), [] as Position[]);
}

function mean(pts: Position[]): Position | null {
  if (!pts.length) return null;
  return [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
}

/* --- CSV --------------------------------------------------------------------- */

const LAT = ['lat', 'latitude', 'breite', 'breitengrad', 'y_wgs84', 'wgs84_lat'];
const LON = ['lon', 'lng', 'long', 'longitude', 'laenge', 'länge', 'laengengrad', 'x_wgs84', 'wgs84_lon'];
const EAST = ['x', 'rechtswert', 'easting', 'utm_x', 'x_25833'];
const NORTH = ['y', 'hochwert', 'northing', 'utm_y', 'y_25833'];

function fromCsv(text: string, name: string): Table {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) throw new Error(t('err.csvEmpty'));
  const head = lines[0];
  const sep = [';', '\t', ','].reduce((a, b) => (count(head, b) > count(head, a) ? b : a), ',');
  const cols = splitRow(head, sep).map((c) => c.trim());
  const rows = lines.slice(1).map((line) => {
    const cells = splitRow(line, sep);
    return Object.fromEntries(cols.map((c, i) => [c, (cells[i] ?? '').trim()]));
  });
  return { name, cols, rows };
}

function count(s: string, ch: string): number {
  return s.split(ch).length - 1;
}

/** One CSV row, honouring double quotes around fields that hold the separator. */
function splitRow(line: string, sep: string): string[] {
  const out: string[] = [];
  let cur = '', quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') { cur += '"'; i++; } else quoted = !quoted;
    } else if (ch === sep && !quoted) {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}
