<script lang="ts">
	import './heart.css';
	import { language } from '$lib/stores/languageStore';
	let { children } = $props();
</script>

<div class="heart-shell" lang={$language}>
	{@render children()}
</div>
