<script lang="ts">
	import { appsTranslations as allTranslations } from '$lib/i18n/translations/apps';
	import { language } from '$lib/stores/languageStore';
	import SEO from '$lib/components/SEO.svelte';
	import PageHero from '$lib/components/PageHero.svelte';

	$: t = allTranslations[$language].apps;
 $: currentLang = $language; // 'en' or 'sv'

	const webApps = [
		{
			key: 'solvarv',
			logo: 'logo-solvarv.svg',
			url: 'https://bjornkennethholmstrom.github.io/solvarv/',
			repo: 'https://github.com/BjornKennethHolmstrom/solvarv'
		},
		{
			key: 'sammaroster',
			logo: 'logo-samma-roster.svg',
			url: 'https://bjornkennethholmstrom.github.io/samma-roster/',
			repo: 'https://github.com/BjornKennethHolmstrom/samma-roster'
		},
		{
			key: 'rpgme',
			logo: 'logo-rpgme.svg',
			url: 'https://bjornkennethholmstrom.github.io/RPGme/',
			repo: 'https://github.com/BjornKennethHolmstrom/RPGme'
		},
		{
			key: 'epic',
			logo: 'logo-epic.svg',
			url: 'https://bkhsoftware.github.io/EPiC/',
			repo: 'https://github.com/bkhsoftware/EPiC'
		},
		{
			key: 'damp',
			logo: 'logo-damp.svg',
			url: 'https://bkhsoftware.github.io/DaMP/',
			repo: 'https://github.com/bkhsoftware/DaMP'
		}
	] as const;
</script>

<SEO
	title={t.meta.title}
	description={t.meta.description}
	keywords={'apps, tools, timetracker, tito, conceptexplorer, damp, meal planner, epic, home exercise, samma röster, voting methods, rpgme, character sheet, solvarv, circular calendar, year wheel, open source'}
/>

<PageHero title={t.hero.title} subtitle={t.hero.subtitle} />

