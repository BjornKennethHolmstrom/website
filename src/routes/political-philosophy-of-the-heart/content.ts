import { marked } from 'marked';
import catalog from './catalog.json';

export type Language = 'en' | 'sv';
export type Group = 'foundation' | 'living' | 'political' | 'resource';
export type Note = {
	slug: string;
	title: Record<Language, string>;
	description: Record<Language, string>;
	group: Group;
};

export const notes = catalog as Note[];
export const root = '/political-philosophy-of-the-heart';
const sources = import.meta.glob<string>('./content/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

export function getNote(slug: string): Note | undefined {
	return notes.find((note) => note.slug === slug);
}

export function noteHtml(slug: string, lang: Language): string {
	const source = sources[`./content/${slug}.${lang}.md`];
	if (source === undefined) throw new Error(`Missing philosophy note: ${slug}.${lang}.md`);
	// Both languages are version-controlled, author-supplied Markdown.
	// Do not use this renderer with untrusted visitor-provided input.
	return marked.parse(source, { gfm: true, async: false }) as string;
}

export const groups: { id: Group; title: Record<Language, string> }[] = [
	{ id: 'foundation', title: { en: 'Foundation', sv: 'Grund' } },
	{ id: 'living', title: { en: 'Living the philosophy', sv: 'Att leva filosofin' } },
	{ id: 'political', title: { en: 'Political and institutional application', sv: 'Politisk och institutionell tillämpning' } }
];

export const title = { en: 'Political Philosophy of the Heart', sv: 'Hjärtats politiska filosofi' };
export const pdfs = [
	{ slug: 'declaration', label: { en: 'Declaration', sv: 'Deklaration' } },
	{ slug: 'vision', label: { en: 'The world we are reaching for', sv: 'Världen vi strävar efter' } },
	{ slug: 'heart-test', label: { en: 'The Heart Test', sv: 'Hjärtats sju frågor' } },
	{ slug: 'introduction', label: { en: 'An introduction', sv: 'En introduktion' } },
	{ slug: 'collected-notes', label: { en: 'Collected notes', sv: 'Samlade texter' } }
];

export function pdfPath(slug: string, lang: Language) {
	return `${root}/${slug}-${lang}.pdf`;
}
