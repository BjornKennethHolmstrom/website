import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';
import catalog from '../catalog.json';

export const prerender = true;
export const entries: EntryGenerator = () => catalog.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	if (!catalog.some(({ slug }) => slug === params.slug)) error(404, 'Note not found');
	return { slug: params.slug };
};
