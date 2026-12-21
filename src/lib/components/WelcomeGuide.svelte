<script lang="ts">
    import { t } from '$lib/stores/languageStore';

    // Keep destinations in one place; their labels live in the bilingual translation store.
    const paths = [
        {
            key: 'reading',
            links: [
                { key: 'readerGuide', href: '/syntheses' },
                { key: 'essays', href: '/essays' },
                { key: 'workingPapers', href: '/working-papers' },
                { key: 'reports', href: '/reports' },
                { key: 'books', href: '/books' },
                { key: 'blog', href: '/blog' }
            ]
        },
        {
            key: 'systems',
            links: [
                { key: 'heart', href: '/political-philosophy-of-the-heart' },
                { key: 'systemicOptimization', href: '/systemic-optimization' },
                { key: 'varietyGap', href: '/variety-gap-framework' },
                { key: 'coordination', href: '/coordination-imperative' },
                { key: 'ggf', href: 'https://globalgovernanceframeworks.org' },
                { key: 'subsidiarity', href: 'https://svensksubsidiaritet.se' },
                { key: 'fjarilspartiet', href: 'https://fjarilspartiet.se' }
            ]
        },
        {
            key: 'consciousness',
            links: [
                { key: 'spiralize', href: 'https://spiralize.org' },
                { key: 'nondualize', href: 'https://nondualize.org' },
                { key: 'communize', href: 'https://globalgovernanceframeworks.github.io/Communize/' },
                { key: 'universalize', href: 'https://universalize.org' },
                { key: 'spiritualized', href: 'https://spiritualized.org' },
                { key: 'enlightenment', href: '/creations/enlightenment' }
            ]
        },
        {
            key: 'creating',
            links: [
                { key: 'creations', href: '/creations' },
                { key: 'apps', href: '/apps' },
                { key: 'concepts', href: '/concepts' },
                { key: 'simulator', href: '/governance-simulator' },
                { key: 'mycel', href: '/mycel' }
            ]
        }
    ] as const;

    let dialog = $state<HTMLDialogElement>();

    function openGuide() {
        if (dialog && !dialog.open) dialog.showModal();
    }

    function closeGuide() {
        if (dialog?.open) dialog.close();
    }

    function handleBackdropClick(event: MouseEvent) {
        if (event.target === dialog) closeGuide();
    }
</script>

<button
    type="button"
    onclick={openGuide}
    aria-label={$t.help}
    aria-haspopup="dialog"
    aria-controls="welcome-guide"
    class="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
>
    <span aria-hidden="true" class="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current text-sm">?</span>
    {$t.welcomeModal.trigger}
</button>

<dialog
    bind:this={dialog}
    id="welcome-guide"
    aria-labelledby="welcome-guide-title"
    aria-describedby="welcome-guide-description"
    onclick={handleBackdropClick}
    class="fixed inset-0 m-auto max-h-[88dvh] w-[92vw] max-w-4xl overflow-hidden rounded-xl border border-[var(--color-separator)] bg-[var(--color-card-bg)] p-0 text-[var(--color-card-text)] shadow-2xl"
>
    <div class="flex max-h-[88dvh] flex-col">
        <header class="shrink-0 border-b border-[var(--color-separator)] px-5 py-5 sm:px-7">
            <div class="flex items-start justify-between gap-4">
                <h2 id="welcome-guide-title" class="text-xl font-semibold leading-tight sm:text-2xl">
                    {$t.welcomeModal.title}
                </h2>
                <button type="button" onclick={closeGuide} aria-label={$t.welcomeModal.close}
                    class="-my-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-2xl leading-none transition-colors hover:bg-[var(--color-separator)] hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500">
                    <span aria-hidden="true">×</span>
                </button>
            </div>
            <p id="welcome-guide-description" class="mt-2 text-sm leading-relaxed opacity-80">
                {$t.welcomeModal.subtitle}
            </p>
        </header>

        <div class="min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6">
            <section aria-labelledby="welcome-exchange" class="mb-5 flex flex-col gap-4 rounded-lg border-l-4 border-amber-500 bg-[var(--color-page-bg)] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div>
                    <h3 id="welcome-exchange" class="font-semibold">{$t.welcomeModal.exchangeTitle}</h3>
                    <p class="mt-1 text-sm leading-relaxed opacity-85">{$t.welcomeModal.exchangeDescription}</p>
                </div>
                <a href="/contact" onclick={closeGuide}
                    class="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-md bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:self-center">
                    {$t.welcomeModal.exchangeCta} <span aria-hidden="true">→</span>
                </a>
            </section>

            <div class="grid gap-4 md:grid-cols-2">
                {#each paths as path (path.key)}
                    <section class="rounded-lg border border-[var(--color-separator)] p-4 sm:p-5">
                        <h3 class="font-semibold">{$t.welcomeModal.categories[path.key].title}</h3>
                        <p class="mt-1 text-sm leading-relaxed opacity-80">
                            {$t.welcomeModal.categories[path.key].description}
                        </p>
                        <ul class="mt-4 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
                            {#each path.links as link (link.key)}
                                <li class="min-w-0">
                                    <a href={link.href}
                                        target={link.href.startsWith('http') ? '_blank' : undefined}
                                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        onclick={() => { if (!link.href.startsWith('http')) closeGuide(); }}
                                        class="font-medium underline decoration-amber-500 underline-offset-3 transition-colors hover:text-[var(--color-page-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500">
                                        {$t.welcomeModal.links[link.key]}{#if link.href.startsWith('http')} <span aria-hidden="true">↗</span>{/if}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </section>
                {/each}
            </div>
        </div>
    </div>
</dialog>

<style>
    dialog::backdrop {
        background: rgba(15, 23, 42, 0.65);
        backdrop-filter: blur(3px);
    }
</style>