<div class="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
	<section>
		<h2 class="mb-8 text-3xl font-semibold text-[var(--color-page-accent)]">
			{t.activeTitle}
		</h2>
		<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
   <div
     class="flex flex-col rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] shadow-md"
   >
     <div class="flex-grow p-6">
       <img
         src="/apps/images/logo-the-ward.svg"
         alt="The Ward logo"
         class="mb-4 h-12 w-auto"
       />
       <h3 class="text-2xl font-semibold text-[var(--color-card-text)]">
         {t.theward.title}
       </h3>
       <p class="mt-2 text-[var(--color-card-text)] opacity-80">
         {t.theward.tagline}
       </p>
     </div>
     <div
       class="flex flex-wrap gap-4 rounded-b-lg border-t border-[var(--color-separator)] bg-[var(--color-page-bg)] p-4"
     >
       <a
         href="/play/the-ward{currentLang === 'sv' ? '-sv' : ''}.html"
         target="_blank"
         rel="noopener noreferrer"
         data-sveltekit-reload
         class="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-amber-700"
       >
         {t.play}
       </a>
     </div>
   </div>
   <div
     class="flex flex-col rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] shadow-md"
   >
     <div class="flex-grow p-6">
       <img
         src="/apps/images/logo-three-lenses.svg"
         alt="Three Lenses logo"
         class="mb-4 h-12 w-auto"
       />
       <h3 class="text-2xl font-semibold text-[var(--color-card-text)]">
         {t.threelenses.title}
       </h3>
       <p class="mt-2 text-[var(--color-card-text)] opacity-80">
         {t.threelenses.tagline}
       </p>
     </div>
     <div
       class="flex flex-wrap gap-4 rounded-b-lg border-t border-[var(--color-separator)] bg-[var(--color-page-bg)] p-4"
     >
       <a
         href="/play/three-lenses{currentLang === 'sv' ? '-sv' : ''}.html"
         target="_blank"
         rel="noopener noreferrer"
         class="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-amber-700"
       >
         {t.play}
       </a>
     </div>
   </div>
   <div
     class="flex flex-col rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] shadow-md"
   >
     <div class="flex-grow p-6">
       <img
         src="/apps/images/logo-three-tickers.svg"
         alt="Three Tickers logo"
         class="mb-4 h-12 w-auto"
       />
       <h3 class="text-2xl font-semibold text-[var(--color-card-text)]">
         {t.threetickers.title}
       </h3>
       <p class="mt-2 text-[var(--color-card-text)] opacity-80">
         {t.threetickers.tagline}
       </p>
     </div>
     <div
       class="flex flex-wrap gap-4 rounded-b-lg border-t border-[var(--color-separator)] bg-[var(--color-page-bg)] p-4"
     >
       <a
         href="/play/three-tickers{currentLang === 'sv' ? '-sv' : ''}.html"
         target="_blank"
         rel="noopener noreferrer"
         class="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-amber-700"
       >
         {t.play}
       </a>
     </div>
   </div>
			{#each webApps as app (app.key)}
				<div
					class="flex flex-col rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] shadow-md"
				>
					<div class="flex-grow p-6">
						<img
							src="/apps/images/{app.logo}"
							alt="{t[app.key].title} logo"
							class="mb-4 h-12 w-auto rounded-lg"
						/>
						<h3 class="text-2xl font-semibold text-[var(--color-card-text)]">
							{t[app.key].title}
						</h3>
						<p class="mt-2 text-[var(--color-card-text)] opacity-80">
							{t[app.key].tagline}
						</p>
					</div>
					<div
						class="flex flex-wrap gap-4 rounded-b-lg border-t border-[var(--color-separator)] bg-[var(--color-page-bg)] p-4"
					>
						<a
							href={app.url}
							target="_blank"
							rel="noopener noreferrer"
							class="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-amber-700"
						>
							{t.visitOnline}
						</a>
						<a
							href={app.repo}
							target="_blank"
							rel="noopener noreferrer"
							class="rounded-md bg-slate-500/20 px-4 py-2 text-sm font-medium text-[var(--color-page-text)] transition-colors hover:bg-slate-500/30"
						>
							{t.viewOnGithub}
						</a>
					</div>
				</div>
			{/each}

			<div
				class="flex flex-col rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] shadow-md"
			>
				<div class="flex-grow p-6">
					<img
						src="/apps/images/logo-echo.svg"
						alt="ECHO logo"
						class="mb-4 h-12 w-auto"
					/>
					<h3 class="text-2xl font-semibold text-[var(--color-card-text)]">
						{t.echo.title}
					</h3>
					<p class="mt-2 text-[var(--color-card-text)] opacity-80">
						{t.echo.tagline}
					</p>
				</div>
				<div
					class="flex flex-wrap gap-4 rounded-b-lg border-t border-[var(--color-separator)] bg-[var(--color-page-bg)] p-4"
				>
					<a
						href="https://github.com/BjornKennethHolmstrom/echo/blob/main/README.md"
						class="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-amber-700"
					>
						{t.learnMore}
					</a>
					<a
						href="https://bjornkennethholmstrom.github.io/echo/"
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-md bg-slate-500/20 px-4 py-2 text-sm font-medium text-[var(--color-page-text)] transition-colors hover:bg-slate-500/30"
					>
						{t.visitOnline}
					</a>
				</div>
			</div>

			<div
				class="flex flex-col rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] shadow-md"
			>
				<div class="flex-grow p-6">
					<img
						src="/apps/images/logo-tito.svg"
						alt="TiTo Time Tracker logo"
						class="mb-4 h-12 w-auto"
					/>
					<h3 class="text-2xl font-semibold text-[var(--color-card-text)]">
						{t.tito.title}
					</h3>
					<p class="mt-2 text-[var(--color-card-text)] opacity-80">
						{t.tito.tagline}
					</p>
				</div>
				<div
					class="flex flex-wrap gap-4 rounded-b-lg border-t border-[var(--color-separator)] bg-[var(--color-page-bg)] p-4"
				>
					<a
						href="/apps/tito"
						class="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-amber-700"
					>
						{t.learnMore}
					</a>
					<a
						href="https://bjornkennethholmstrom.github.io/TiTo/"
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-md bg-slate-500/20 px-4 py-2 text-sm font-medium text-[var(--color-page-text)] transition-colors hover:bg-slate-500/30"
					>
						{t.visitOnline}
					</a>
				</div>
			</div>

			<div
				class="flex flex-col rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] shadow-md"
			>
				<div class="flex-grow p-6">
					<img
						src="/apps/images/logo-conceptexplorer.svg"
						alt="ConceptExplorer logo"
						class="mb-4 h-12 w-auto"
					/>
					<h3 class="text-2xl font-semibold text-[var(--color-card-text)]">
						{t.conceptexplorer.title}
					</h3>
					<p class="mt-2 text-[var(--color-card-text)] opacity-80">
						{t.conceptexplorer.tagline}
					</p>
				</div>
				<div
					class="flex flex-wrap gap-4 rounded-b-lg border-t border-[var(--color-separator)] bg-[var(--color-page-bg)] p-4"
				>
					<a
						href="/apps/conceptexplorer"
						class="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-amber-700"
					>
						{t.learnMore}
					</a>
					<a
						href="https://bjornkennethholmstrom.github.io/ConceptExplorer/"
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-md bg-slate-500/20 px-4 py-2 text-sm font-medium text-[var(--color-page-text)] transition-colors hover:bg-slate-500/30"
					>
						{t.visitOnline}
					</a>
				</div>
			</div>
   <div
				class="flex flex-col rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)] shadow-md"
			>
				<div class="flex-grow p-6">
					<img
						src="/apps/images/logo-mycel.svg"
						alt="Mycel logo"
						class="mb-4 h-12 w-auto"
					/>
					<h3 class="text-2xl font-semibold text-[var(--color-card-text)]">
						{t.mycel.title}
					</h3>
					<p class="mt-2 text-[var(--color-card-text)] opacity-80">
						{t.mycel.tagline}
					</p>
				</div>
				<div
					class="flex flex-wrap gap-4 rounded-b-lg border-t border-[var(--color-separator)] bg-[var(--color-page-bg)] p-4"
				>
					<a
						href="/mycel"
						class="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-amber-700"
					>
						{t.learnMore}
					</a>
					<a
						href="https://bjornkennethholmstrom.github.io/mycel"
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-md bg-slate-500/20 px-4 py-2 text-sm font-medium text-[var(--color-page-text)] transition-colors hover:bg-slate-500/30"
					>
						{t.visitOnline}
					</a>
				</div>
			</div>
		</div>
	</section>

	<section>
		<h2 class="mb-8 text-3xl font-semibold text-[var(--color-page-accent)]">
			{t.archiveTitle}
		</h2>
		<div
			class="divide-y divide-[var(--color-separator)] rounded-lg border border-[var(--color-separator)] bg-[var(--color-card-bg)]"
		>
			<div class="p-6">
				<h3 class="text-xl font-semibold text-[var(--color-card-text)]">{t.adit.title}</h3>
				<p class="mt-2 text-sm text-[var(--color-card-text)] opacity-80">
					{t.adit.description}
				</p>
			</div>
			<div class="p-6">
				<h3 class="text-xl font-semibold text-[var(--color-card-text)]">{t.mutiny.title}</h3>
				<p class="mt-2 text-sm text-[var(--color-card-text)] opacity-80">
					{t.mutiny.description}
				</p>
			</div>
		</div>
	</section>
</div>
