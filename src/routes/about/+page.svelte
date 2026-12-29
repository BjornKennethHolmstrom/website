<script lang="ts">
	import { t } from '$lib/stores/languageStore';
	import ShareButtons from '$lib/components/ShareButtons.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
</script>

<SEO
	title={$t.about.meta.title}
	description={$t.about.meta.description}
	keywords="systems thinking, governance, collective intelligence, systems design, Björn Kenneth Holmström, research"
/>

<PageHero title={$t.about.hero.title} subtitle={$t.about.hero.subtitle} />

<section class="py-16 md:py-24">
	<article
		class="prose prose-lg mx-auto max-w-3xl px-4"
		style="--tw-prose-body: var(--color-page-text); --tw-prose-headings: var(--color-page-text); --tw-prose-links: var(--color-page-accent); --tw-prose-bold: var(--color-page-text);"
	>
		<!-- Introduction -->
		<div class="mb-12 flex flex-col items-start gap-8 md:flex-row">
			<div class="w-full shrink-0 md:w-1/3">
				<div
					class="relative mx-auto h-48 w-48 overflow-hidden rounded-full border-4 border-[var(--color-page-accent)] shadow-lg md:mx-0 md:h-56 md:w-56"
				>
     <img src="/portrait-bw.jpg" alt="Björn Kenneth Holmström" class="absolute inset-0 m-0 block h-full w-full object-cover grayscale contrast-110" style="object-position: 50% 0%; transform: translateY(-15%);" />
				</div>
			</div>

			<div class="w-full md:w-2/3">
				<h2 class="mt-0">{$t.about.introTitle}</h2>
				<p class="lead text-xl">{@html $t.about.intro}</p>
			</div>
		</div>

		<hr class="my-12 border-[var(--color-separator)]" />

		<!-- Current exploration -->
		<h2>{$t.about.explorationTitle}</h2>
		<p>{@html $t.about.exploration}</p>

		<p
			class="rounded-lg border-l-4 border-[var(--color-page-accent)] bg-[var(--color-page-accent)]/5 px-6 py-4"
		>
			{@html $t.about.currentFocus}
		</p>

		<p>{@html $t.about.exploration_projects}</p>
		<p>{@html $t.about.exploration_peace}</p>

		<!-- Approach -->
		<h2>{$t.about.approachTitle}</h2>
		<p>{@html $t.about.approach}</p>

		<blockquote class="my-8 border-l-4 border-[var(--color-page-accent)] pl-6">
			<p>{@html $t.about.approach_question}</p>
		</blockquote>

		<!-- Background -->
		<h2>{$t.about.backgroundTitle}</h2>
		<p>{@html $t.about.background}</p>
		<p>{@html $t.about.background_closing}</p>

		<!-- Inspiration -->
		<h2>{$t.about.inspirationTitle}</h2>
		<ul>
			{#each $t.about.inspirations as item}
				<li>{item}</li>
			{/each}
		</ul>

		<hr class="my-12 border-[var(--color-separator)]" />

		<!-- Closing -->
		<div class="text-center">
			<p class="text-xl">{@html $t.about.cta}</p>

			<a
				href="/"
				class="not-prose mt-4 inline-block rounded-md bg-[var(--color-page-accent)] px-8 py-3 text-lg font-medium text-white no-underline transition-opacity hover:opacity-80"
			>
				{$t.about.cta_button}
			</a>
            <p class="mt-8">{$t.exchange.invitation}</p>
            <a href="/contact" class="not-prose inline-block font-semibold text-[var(--color-page-text)] underline decoration-amber-500 decoration-2 underline-offset-4 hover:text-[var(--color-page-accent)]">
                {$t.exchange.cta} →
            </a>
		</div>
	</article>

	<div class="mx-auto mt-8 max-w-3xl px-4">
		<ShareButtons
			title={$t.about.meta.title}
			description={$t.about.meta.description}
		/>
	</div>
</section>
