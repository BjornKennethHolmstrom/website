<!-- At the end of a page that is on the map: three pieces that lie close to it, and why. -->
<script lang="ts">
	import { page } from '$app/stores';
	import { kinds, mapTranslations } from '$lib/i18n/translations/map';
	import type { Both, Kind } from '$lib/map/types';
	import { language } from '$lib/stores/languageStore';

	type Close = { url: string; kind: Kind; title: Both; why: Both };
	const SHELVES = /^\/(essays|working-papers|reports|books|blog|syntheses|explorables|creations|political-philosophy-of-the-heart|apps|systemic-optimization)\/(?!archive$)[^/]+$/;
	let close = $state<Close[]>([]);
	const path = $derived($page.url.pathname.replace(/\/$/, '')), t = $derived(mapTranslations[$language]);

	$effect(() => {
		const here = path;
		close = [];
		if (!SHELVES.test(here)) return;
		fetch(`/map/near/${here.slice(1).replaceAll('/', '--')}.json`)
			.then((r) => (r.ok ? r.json() : []))
			.then((found) => { if (here === path) close = found; })
			.catch(() => {}); // the page is whole without it
	});
</script>

{#if close.length}
	<aside class="mx-auto w-full max-w-4xl px-4 pb-20" aria-labelledby="nearby">
		<div class="border-t border-[var(--color-separator)] pt-8">
			<h2 id="nearby" class="text-2xl font-bold">{t.nearby}</h2>
			<ul class="mt-4 grid gap-4 md:grid-cols-3">
				{#each close as piece (piece.url)}
					<li>
						<a href={piece.url} class="block h-full rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] p-4 text-[var(--color-card-text)] transition-shadow hover:shadow-md">
							<span class="block font-semibold leading-snug">{piece.title[$language]}</span>
							<span class="mt-1 block text-sm leading-normal opacity-80">{piece.why[$language]}</span>
							<span class="mt-2 block text-sm opacity-70">{kinds[piece.kind][$language]}</span>
						</a>
					</li>
				{/each}
			</ul>
			<a href={`/map#${path}`} class="mt-5 inline-block font-medium underline underline-offset-4">{t.see}</a>
		</div>
	</aside>
{/if}
