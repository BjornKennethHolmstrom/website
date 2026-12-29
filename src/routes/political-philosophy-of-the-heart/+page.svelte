<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { language } from '$lib/stores/languageStore';
	import { notes, groups, title, root, pdfs, pdfPath } from './content';

	let lang = $derived($language);
	let text = $derived(lang === 'sv' ? {
		subtitle: 'En levande filosofi för individuell, gemensam och planetär förändring.',
		quote: 'Vi längtar efter en värld där existensen inte är något vi måste förtjäna.',
		intro: 'Radikala i våra ambitioner, noggranna i våra undersökningar, kreativa i det vi bygger och medkännande i våra relationer. En filosofi som förblir öppen för sin egen förändring.',
		read: 'Utforska filosofin',
		resources: 'Läs och spara',
		resourceText: 'Ladda ned texterna som PDF eller läs en kort introduktion.',
		brief: 'Läs introduktionen',
		related: 'Närliggande initiativ',
		relatedText: 'Två självständiga projekt, äldre än den här filosofin, som utforskar hur medkänsla, rättvisa och respekt för människovärdet kan ta form i våra relationer och vårt gemensamma liv.',
		peace: 'Mot en värld bortom krig.',
		faith: 'Att leva fredligt med olika tro och livsåskådning.',
		status: 'Ett pågående filosofiskt utforskande av Björn Kenneth Holmström, utvecklat i dialog med AI-språkmodeller.'
	} : {
		subtitle: 'A living philosophy for individual, collective and planetary transformation.',
		quote: 'We long for a world in which existence is not something we have to earn.',
		intro: 'Radical in our aspirations, rigorous in our investigations, creative in our construction and compassionate in our relationships. A philosophy that remains open to its own transformation.',
		read: 'Explore the philosophy',
		resources: 'Read and keep',
		resourceText: 'Download the texts as PDFs or read a short introduction.',
		brief: 'Read the introduction',
		related: 'Related initiatives',
		relatedText: 'Two independent projects, older than this philosophy, that explore how compassion, justice and respect for human dignity can find expression in our relationships and collective life.',
		peace: 'Towards a world beyond war.',
		faith: 'Living peacefully across differences in belief.',
		status: 'An evolving philosophical exploration by Björn Kenneth Holmström, developed in dialogue with AI language models.'
	});
	const related = $derived([
		{
			title: 'peace',
			description: text.peace,
			url: 'https://bjornkennethholmstrom.github.io/peace/en/'
		},
		{
			title: 'Faith for Peace',
			description: text.faith,
			url: `https://bjornkennethholmstrom.github.io/faith-for-peace/${lang === 'sv' ? 'sv' : 'en'}/`
		}
	]);
	const featured = notes.filter((note) => note.slug === 'declaration' || note.slug === 'vision');
</script>

<SEO title={title[lang]} description={text.subtitle} />

<div class="heart-container">
	<header class="heart-hero">
		<h1>{title[lang]}</h1>
		<p class="heart-subtitle">{text.subtitle}</p>
		<blockquote class="heart-hero-quote">{text.quote}</blockquote>
		<p class="heart-hero-intro">{text.intro}</p>
		<div class="heart-featured">
			{#each featured as note (note.slug)}
				<a class="heart-feature-card" href={`${root}/${note.slug}`}>
					<span class="heart-link-title">{note.title[lang]} <span aria-hidden="true">→</span></span>
					<span class="heart-description">{note.description[lang]}</span>
				</a>
			{/each}
		</div>
	</header>

	<section class="heart-section" aria-label={text.read}>
		<h2>{text.read}</h2>
		<div class="heart-groups">
			{#each groups as group (group.id)}
				<section class="heart-group">
					<h3>{group.title[lang]}</h3>
					<ul>
						{#each notes.filter((note) => note.group === group.id && !featured.includes(note)) as note (note.slug)}
							<li>
								<a href={`${root}/${note.slug}`}>
									<span class="heart-link-title">{note.title[lang]} <span aria-hidden="true">→</span></span>
									<span class="heart-description">{note.description[lang]}</span>
								</a>
							</li>
						{/each}
					</ul>
				</section>
			{/each}
		</div>
	</section>

	<section class="heart-section heart-resources">
		<h2>{text.resources}</h2>
		<p>{text.resourceText}</p>
		<a class="heart-text-link" href={`${root}/introduction`}>{text.brief} <span aria-hidden="true">→</span></a>
		<ul class="heart-downloads">
			{#each pdfs as pdf (pdf.slug)}
				<li><a href={pdfPath(pdf.slug, lang)} download>
					<span>{pdf.label[lang]}</span><span class="heart-download-format">PDF ↓</span>
				</a></li>
			{/each}
		</ul>
	</section>

	<section class="heart-section heart-resources">
		<h2>{text.related}</h2>
		<p>{text.relatedText}</p>
		<div class="heart-related">
			{#each related as project (project.url)}
				<a class="heart-feature-card" href={project.url} target="_blank" rel="noopener">
					<span class="heart-link-title">{project.title} <span aria-hidden="true">↗</span></span>
					<span class="heart-description">{project.description}</span>
				</a>
			{/each}
		</div>
	</section>
	<footer class="heart-local-footer">{text.status}</footer>
</div>
