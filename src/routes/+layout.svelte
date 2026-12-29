<script lang="ts">
	import { onMount } from 'svelte';
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Nearby from '$lib/components/Nearby.svelte';
	import { restoreLanguage } from '$lib/stores/languageStore.ts';
	import { theme } from '$lib/stores/themeStore.ts';

	// Importer för sidövergång
	import { page } from '$app/stores';
	import { fade } from 'svelte/transition';

	let { children } = $props();

	onMount(restoreLanguage);

	// $effect-runan finns globalt
	$effect(() => {
		if (typeof window !== 'undefined') {
			if ($theme === 'dark') {
				document.documentElement.classList.add('dark');
			} else {
				document.documentElement.classList.remove('dark');
			}
		}
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Header />

	<main class="flex-1">
		{#key $page.url.pathname}
			<div in:fade={{ duration: 200 }} out:fade={{ duration: 200 }}>
				{@render children()}
			</div>
		{/key}
		<Nearby />
	</main>

	<Footer />
</div>
