// A small file for each page: the pieces that lie closest to it. It is read by Nearby.svelte.
import { error, json } from '@sveltejs/kit';
import { chart, nearName } from '$lib/map/index.server';
export const prerender = true;
const local = () => chart().pieces.filter((p) => p.url.startsWith('/') && !p.url.includes('.'));
export const entries = () => local().map((p) => ({ piece: nearName(p.url) }));
export function GET({ params }) {
	const { pieces } = chart(), piece = local().find((p) => nearName(p.url) === params.piece);
	if (!piece) error(404, 'Not on the map');
	return json(piece.near.slice(0, 3).map(({ to, why }) => ({ url: pieces[to].url, kind: pieces[to].kind, title: pieces[to].title, why })));
}
