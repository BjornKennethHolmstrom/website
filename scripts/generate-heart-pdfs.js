#!/usr/bin/env node
// Run from the website project: node scripts/generate-heart-pdfs.js [all|en|sv]
// Uses the website's existing marked and puppeteer dependencies.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import puppeteer from 'puppeteer';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const section = path.join(root, 'src/routes/political-philosophy-of-the-heart');
const output = path.join(root, 'static/political-philosophy-of-the-heart');
const catalog = JSON.parse(await fs.readFile(path.join(section, 'catalog.json'), 'utf8'));
const selection = process.argv[2] ?? 'all';
if (!['all', 'en', 'sv'].includes(selection)) throw new Error('Usage: node scripts/generate-heart-pdfs.js [all|en|sv]');
const languages = selection === 'all' ? ['en', 'sv'] : [selection];
const origin = 'https://bjornkennethholmstrom.org';
const web = origin + '/political-philosophy-of-the-heart';
const single = ['declaration', 'vision', 'heart-test', 'introduction'];
const texts = {
	en: {
		heading: 'Political Philosophy of the Heart', collected: 'Collected notes',
		contents: 'Contents', author: 'Björn Kenneth Holmström · evolving philosophical exploration',
		provenance: 'Developed in dialogue with AI language models. Content shared under CC BY-SA 4.0 to the extent it is protected.',
		live: 'Living collection'
	},
	sv: {
		heading: 'Hjärtats politiska filosofi', collected: 'Samlade texter',
		contents: 'Innehåll', author: 'Björn Kenneth Holmström · en levande filosofisk undersökning',
		provenance: 'Utvecklad i dialog med AI-språkmodeller. Innehåll delas under CC BY-SA 4.0 i den mån det är skyddat.',
		live: 'Levande samling'
	}
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const style = `
@page { size: A4; margin: 18mm 18mm 19mm; }
* { box-sizing: border-box; }
body { margin: 0; color: #24242c; font-family: Georgia, "Liberation Serif", serif; font-size: 11pt; line-height: 1.52; }
.kicker { font: 10pt/1.35 Arial, "Liberation Sans", sans-serif; color: #88536e; margin: 0 0 9pt; }
h1,h2,h3 { font-family: Arial, "Liberation Sans", sans-serif; color: #402d3a; line-height: 1.22; break-after: avoid; }
h1 { font-size: 25pt; font-weight: 600; margin: 0 0 14pt; letter-spacing: -.5pt; }
h2 { font-size: 16pt; margin: 18pt 0 7pt; }
h3 { font-size: 12.5pt; margin: 13pt 0 5pt; }
p { margin: 0 0 9pt; widows: 3; orphans: 3; }
a { color: #844a69; overflow-wrap: anywhere; }
blockquote { border-left: 2pt solid #995f7e; margin: 14pt 0; padding: 3pt 0 3pt 13pt; font-style: italic; }
blockquote p:last-child { margin-bottom: 0; }
ul,ol { margin: 0 0 10pt; padding-left: 19pt; }
li { margin-bottom: 4pt; }
table { width: 100%; border-collapse: collapse; table-layout: auto; margin: 12pt 0; font: 8.7pt/1.35 Arial, "Liberation Sans", sans-serif; }
td,th { text-align: left; vertical-align: top; border: .5pt solid #cfc6cd; padding: 5.5pt; overflow-wrap: break-word; }
th { background: #f3e8ee; color: #56374a; font-weight: 600; }
thead { display: table-header-group; } tr { break-inside: avoid; }
.meta { border-top: 1px solid #d5c7cf; padding-top: 8pt; color: #655764; font: 9pt/1.4 Arial, "Liberation Sans", sans-serif; margin-top: 18pt; break-inside: avoid; }
.cover { min-height: 110mm; padding-top: 9mm; break-after: page; }
.cover h1 { font-size: 31pt; max-width: 13em; }
.chapter { border-top: 1px solid #d5c7cf; padding-top: 13pt; margin-top: 22pt; }
.chapter h1 { font-size: 23pt; }
.contents { padding-left: 18pt; }
.contents li { margin-bottom: 5pt; }
`;
function htmlDoc(lang, documentTitle, main) {
	return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(documentTitle)}</title><style>${style}</style></head><body>${main}</body></html>`;
}
async function body(slug, lang) {
	let md = await fs.readFile(path.join(section, 'content', `${slug}.${lang}.md`), 'utf8');
	// Internal web links must remain usable in downloaded copies.
	md = md.replace(/\]\(\/political-philosophy-of-the-heart(?=[/)])/g, '](' + web);
	return marked.parse(md, { gfm: true, async: false });
}
function meta(t) {
	return `<div class="meta">${esc(t.author)}<br>${esc(t.provenance)}<br><a href="${web}">${esc(t.live)}: ${web}</a></div>`;
}
const browser = await puppeteer.launch({
	headless: true,
	...(process.env.PUPPETEER_EXECUTABLE_PATH ? { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH } : {}),
	// Only locally authored Markdown is printed; the flags are useful in CI.
	args: ['--disable-dev-shm-usage', ...(process.env.HEART_PDF_NO_SANDBOX === '1' ? ['--no-sandbox', '--disable-setuid-sandbox'] : [])]
});
try {
	await fs.mkdir(output, { recursive: true });
	const page = await browser.newPage();
	for (const lang of languages) {
		const t = texts[lang];
		for (const slug of single) {
			const n = catalog.find((entry) => entry.slug === slug);
			const heading = n.title[lang];
			const doc = htmlDoc(lang, heading, `<p class="kicker">${esc(t.heading)}</p><h1>${esc(heading)}</h1>${await body(slug, lang)}${meta(t)}`);
			await page.setContent(doc, { waitUntil: 'domcontentloaded' });
			const filename = path.join(output, `${slug}-${lang}.pdf`);
			await page.pdf({ path: filename, format: 'A4', preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true,
				headerTemplate: '<span></span>', footerTemplate: '<div style="width:100%;text-align:center;font:9px Arial;color:#71616c"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
			console.log(filename);
		}
		const full = catalog.filter((entry) => entry.group !== 'resource');
		const contents = full.map((n) => `<li><a href="#${n.slug}">${esc(n.title[lang])}</a></li>`).join('');
		const chapters = [];
		for (const n of full) chapters.push(`<section class="chapter" id="${n.slug}"><h1>${esc(n.title[lang])}</h1>${await body(n.slug, lang)}</section>`);
		const main = `<section class="cover"><p class="kicker">${esc(t.collected)}</p><h1>${esc(t.heading)}</h1>${meta(t)}<h2>${esc(t.contents)}</h2><ol class="contents">${contents}</ol></section>${chapters.join('')}`;
		await page.setContent(htmlDoc(lang, t.heading + ' – ' + t.collected, main), { waitUntil: 'domcontentloaded' });
		const filename = path.join(output, `collected-notes-${lang}.pdf`);
		await page.pdf({ path: filename, format: 'A4', preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true,
			headerTemplate: '<span></span>', footerTemplate: '<div style="width:100%;text-align:center;font:9px Arial;color:#71616c"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
		console.log(filename);
	}
	await page.close();
} finally { await browser.close(); }
