// Works out which pieces lie close to each other, why, and where they stand on the chart.
// Nothing here reads files or knows about pages, so it can be tested by itself.
import type { Both, Chart, Lang, Near, Piece, Place, Source } from './types';
import type { PlaceData } from './places';

type Joined = { a: string; b: string; why: Both };
type Dependency = { from: string; to: string; how: string };
type Concept = { name: Both; find: Record<Lang, RegExp>; once?: boolean };
export type Input = { sources: Source[]; places: PlaceData[]; joined: Joined[]; apart: [string, string][]; concepts: Concept[]; dependencies: Dependency[]; warn?: (text: string) => void };

/** Finds a piece from the last part of its address, or the beginning of it. */
export function finder(urls: string[]) {
	return (name: string): number[] => {
		if (name.endsWith('/*')) return urls.flatMap((u, i) => (u.startsWith(name.slice(0, -1)) ? [i] : []));
		const whole = urls.flatMap((u, i) => (u === name || u === name.replace(/\/$/, '') ? [i] : [])); if (whole.length) return whole;
		const ends = (u: string) => u.replace(/\/$/, '').replace(/\.html$/, ''), tail = name.startsWith('/') ? name : `/${name}`;
		const exact = urls.flatMap((u, i) => (ends(u).endsWith(tail) ? [i] : [])); if (exact.length) return exact;
		return urls.flatMap((u, i) => (`/${ends(u).split('/').pop()}`.startsWith(tail) ? [i] : []));
	};
}

const SMALL = new Set('about above after again against all also although always among and another any anything are around because become been before being below between both but can cannot could did does doing done down each either enough even every everything few first for from further get gets give given goes going had has have having hence her here hers him his how however into its itself just know less let like made make makes many may maybe might more most much must need never new next not nothing now off often once one only onto other others our ours out over own part people perhaps rather really same say says see seem should since some something still such take than that the their them then there these they thing things this those though through time together too toward towards two under until upon use used using very want was way ways well were what when where whether which while who whole whose why will with within without would yet you your'.split(' '));
const words = (text: string) => (text.toLowerCase().match(/\p{L}{4,}/gu) ?? []).filter((w) => !SMALL.has(w)).map((w) => w.replace(/(?:ies)$/, 'y').replace(/(?<=\p{L}{4})(?:es|s)$/u, ''));

/** How much each pair of pieces has in common, from 0 to 1, by the words that are special to them. */
export function likeness(sources: Source[]): number[][] {
	const bags = sources.map((s) => { const bag = new Map<string, number>(); const put = (text: string, n: number) => words(text).forEach((w) => bag.set(w, (bag.get(w) ?? 0) + n)); put(s.text.en.slice(0, 60000), 1); put(s.about.en, 4); put(s.title.en, 6); put(s.tags.join(' ').replaceAll('-', ' '), 5); return bag; });
	const seen = new Map<string, number>(); bags.forEach((b) => b.forEach((_, w) => seen.set(w, (seen.get(w) ?? 0) + 1)));
	const vectors = bags.map((bag) => { const v = [...bag].filter(([w]) => seen.get(w)! > 1 && seen.get(w)! < sources.length * 0.5).map(([w, n]) => [w, (1 + Math.log(n)) * Math.log(sources.length / seen.get(w)!)] as [string, number]).sort((a, b) => b[1] - a[1]).slice(0, 150), size = Math.hypot(...v.map((x) => x[1])) || 1; return new Map(v.map(([w, x]) => [w, x / size])); });
	return vectors.map((a, i) => vectors.map((b, k) => { if (i === k) return 0; let sum = 0; for (const [w, x] of a) sum += x * (b.get(w) ?? 0); return sum; }));
}

