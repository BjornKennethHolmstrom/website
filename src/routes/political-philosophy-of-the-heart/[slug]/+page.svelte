<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { language } from '$lib/stores/languageStore';
	import { getNote, noteHtml, notes, groups, title, root, pdfs, pdfPath } from '../content';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let lang = $derived($language);
	let note = $derived(getNote(data.slug)!);
	// Match the prerendered English HTML during hydration, then apply the saved language.
	// Svelte does not reconcile a mismatched {@html} block during hydration.
	let contentLang = $state<'en' | 'sv'>('en');
	$effect(() => { contentLang = lang; });
	let html = $derived(noteHtml(data.slug, contentLang));
	let group = $derived(groups.find((g) => g.id === note.group));
	let download = $derived(pdfs.find((p) => p.slug === note.slug));
	let navigation = $derived(lang === 'sv' ? 'Alla texter' : 'All notes');
	let intro = $derived(getNote('introduction')!);
</script>

<SEO title={`${note.title[lang]} – ${title[lang]}`} description={note.description[lang]} type="article" />

<div class="heart-container heart-reading">
	<nav class="heart-breadcrumb" aria-label={lang === 'sv' ? 'Brödsmulor' : 'Breadcrumb'}>
		<a href={root}>{title[lang]}</a>
		<span aria-hidden="true">/</span>
		<span>{group?.title[lang] ?? (lang === 'sv' ? 'Introduktion' : 'Introduction')}</span>
	</nav>
	<div class="heart-reading-grid">
		<article class="heart-article">
			<header class="heart-article-header">
				<h1>{note.title[lang]}</h1>
				{#if download}
					<a class="heart-pdf-link" href={pdfPath(note.slug, lang)} download>
						{lang === 'sv' ? 'Ladda ned PDF' : 'Download PDF'} <span aria-hidden="true">↓</span>
					</a>
				{/if}
			</header>
			<!-- Trusted, version-controlled local Markdown, rendered with GFM tables. -->
			<div class="heart-prose">{@html html}</div>
			<footer class="heart-article-footer">
				<a class="heart-text-link" href={root}>← {lang === 'sv' ? 'Till översikten' : 'Back to the overview'}</a>
			</footer>
		</article>
		<aside class="heart-sidebar">
			<details open>
				<summary>{navigation}</summary>
				<nav aria-label={navigation}>
					{#each groups as item (item.id)}
						<h2>{item.title[lang]}</h2>
						<ul>
							{#each notes.filter((n) => n.group === item.id) as n (n.slug)}
								<li><a href={`${root}/${n.slug}`} aria-current={n.slug === note.slug ? 'page' : undefined}>{n.title[lang]}</a></li>
							{/each}
						</ul>
					{/each}
					<a class="heart-sidebar-intro" href={`${root}/introduction`} aria-current={note.slug === 'introduction' ? 'page' : undefined}>{intro.title[lang]}</a>
				</nav>
			</details>
		</aside>
	</div>
</div>
