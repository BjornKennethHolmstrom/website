// Finds every piece on the site, with its title, summary and text in both languages. It reads the same lists that the
// other pages use, so a new essay, paper, report, book or post is found by itself the next time the site is built.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { booksData } from '../data/books';
import { papersData } from '../data/working-papers';
import { reportsData } from '../data/reports';
import { appsTranslations } from '../i18n/translations/apps';
import { booksTranslations } from '../i18n/translations/books';
import { creationsTranslations } from '../i18n/translations/creations';
import { essaysTranslations } from '../i18n/translations/essays';
import { reportsTranslations } from '../i18n/translations/reports';
import { synthesesTranslations } from '../i18n/translations/syntheses';
import { workingpapersTranslations } from '../i18n/translations/working-papers';
import catalog from '../../routes/political-philosophy-of-the-heart/catalog.json';
import { extras, hidden } from './places';
import type { Kind, Lang, Source } from './types';

const SRC = join(process.cwd(), 'src');
type Texts = Record<Lang, string>;
type Loose = Record<string, any>;

const read = (path: string) => (existsSync(path) ? readFileSync(path, 'utf8') : '');
const isSwedish = (name: string) => /[-.]sv\.md$/.test(name) || /(^|\/)sv\//.test(name);

/** The running text, without markup, pictures, addresses and code. */
export const plain = (md: string) =>
	md
		.replace(/^---\n[\s\S]*?\n---\n/, '')
		.replace(/```[\s\S]*?```|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)|\[\/?\w+[^\]]*\]|<[^>]+>|\{[^}]*\}/g, ' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/https?:\S+|\$[^$\n]+\$/g, ' ')
		.replace(/[#*_`>|\\]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();

/** All text in a folder, sorted by language. Pages without text files give the text that stands in the page itself. */
function texts(dir: string): Texts & { raw: string } {
	const out = { en: '', sv: '', raw: '' };
	if (!existsSync(dir)) return out;
	for (const name of (readdirSync(dir, { recursive: true }) as string[]).map((n) => n.replaceAll('\\', '/')).sort()) {
		if (!name.endsWith('.md') || /ARCHITECTURE|appendix/i.test(name)) continue;
		const lang = /^(es|de|fr|eu|ja|zh|hi|ar|pt|ru)\/|[-.](de|fr|fi|es|pt|pt_br|zh|ar|hi|ja|sw|eu)\.md$/.test(name) ? null : isSwedish(name) ? 'sv' : 'en';
		if (!lang) continue;
		const md = read(join(dir, name));
		out[lang] += ' ' + plain(md);
		out.raw += '\n' + md;
	}
	return out;
}

const localPath = (url: string) => (url.startsWith('/') ? url.replace(/\/$/, '') : url);
const clean = (x: unknown) => String(x ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const first = (x: Loose | undefined) => clean(x?.description ?? x?.desc ?? x?.subtitle ?? x?.tagline);
const shorten = (x: string, max = 260) => (x.length <= max ? x : x.slice(0, x.lastIndexOf(' ', max)).replace(/[\s,;:.–—-]+$/, '') + ' …');

export function collect(): Source[] {
	const pieces = new Map<string, Source>();
	const add = (kind: Kind, address: string | null | undefined, en: Loose | undefined, sv: Loose | undefined, year: string | number, tags: string[] = [], dir?: string) => {
		if (!address || !en?.title) return;
		const url = localPath(address);
		if (pieces.has(url) || hidden.has(url)) return;
		const text = texts(dir ?? (url.startsWith('/') ? join(SRC, 'routes', url) : ''));
		pieces.set(url, {
			url, kind, year: Number(String(year).match(/\d{4}/)?.[0]) || null, tags,
			title: { en: clean(en.title), sv: clean(sv?.title) || clean(en.title) },
			about: { en: shorten(first(en)), sv: shorten(first(sv)) || shorten(first(en)) },
			hasSwedish: Boolean(sv?.title), text: { en: text.en, sv: text.sv }, raw: text.raw
		});
	};

	const papers = workingpapersTranslations as Loose, paperEn = Object.values(papers.en)[0] as Loose, paperSv = Object.values(papers.sv)[0] as Loose;
	for (const p of papersData) add('paper', p.readOnlinePath ?? p.pdfPath.en, paperEn[p.key], paperSv[p.key], p.year, p.tags, /beyond-|collaborative-map/.test(p.readOnlinePath ?? '') && existsSync(join(SRC, 'lib', localPath(p.readOnlinePath!))) ? join(SRC, 'lib', localPath(p.readOnlinePath!)) : undefined);

	const reports = reportsTranslations as Loose;
	for (const p of reportsData) add('report', p.readOnlinePath, reports.en.reports[p.key], reports.sv.reports[p.key], p.year);

	const books = booksTranslations as Loose;
	for (const p of booksData) add('book', p.readOnlinePath ?? p.pdfPath.en, books.en.books[p.key], books.sv.books[p.key], p.year);

	const essays = essaysTranslations as Loose, cards = read(join(SRC, 'routes/essays/+page.svelte'));
	for (const [, key, url] of cards.matchAll(/key: '(\w+)'[\s\S]*?url: '([^']+)'/g)) {
		const en = essays.en.essays.cards[key];
		add('essay', url, en, essays.sv.essays.cards[key], en?.published ?? '', en?.tags);
	}

	for (const name of readdirSync(join(SRC, 'lib/posts'))) {
		const dir = join(SRC, 'lib/posts', name), head = (md: string): Loose | undefined => (md.startsWith('---') ? matter(md).data : undefined);
		const en = head(read(join(dir, 'index.md'))), sv = head(read(join(dir, 'sv/index.md')));
		if (!en) continue;
		const lead = (md: string, about: unknown) => clean(about) || shorten(plain(md), 200);
		add('post', `/blog/${name}`, { title: en.title, description: lead(read(join(dir, 'index.md')), en.description ?? en.excerpt) }, sv && { title: sv.title, description: lead(read(join(dir, 'sv/index.md')), sv.description ?? sv.excerpt) }, new Date(en.date ?? 0).getFullYear(), [...(en.categories ?? []), ...(en.tags ?? [])].map(String), dir);
	}

	const creations = creationsTranslations as Loose;
	for (const name of readdirSync(join(SRC, 'routes/creations'), { withFileTypes: true })) if (name.isDirectory()) add('creation', `/creations/${name.name}`, creations.en.creations[name.name], creations.sv.creations[name.name], '');
	for (const note of catalog as Loose[]) {
		const pick = (l: Lang) => ({ title: note.title[l], description: note.description[l] });
		add('philosophy', `/political-philosophy-of-the-heart/${note.slug}`, pick('en'), pick('sv'), 2026);
		const piece = pieces.get(`/political-philosophy-of-the-heart/${note.slug}`);
		if (piece) for (const l of ['en', 'sv'] as const) piece.text[l] = plain(read(join(SRC, `routes/political-philosophy-of-the-heart/content/${note.slug}.${l}.md`)));
	}

	const syntheses = readdirSync(join(SRC, 'lib/content/syntheses')), apps = appsTranslations as Loose, hub = synthesesTranslations as Loose;
	for (const x of extras) {
		const from = (l: Lang) => (x.app ? apps[l].apps[x.app] : x.title ? { title: x.title[l], description: x.about?.[l] } : hub[l]?.[x.url]);
		add(x.kind, x.url, from('en'), from('sv'), x.year ?? '', x.tags);
		const piece = pieces.get(localPath(x.url)), name = x.url.split('/').pop();
		if (piece && x.url.startsWith('/syntheses/')) for (const f of syntheses) if (f === `${name}.md`) piece.text.en = plain(read(join(SRC, 'lib/content/syntheses', f))); else if (f === `${name}-sv.md`) piece.text.sv = plain(read(join(SRC, 'lib/content/syntheses', f)));
	}
	return [...pieces.values()];
}

/** How the papers in Governance as Engineering rest on each other, from papers.yaml: "=", "-" or "~" before the paper. */
export function dependencies(numbers: Record<string, { href: string }>): { from: string; to: string; how: string }[] {
	const { papers } = matter(`---\n${read(join(SRC, 'lib/content/syntheses/papers.yaml'))}\n---`).data as { papers: Loose[] };
	const url = (id: string) => numbers[id]?.href ?? { 'Self-I': '/working-papers/self-variety-gap', 'Self-II': '/working-papers/adaptive-self-governance', 'Self-III': '/working-papers/self-operator' }[id];
	return papers.flatMap((p) => (p.depends_on ?? []).flatMap((d: string) => { const m = /^([=~-])\s*([\w-]+)/.exec(String(d)), from = url(String(p.id)), to = m && url(m[2]); return m && from && to ? [{ from, to, how: m[1] }] : []; }));
}