/** How strongly each piece is about each concept, from 0 to 1. A word that the whole site uses has to be used unusually much. */
export function about(sources: Source[], concepts: Concept[]): number[][] {
	const count = (text: string, find: RegExp) => text.match(find)?.length ?? 0;
	const body = sources.map((s) => { const l: Lang = s.text.en.length > 80 ? 'en' : 'sv', length = Math.max(250, s.text[l].length / 6); return concepts.map((c) => { const n = count(s.text[l], c.find[l]); return n > 1 ? n / length : 0; }); });
	const usual = concepts.map((_, c) => body.reduce((sum, b) => sum + b[c], 0) / sources.length || 1);
	return sources.map((s, i) => concepts.map((c, k) => Math.min(1, 0.45 * Math.min(2, count(`${s.title.en}. ${s.about.en}. ${s.tags.join(' ').replaceAll('-', ' ')}`, c.find.en)) + (body[i][k] > 0.0006 ? Math.min(0.75, body[i][k] / usual[k] / 5) : 0))));
}
const list = (x: string[], and: string) => (x.length < 2 ? x.join('') : `${x.slice(0, -1).join(', ')} ${and} ${x.at(-1)}`);

export function build({ sources, places, joined, apart, concepts, dependencies, warn = () => {} }: Input): Chart {
	const n = sources.length, urls = sources.map((s) => s.url), find = finder(urls);
	const one = (name: string, where: string) => { const x = find(name); if (x.length !== 1) warn(`${where}: "${name}" ${x.length ? `means ${x.length} pieces` : 'was not found'}`); return x.length === 1 ? x[0] : -1; };
	const like = likeness(sources), topics = about(sources, concepts), common = concepts.map((_, c) => Math.log((n + 1) / (1 + topics.filter((t) => t[c] > 0.15).length)));

	/* ---------- Which island ---------- */
	const home: (string | null)[] = Array(n).fill(null);
	for (const p of places) for (const name of p.pieces.split(/\s+/).filter(Boolean)) { const found = find(name); if (!found.length || (found.length > 1 && !name.endsWith('/*'))) warn(`places.ts, ${p.id}: "${name}" ${found.length ? `means ${found.length} pieces` : 'was not found'}`); for (const i of found) { if (home[i] && home[i] !== p.id) warn(`places.ts: ${urls[i]} is on two islands`); home[i] ??= p.id; } }
	const given = [...home];
	for (let i = 0; i < n; i++) if (!given[i]) { const votes = new Map<string, number>(); like[i].map((x, k) => [x, k] as const).filter(([, k]) => given[k]).sort((a, b) => b[0] - a[0]).slice(0, 7).forEach(([x, k]) => votes.set(given[k]!, (votes.get(given[k]!) ?? 0) + x + 1e-6)); home[i] = [...votes].sort((a, b) => b[1] - a[1])[0]?.[0] ?? places[0].id; warn(`${urls[i]} is new and was put on "${home[i]}"`); }

	/* ---------- What lies close, and why ---------- */
	const key = (a: number, b: number) => (a < b ? a * n + b : b * n + a), sure = new Map<number, Both>(), no = new Set<number>(), extra = new Map<number, number>();
	for (const x of joined) { const a = one(x.a, 'links.ts'), b = one(x.b, 'links.ts'); if (a >= 0 && b >= 0) sure.set(key(a, b), x.why); }
	for (const [x, y] of apart) { const a = one(x, 'links.ts, apart'), b = one(y, 'links.ts, apart'); if (a >= 0 && b >= 0) no.add(key(a, b)); }
	const rests = new Map<string, string>(); for (const d of dependencies) { const a = urls.indexOf(d.from), b = urls.indexOf(d.to); if (a >= 0 && b >= 0) { rests.set(`${a}>${b}`, d.how); extra.set(key(a, b), { '=': 0.5, '-': 0.28, '~': 0.1 }[d.how] ?? 0); } }
	sources.forEach((s, i) => { if (['paper', 'report'].includes(s.kind)) return; urls.forEach((u, k) => { if (k !== i && u.startsWith('/') && new RegExp(`${u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`).test(s.raw)) extra.set(key(i, k), Math.max(extra.get(key(i, k)) ?? 0, 0.25)); }); });

	const reason = (i: number, k: number): Both => {
		const by = sure.get(key(i, k)); if (by) return by;
		const down = rests.get(`${i}>${k}`), up = rests.get(`${k}>${i}`), shared = concepts.map((c, x) => [Math.min(topics[i][x], topics[k][x]) * common[x], c] as const).filter(([x]) => x > 0.45).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, c]) => c.name);
		if (down && down !== '~') return { en: 'This one builds on it.', sv: 'Den här bygger på den.' }; if (up && up !== '~') return { en: 'It takes this one further.', sv: 'Den för den här vidare.' };
		if (shared.length) return { en: `Both are about ${list(shared.map((c) => c.en), 'and')}.`, sv: `Båda handlar om ${list(shared.map((c) => c.sv), 'och')}.` };
		return like[i][k] > 0.12 ? { en: 'Much the same words in both.', sv: 'Mycket av samma ord i båda.' } : { en: 'From the same corner of the map.', sv: 'Från samma hörn av kartan.' };
	};
	const near: Near[][] = sources.map((_, i) => {
		const score = (k: number) => { if (sure.has(key(i, k))) return 2 + like[i][k]; const share = topics[i].reduce((sum, x, c) => sum + Math.min(x, topics[k][c]) * common[c], 0); return like[i][k] + Math.min(0.35, share * 0.07) + (extra.get(key(i, k)) ?? 0) + (home[i] === home[k] ? 0.04 : 0); };
		const all = sources.map((_, k) => k).filter((k) => k !== i && !no.has(key(i, k))).sort((a, b) => score(b) - score(a)), known = (k: number) => sure.has(key(i, k)) || like[i][k] > 0.12 || extra.has(key(i, k)) || topics[i].some((x, c) => Math.min(x, topics[k][c]) * common[c] > 0.45);
		const chosen = all.filter(known).slice(0, 5).filter((k, place) => place < 3 || score(k) > 0.3);
		if (!chosen.length) chosen.push(...all.slice(0, 2));
		// At least one crossing leaves the island, so that nobody gets stranded.
		if (chosen.every((k) => home[k] === home[i])) { const away = all.find((k) => home[k] !== home[i] && known(k)); if (away !== undefined) chosen[Math.min(4, chosen.length)] = away; }
		return chosen.map((k) => ({ to: k, why: reason(i, k) }));
	});

	/* ---------- The chart ---------- */
	const GAP = 27, members = places.map((p) => sources.map((_, i) => i).filter((i) => home[i] === p.id)), x = Array(n).fill(0), y = Array(n).fill(0);
	members.forEach((m, p) => {
		// Start in a sunflower pattern, then let pieces that belong together move closer without touching.
		const lit = find(places[p].light)[0], order = [...m].sort((a, b) => (a === lit ? -1 : b === lit ? 1 : like[lit ?? m[0]]?.[b] - like[lit ?? m[0]]?.[a]));
		order.forEach((i, k) => { const r = GAP * 0.58 * Math.sqrt(k), a = k * 2.399963; x[i] = r * Math.cos(a) * 1.25; y[i] = r * Math.sin(a); });
		for (let step = 0; step < 260; step++) for (const i of m) {
			let dx = -x[i] * 0.012, dy = -y[i] * 0.018;
			for (const { to } of near[i]) if (home[to] === home[i]) { dx += (x[to] - x[i]) * 0.02; dy += (y[to] - y[i]) * 0.02; }
			for (const k of m) if (k !== i) { const ex = x[i] - x[k], ey = y[i] - y[k], d = Math.hypot(ex, ey) || 0.01; if (d < GAP) { dx += (ex / d) * (GAP - d) * 0.42; dy += (ey / d) * (GAP - d) * 0.42; } }
			x[i] += dx; y[i] += dy;
		}
		const cx = m.reduce((s, i) => s + x[i], 0) / (m.length || 1), cy = m.reduce((s, i) => s + y[i], 0) / (m.length || 1); for (const i of m) { x[i] -= cx; y[i] -= cy; }
	});
	const wide = members.map((m) => Math.max(30, ...m.map((i) => Math.abs(x[i]))) + 34), high = members.map((m) => Math.max(26, ...m.map((i) => Math.abs(y[i]))) + 30);
	/** Moves the islands apart until there is water around each of them, and says how large the chart becomes. */
	const settle = (from: [number, number][], half: number) => {
		const at = from.map((p) => [...p] as [number, number]), w = wide.map((v) => Math.max(v, half));
		for (let step = 0; step < 400; step++) for (let a = 0; a < at.length; a++) for (let b = a + 1; b < at.length; b++) {
			const ox = w[a] + w[b] + 26 - Math.abs(at[a][0] - at[b][0]), oy = high[a] + high[b] + 62 - Math.abs(at[a][1] - at[b][1]); if (ox <= 0 || oy <= 0) continue;
			const s = ox < oy ? 0 : 1, push = Math.min(ox, oy) * 0.25, sign = at[a][s] < at[b][s] ? -1 : 1; at[a][s] += sign * push; at[b][s] -= sign * push;
		}
		const left = Math.min(...at.map((p, i) => p[0] - w[i])) - 34, top = Math.min(...at.map((p, i) => p[1] - high[i])) - 66, width = Math.max(...at.map((p, i) => p[0] + w[i])) - left + 34, height = Math.max(...at.map((p, i) => p[1] + high[i])) - top + 34;
		return { width: Math.round(width), height: Math.round(height), at: at.map((p) => [Math.round((p[0] - left) * 10) / 10, Math.round((p[1] - top) * 10) / 10] as [number, number]) };
	};
	const { at, width, height } = settle(places.map((p) => p.at), 0);
	// On a narrow screen the islands stand three abreast, in roughly the same directions from each other.
	const rows = places.map((_, q) => q).sort((a, b) => at[a][1] - at[b][1]), tall = settle(places.map((_, q) => { const k = rows.indexOf(q), mates = rows.slice(k - (k % 3), k - (k % 3) + 3).sort((a, b) => at[a][0] - at[b][0]), row = Math.floor(k / 3), col = mates.indexOf(q); return [140 + col * 265, 160 + row * 300 + (col === 1 ? 45 : 0)] as [number, number]; }), 116);

	const round = (v: number) => Math.round(v * 10) / 10;
	const drawn: Place[] = places.map((p, q) => ({ id: p.id, name: p.name, about: p.about, x: round(at[q][0]), y: round(at[q][1]), r: round(Math.max(wide[q], high[q])), shore: shore(members[q].map((i) => [x[i], y[i]]), at[q], q), label: [round(at[q][0]), round(at[q][1] - high[q] - 10)] }));
	const pieces: Piece[] = sources.map((s, i) => { const q = places.findIndex((p) => p.id === home[i]); const topicsHere = topics[i].map((v, c) => [concepts[c].once && s.text.en.match(concepts[c].find.en) ? 1 : v, c]).filter(([v]) => v > 0.3).sort((a, b) => b[0] - a[0]).slice(0, 12).map(([, c]) => c); return { topics: topicsHere, url: s.url, kind: s.kind, year: s.year, title: s.title, about: s.about, hasSwedish: s.hasSwedish, place: home[i]!, light: find(places[q].light)[0] === i, x: round(at[q][0] + x[i]), y: round(at[q][1] + y[i]), near: near[i] }; });
	places.forEach((p) => one(p.light, `places.ts, ${p.id}, light`));
	return { width, height, tall, places: drawn, pieces, topics: concepts.map((c) => c.name) };
}

