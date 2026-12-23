<!-- src/routes/systemic-optimization/when-the-brief-is-wrong/+page.svelte -->
<script lang="ts">
  // Pilot note: a lighter format than the working papers (no number, cover or PDF).
  import { onMount } from 'svelte';
  import Provenance from '$lib/components/Provenance.svelte';
  import SEO from '$lib/components/SEO.svelte';
  import ShareButtons from '$lib/components/ShareButtons.svelte';
  import { language } from '$lib/stores/languageStore';
  import { marked } from 'marked';
  import PassedByVersion from './PassedByVersion.svelte';
  import ContentEn from './when-the-brief-is-wrong.md?raw';
  import ContentSv from './when-the-brief-is-wrong-sv.md?raw';

  type Lang = 'en' | 'sv';

  // Set this to the public folder once the pilot is on GitHub, and the link appears by itself.
  const MATERIALS_URL = '';

  const meta = {
    en: {
      title: 'When the Brief Is Wrong',
      subtitle: 'A pilot with AI flood advisers',
      description:
        'A small pilot of whether AI advisers question an incomplete flood brief. Four diagnostic questions made one of two models more open about what could overturn its advice, but its plans no better.',
      tag: 'Systemic Optimization · Pilot note',
      note: 'Draft v0.1 · 23 December 2026 · 10 min read · Not peer-reviewed',
      back: '← Systemic Optimization',
      materials: 'Program, frozen files and all answers on GitHub ↗'
    },
    sv: {
      title: 'När uppdraget är fel',
      subtitle: 'En pilot med AI-rådgivare om översvämningar',
      description:
        'En liten pilot om huruvida AI-rådgivare ifrågasätter ett ofullständigt översvämningsuppdrag. Fyra diagnostiska frågor gjorde en av två modeller öppnare med vad som kunde kullkasta dess råd, men planerna blev inte bättre.',
      tag: 'Systemisk optimering · Pilotnot',
      note: 'Utkast v0.1 · 23 december 2026 · 10 min läsning · Ej sakkunniggranskad',
      back: '← Systemisk optimering',
      materials: 'Program, låsta filer och alla svar på GitHub ↗'
    }
  } as const;

  // Pages are prerendered in English, and {@html} keeps the prerendered text if the language
  // already differs when the page loads. So switch to Swedish only once the page is mounted.
  let mounted = $state(false);
  onMount(() => {
    mounted = true;
  });

  let currentLang = $derived((mounted && $language === 'sv' ? 'sv' : 'en') as Lang);
  let m = $derived(meta[currentLang]);
  // The chart is a component, so the text is rendered in two parts around its marker.
  let parts = $derived(
    (currentLang === 'sv' ? ContentSv : ContentEn)
      .split('<!-- chart -->')
      .map((part) => marked.parse(part, { gfm: true, breaks: false }) as string)
  );
</script>

<SEO title={`${m.title} | Systemic Optimization`} description={m.description} type="article" publishedTime="2026-12-23" />

<article class="mx-auto max-w-4xl px-4 pb-24 pt-12 lg:pt-16" style="color: var(--color-page-text)">
  <a href="/systemic-optimization#pilot-notes" class="text-sm opacity-70 hover:opacity-100">{m.back}</a>

  <header class="mb-12 mt-8 border-b border-[var(--color-separator)] pb-8">
    <span
      class="mb-4 inline-block rounded-full bg-[var(--color-card-bg)] px-3 py-1 text-xs font-medium uppercase tracking-wide"
      style="color: var(--color-page-accent)">{m.tag}</span
    >
    <h1 class="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">{m.title}</h1>
    <p class="text-xl font-light leading-relaxed opacity-80 md:text-2xl">{m.subtitle}</p>
    <p class="mt-4 text-sm opacity-70">{m.note}</p>
    <div class="mt-6"><Provenance align="start" models="Claude" /></div>
    {#if MATERIALS_URL}
      <a
        href={MATERIALS_URL}
        target="_blank"
        rel="noopener noreferrer"
        class="mt-6 inline-block text-sm font-medium text-[var(--color-page-accent)] hover:underline">{m.materials}</a
      >
    {/if}
  </header>

  {#each parts as html, i (i)}
    {#if i > 0}<PassedByVersion lang={currentLang} />{/if}
    <div
      class="note prose prose-lg max-w-none"
      style="--tw-prose-headings: var(--color-page-text); --tw-prose-body: var(--color-page-text); --tw-prose-bold: var(--color-page-text); --tw-prose-links: var(--color-page-accent); --tw-prose-bullets: var(--color-page-text); --tw-prose-counters: var(--color-page-text); --tw-prose-th-borders: var(--color-separator); --tw-prose-td-borders: var(--color-separator);"
    >
      {@html html}
    </div>
  {/each}

  <div class="mt-16 flex flex-col gap-8 border-t border-[var(--color-separator)] pt-8">
    <a href="/systemic-optimization#pilot-notes" class="text-sm font-medium text-[var(--color-page-accent)] hover:underline">{m.back}</a>
    <ShareButtons title={m.title} />
  </div>
</article>

<style>
  /* Wide tables scroll inside the page on small screens. */
  .note :global(table) {
    display: block;
    width: max-content;
    max-width: 100%;
    overflow-x: auto;
  }
  .note :global(th:not(:first-child)),
  .note :global(td:not(:first-child)) {
    padding-left: 1.25rem;
  }
</style>
