<script lang="ts">
    import { t } from '$lib/stores/languageStore';
    import SEO from '$lib/components/SEO.svelte';
    import PageHero from '$lib/components/PageHero.svelte';
</script>

<SEO
    title={$t.contact.meta.title}
    description={$t.contact.meta.description}
    keywords="exchange of ideas, collaboration, systems thinking, open source, commons, Björn Kenneth Holmström"
/>

<PageHero title={$t.contact.hero.title} subtitle={$t.contact.hero.subtitle} />

<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <section class="grid items-start gap-8 py-12 md:grid-cols-[1.15fr_1fr] md:gap-14 md:py-16" aria-labelledby="invitation-heading">
        <div>
            <h2 id="invitation-heading" class="text-2xl font-semibold leading-tight sm:text-3xl">
                {$t.contact.introduction.title}
            </h2>
            <p class="mt-5 text-lg leading-relaxed text-[var(--color-page-text)] opacity-90">
                {$t.contact.introduction.body}
            </p>
            <p class="mt-4 leading-relaxed text-[var(--color-page-text)] opacity-80">
                {$t.contact.introduction.second}
            </p>
            <a href="#write" class="mt-6 inline-flex items-center gap-2 rounded-md bg-amber-400 px-5 py-3 font-semibold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500">
                {$t.contact.introduction.cta} <span aria-hidden="true">↓</span>
            </a>
        </div>

        <aside class="rounded-xl border border-[var(--color-separator)] bg-[var(--color-card-bg)] p-6 text-[var(--color-card-text)] sm:p-8" aria-labelledby="principles-heading">
            <h2 id="principles-heading" class="text-xl font-semibold">{$t.contact.principles.title}</h2>
            <dl class="mt-5 space-y-4">
                {#each $t.contact.principles.items as principle}
                    <div class="border-l-2 border-amber-500 pl-4">
                        <dt class="font-semibold">{principle.title}</dt>
                        <dd class="mt-1 text-sm leading-relaxed opacity-85">{principle.body}</dd>
                    </div>
                {/each}
            </dl>
        </aside>
    </section>

    <section class="border-t border-[var(--color-separator)] py-12 md:py-16" aria-labelledby="ways-heading">
        <h2 id="ways-heading" class="mb-7 text-2xl font-semibold sm:text-3xl">{$t.contact.ways.title}</h2>
        <ul class="grid gap-4 sm:grid-cols-2">
            {#each $t.contact.ways.items as way (way.value)}
                <li class="rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] p-6 text-[var(--color-card-text)]">
                    <h3 class="text-lg font-semibold">{way.title}</h3>
                    <p class="mt-2 leading-relaxed opacity-80">{way.body}</p>
                </li>
            {/each}
        </ul>
    </section>

    <section id="write" class="grid scroll-mt-24 items-start gap-8 border-t border-[var(--color-separator)] py-12 md:grid-cols-[1.4fr_1fr] md:gap-14 md:py-16" aria-labelledby="write-heading">
        <div>
            <h2 id="write-heading" class="text-2xl font-semibold sm:text-3xl">{$t.contact.form.title}</h2>
            <p class="mt-3 mb-6 leading-relaxed opacity-80">{$t.contact.form.intro}</p>

            <!-- Preserve the existing static-site delivery mechanism. Formspree handles submission and confirmation. -->
            <form method="POST" action="https://formspree.io/f/mrbonjzb" class="space-y-5">
                <div>
                    <label for="name" class="mb-2 block text-sm font-medium">{$t.contact.form.name}</label>
                    <input type="text" id="name" name="name" autocomplete="name"
                        placeholder={$t.contact.form.namePlaceholder}
                        class="w-full rounded-md border border-[var(--color-separator)] bg-[var(--color-card-bg)] p-3 text-[var(--color-card-text)] focus:border-[var(--color-page-accent)] focus:ring-[var(--color-page-accent)]" />
                </div>
                <div>
                    <label for="email" class="mb-2 block text-sm font-medium">{$t.contact.form.email}</label>
                    <input type="email" id="email" name="email" required autocomplete="email"
                        placeholder={$t.contact.form.emailPlaceholder}
                        class="w-full rounded-md border border-[var(--color-separator)] bg-[var(--color-card-bg)] p-3 text-[var(--color-card-text)] focus:border-[var(--color-page-accent)] focus:ring-[var(--color-page-accent)]" />
                </div>
                <div>
                    <label for="topic" class="mb-2 block text-sm font-medium">{$t.contact.form.topic}</label>
                    <select id="topic" name="topic" class="w-full rounded-md border border-[var(--color-separator)] bg-[var(--color-card-bg)] p-3 pr-9 text-[var(--color-card-text)] focus:border-[var(--color-page-accent)] focus:ring-[var(--color-page-accent)]">
                        <option value="">{$t.contact.form.topicPlaceholder}</option>
                        {#each $t.contact.ways.items as way (way.value)}
                            <option value={way.value}>{way.title}</option>
                        {/each}
                        <option value="Other">{$t.contact.form.topicOther}</option>
                    </select>
                </div>
                <div>
                    <label for="message" class="mb-2 block text-sm font-medium">{$t.contact.form.message}</label>
                    <textarea id="message" name="message" required rows="6"
                        placeholder={$t.contact.form.messagePlaceholder}
                        class="w-full rounded-md border border-[var(--color-separator)] bg-[var(--color-card-bg)] p-3 text-[var(--color-card-text)] focus:border-[var(--color-page-accent)] focus:ring-[var(--color-page-accent)]"></textarea>
                </div>
                <p id="form-privacy" class="text-sm leading-relaxed opacity-80">{$t.contact.form.privacy}</p>
                <button type="submit" aria-describedby="form-privacy" class="w-full rounded-md bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500">
                    {$t.contact.form.submit}
                </button>
            </form>
        </div>

        <aside class="rounded-xl border border-[var(--color-separator)] bg-[var(--color-card-bg)] p-6 text-[var(--color-card-text)] sm:p-8">
            <h2 class="text-xl font-semibold">{$t.contact.info.title}</h2>
            <p class="mt-3 leading-relaxed opacity-80">{$t.contact.info.description}</p>
            <ul class="mt-5 space-y-4">
                <li>
                    <a href="mailto:bjorn.kenneth.holmstrom@gmail.com" class="font-semibold underline decoration-amber-500 decoration-2 underline-offset-4 hover:text-[var(--color-page-accent)]">
                        {$t.contact.info.direct} →
                    </a>
                    <p class="mt-1 break-all text-sm opacity-80">bjorn.kenneth.holmstrom@gmail.com</p>
                </li>
                <li>
                    <a href="https://github.com/BjornKennethHolmstrom" target="_blank" rel="noopener noreferrer" class="font-semibold underline decoration-amber-500 decoration-2 underline-offset-4 hover:text-[var(--color-page-accent)]">
                        {$t.contact.info.github} ↗
                    </a>
                </li>
            </ul>
            <p class="mt-6 border-t border-[var(--color-separator)] pt-5 text-sm leading-relaxed opacity-80">
                {$t.contact.info.note}
            </p>
        </aside>
    </section>
</div>