/** A coastline around the points: as far out as the outermost piece in each direction, a little uneven, and smooth. */
function shore(points: number[][], [cx, cy]: [number, number], seed: number): string {
	const N = 30, reach = Array.from({ length: N }, (_, k) => { const a = (k / N) * 2 * Math.PI; return Math.max(26, ...points.map(([px, py]) => { const along = px * Math.cos(a) + py * Math.sin(a), off = Math.abs(-px * Math.sin(a) + py * Math.cos(a)); return along <= 0 ? 0 : along * Math.max(0, 1 - off / 90) + 25; })) + 4 * Math.sin(k * 2.7 + seed * 3) + 3 * Math.sin(k * 4.3 + seed); });
	const soft = reach.map((r, k) => Math.max(r, (reach[(k + N - 1) % N] + r + reach[(k + 1) % N]) / 3)), p = soft.map((r, k) => { const a = (k / N) * 2 * Math.PI; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }), f = (v: number) => v.toFixed(1);
	return p.map((b, k) => { const a = p[(k + N - 1) % N], c = p[(k + 1) % N], d = p[(k + 2) % N]; return `${k ? '' : `M${f(b[0])} ${f(b[1])}`}C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - b[0]) / 6)} ${f(c[1] - (d[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }).join('') + 'Z';
}
