<script lang="ts">
	import { appsTranslations as allTranslations } from '$lib/i18n/translations/apps';
	import { language } from '$lib/stores/languageStore';
	import SEO from '$lib/components/SEO.svelte';

	const repo = 'https://github.com/BjornKennethHolmstrom/TiTo';
	const donate = 'https://www.paypal.com/donate/?hosted_button_id=S5B7Q9J6T5M8W';
	const link = (href: string, text: string) => `<a href="${href}" class="link">${text}</a>`;

  // Add a loading state
  let isLoading = true;
  
  // Subscribe to language changes
  $: if ($language) {
    isLoading = false;
  }
</script>

{#if isLoading}
  <div class="flex justify-center items-center h-64">
    <p>Loading...</p>
  </div>
{:else if $language && allTranslations[$language]?.apps?.titoDetail}
	{@const t = allTranslations[$language].apps}
	{@const tDetail = allTranslations[$language].apps.titoDetail}

	<SEO title={tDetail.meta.title} description={tDetail.meta.description} />

	<section class="bg-[var(--color-bg-dark)] py-16 text-white">
		<div class="mx-auto max-w-4xl px-4 text-center">
			<img
				src="/apps/images/logo-tito.svg"
				alt="TiTo Time Tracker logo"
				class="mx-auto mb-6 h-20 w-auto"
			/>
			<h1
				class="mb-4 bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl"
			>
				{t.tito.title}
			</h1>
			<p class="text-xl text-slate-300 sm:text-2xl">{t.tito.tagline}</p>

			<div class="mt-10 flex flex-wrap justify-center gap-4">
				<a
					href="https://bjornkennethholmstrom.github.io/TiTo/"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-block rounded-md bg-amber-600 px-6 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-amber-700"
				>
					{t.visitOnline}
				</a>
				<a
					href="/files/TiTo-2.0.0.zip"
					download
					class="inline-block rounded-md border border-amber-500 px-6 py-3 text-base font-medium text-amber-500 shadow-sm transition-colors hover:bg-amber-500/10"
				>
					{tDetail.download}
				</a>
			</div>
		</div>
	</section>

	<div class="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-4 pt-12 sm:px-6 lg:grid-cols-2 lg:px-8">
		{#each ['time', 'overview'] as shot (shot)}
			<img
				src="/apps/images/tito-2-{shot}-{$language === 'sv' ? 'sv' : 'en'}.webp"
				alt={shot === 'time' ? tDetail.screenshots.time : tDetail.screenshots.overview}
				width="2160"
				height={shot === 'time' ? 1290 : 1515}
				class="h-auto w-full rounded-lg border border-[var(--color-separator)] shadow-md"
			/>
		{/each}
	</div>

	<article class="mx-auto max-w-3xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
		<section>
			<h2 class="mb-4 text-3xl font-semibold text-[var(--color-page-accent)]">{tDetail.features.title}</h2>
			<dl class="space-y-3 text-[var(--color-page-text)] opacity-80">
				{#each tDetail.features.items as [name, text] (name)}
					<div>
						<dt class="font-semibold">{name}</dt>
						<dd>{text}</dd>
					</div>
				{/each}
			</dl>
		</section>

		<section>
			<h2 class="mb-4 text-3xl font-semibold text-[var(--color-page-accent)]">{tDetail.news.title}</h2>
			<div class="space-y-4 text-[var(--color-page-text)] opacity-80">
				<p>{tDetail.news.intro}</p>
				<ul class="list-disc space-y-2 pl-6">
					{#each tDetail.news.items as item (item)}
						<li>{item}</li>
					{/each}
				</ul>
				<p><a href="{repo}/blob/main/CHANGELOG.md" class="link">{tDetail.news.changelog}</a></p>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-3xl font-semibold text-[var(--color-page-accent)]">{tDetail.upgrade.title}</h2>
			<p class="text-[var(--color-page-text)] opacity-80">{tDetail.upgrade.text}</p>
		</section>

		<section>
			<h2 class="mb-4 text-3xl font-semibold text-[var(--color-page-accent)]">{tDetail.installation.title}</h2>
			<div class="space-y-4 text-[var(--color-page-text)] opacity-80">
				<p>{tDetail.installation.text}</p>
				<ol class="list-decimal space-y-2 pl-6">
					{#each tDetail.installation.steps as step (step)}
						<li>{step}</li>
					{/each}
				</ol>
				<p>{tDetail.installation.note}</p>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-3xl font-semibold text-[var(--color-page-accent)]">{tDetail.contributing.title}</h2>
			<p class="text-[var(--color-page-text)] opacity-80">
				{@html tDetail.contributing.text
					.replace('{contactLink}', link('/contact', tDetail.contributing.contact))
					.replace('{githubLink}', link(repo, 'GitHub'))
					.replace('{donateLink}', link(donate, tDetail.contributing.donate))}
			</p>
		</section>

		<section>
			<h2 class="mb-4 text-3xl font-semibold text-[var(--color-page-accent)]">{tDetail.license.title}</h2>
			<p class="text-[var(--color-page-text)] opacity-80">{tDetail.license.text}</p>
		</section>

		<section>
			<h2 class="mb-4 text-3xl font-semibold text-[var(--color-page-accent)]">{tDetail.acknowledgments.title}</h2>
			<p class="text-[var(--color-page-text)] opacity-80">{tDetail.acknowledgments.text}</p>
		</section>
	</article>
{/if}
<style>
	/* A simple style for inline links in the article body */
	article :global(.link) {
		color: var(--color-page-accent);
		text-decoration: underline;
	}
	article :global(.link:hover) {
		opacity: 0.8;
	}
</style>
