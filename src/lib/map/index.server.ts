import { papersEn } from '../data/syntheses';
import { build, finder } from './build';
import { collect, dependencies } from './collect.server';
import { concepts } from './concepts';
import { apart, joined } from './links';
import { places, starts } from './places';
import type { Both, Chart, Sent } from './types';

let made: Chart | undefined;
/** The whole map, made once each time the site is built. */
export const chart = (): Chart => (made ??= build({ sources: collect(), places, joined, apart, concepts, dependencies: dependencies(papersEn), warn: (text) => console.warn(`[map] ${text}`) }));

/** What the page needs, with each reason kept once. */
export function sent(): Sent {
	const { pieces, ...rest } = chart(), reasons: Both[] = [], seen = new Map<string, number>(), find = finder(pieces.map((p) => p.url));
	const reason = (why: Both) => { const key = why.en; if (!seen.has(key)) seen.set(key, reasons.push(why) - 1); return seen.get(key)!; };
	return { ...rest, pieces: pieces.map((p) => ({ ...p, near: p.near.map((n) => [n.to, reason(n.why)] as [number, number]) })), reasons, starts: starts.flatMap((s) => { const [piece] = find(s.piece); return piece === undefined ? [] : [{ piece, ask: s.ask }]; }), byHand: joined.length };
}
/** The file name for the few pieces that lie close to one page. */
export const nearName = (url: string) => url.slice(1).replaceAll('/', '--');
