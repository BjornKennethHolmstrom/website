<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { cubicInOut } from 'svelte/easing';
	import { Tween } from 'svelte/motion';
	import { replaceState } from '$app/navigation';
	import SEO from '$lib/components/SEO.svelte';
	import { kinds, mapTranslations } from '$lib/i18n/translations/map';
	import { language } from '$lib/stores/languageStore';

	let { data } = $props();
	const { reasons, starts, byHand, tall } = data.chart, pieceData = data.chart.pieces, placeData = data.chart.places;
	let narrow = $state(false);
	/** The same islands, laid out for a wide or a narrow screen. */
	const shift = $derived(placeData.map((p, q) => (narrow ? [tall.at[q][0] - p.x, tall.at[q][1] - p.y] : [0, 0]))), width = $derived(narrow ? tall.width : data.chart.width), height = $derived(narrow ? tall.height : data.chart.height);
	const order = new Map(placeData.map((p, q) => [p.id, q]));
	const places = $derived(placeData.map((p, q) => ({ ...p, x: p.x + shift[q][0], y: p.y + shift[q][1], move: `translate(${shift[q].join(' ')})` })));
	const pieces = $derived(pieceData.map((p) => { const [x, y] = shift[order.get(p.place)!]; return { ...p, x: p.x + x, y: p.y + y }; }));
	const on = Object.fromEntries(placeData.map((p) => [p.id, pieceData.flatMap((x, i) => (x.place === p.id ? [i] : [])).sort((a, b) => Number(pieceData[b].light) - Number(pieceData[a].light) || (pieceData[b].year ?? 0) - (pieceData[a].year ?? 0))]));

	let island = $state<string | null>(null), chosen = $state<number | null>(null), pointed = $state<number | null>(null), query = $state('');
	let panel: HTMLElement, svg: SVGSVGElement;
	const lang = $derived($language), t = $derived(mapTranslations[lang]);
	const place = $derived(places.find((p) => p.id === (chosen === null ? island : pieces[chosen].place)));
	const near = $derived(chosen === null ? [] : pieces[chosen].near);
	const simple = (x: string) => x.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
	const index = pieceData.map((p) => simple([p.title.en, p.title.sv, p.about.en, p.about.sv, kinds[p.kind].en, kinds[p.kind].sv, p.year ?? '', ...p.topics.flatMap((c) => [data.chart.topics[c].en, data.chart.topics[c].sv])].join(' ')));
	const asked = $derived(simple(query).split(/\s+/).filter(Boolean));
	const hits = $derived(asked.length && query.trim().length > 1 ? index.flatMap((x, i) => (asked.every((w) => x.includes(w)) ? [i] : [])).sort((a, b) => Number(simple(pieces[b].title[lang]).includes(asked[0])) - Number(simple(pieces[a].title[lang]).includes(asked[0]))) : null);
	const marked = $derived(new Set(hits ?? near.map(([to]) => to)));

	/* ---------- The view ---------- */
	const whole = $derived([0, 0, width, height]), view = new Tween([0, 0, data.chart.width, data.chart.height], { duration: 650, easing: cubicInOut });
	/** Shows an island, or a piece together with what lies near it if that fits. */
	function look(now = false) {
		let box = whole;
		if (chosen !== null || island) {
			const p = place!, r = p.r + 34; let [a, b, c, d] = [p.x - r, p.y - r * 0.9, p.x + r, p.y + r * 0.9];
			if (chosen !== null && !narrow) for (const [to] of near) { const q = pieces[to]; a = Math.min(a, q.x - 40); b = Math.min(b, q.y - 60); c = Math.max(c, q.x + 40); d = Math.max(d, q.y + 40); }
			const w = Math.max(c - a, ((d - b) * width) / height), h = (w * height) / width; box = w > width * 0.86 ? whole : [(a + c - w) / 2, (b + d - h) / 2, w, h];
		}
		view.set(box, { duration: now || matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650 });
	}
	const scale = $derived(view.current[2] / width); // how much closer than the whole chart
	async function show(next: { piece?: number | null; island?: string | null }, move = true) {
		chosen = next.piece ?? null; island = chosen === null ? (next.island ?? null) : pieces[chosen].place; pointed = null; query = '';
		await tick(); look(); panel?.scrollTo({ top: 0 });
		replaceState(chosen !== null ? `#${pieces[chosen].url}` : island ? `#${island}` : location.pathname, {});
		if (narrow && move) svg.parentElement!.scrollIntoView({ block: 'start', behavior: 'instant' });
		if (move) panel?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
	}
	const drift = () => show({ piece: Math.floor(Math.random() * pieces.length) });
	onMount(() => {
		const small = matchMedia('(max-width: 639px)'), fit = async () => { narrow = small.matches; await tick(); look(true); };
		if (small.matches) fit(); small.addEventListener('change', fit);
		const h = decodeURIComponent(location.hash.slice(1)); const i = pieces.findIndex((p) => p.url === h); if (i >= 0 || places.some((p) => p.id === h)) setTimeout(() => show(i >= 0 ? { piece: i } : { island: h }, false));
		return () => small.removeEventListener('change', fit);
	});

	/** A gentle curve between two pieces, like a route on a chart. */
	function route(a: { x: number; y: number }, b: { x: number; y: number }) { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, k = 0.16; return `M${a.x} ${a.y}Q${mx - (b.y - a.y) * k} ${my + (b.x - a.x) * k} ${b.x} ${b.y}`; }
	const outside = (url: string) => /^https?:/.test(url) || url.includes('.html');
	const kind = (i: number) => [kinds[pieces[i].kind][lang], pieces[i].year].filter(Boolean).join(', ') + (lang === 'sv' && !pieces[i].hasSwedish ? `, ${t.onlyEnglish}` : '');
	const address = (url: string) => (lang === 'sv' && /^\/play\/[\w-]+\.html$/.test(url) ? url.replace('.html', '-sv.html') : url);
	/** Names of islands on two lines when they are long. */
	const lines = (name: string) => { const w = name.split(' '); if (name.length < 17) return [name]; let k = 1; for (let i = 1; i < w.length; i++) if (Math.abs(w.slice(0, i).join(' ').length - name.length / 2) < Math.abs(w.slice(0, k).join(' ').length - name.length / 2)) k = i; return [w.slice(0, k).join(' '), w.slice(k).join(' ')]; };
	const press = (e: KeyboardEvent, act: () => void) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } };
</script>

<svelte:window onkeydown={(e) => { if (e.key === 'Escape' && (chosen !== null || island || query)) show(chosen !== null ? { island } : {}); }} />
<SEO title={`${t.title} | Björn Kenneth Holmström`} description={t.description} keywords="map, overview, essays, papers, reports, poems, photographs, apps" />

{#snippet item(i: number, why: string | null, number: number | null)}
	<li>
		<button class="item" onclick={() => show({ piece: i })} onpointerenter={() => (pointed = i)} onpointerleave={() => (pointed = null)} onfocus={() => (pointed = i)} onblur={() => (pointed = null)}>
			{#if number}<span class="num">{number}</span>{/if}
			<span><b>{pieces[i].title[lang]}</b>{#if why}<span class="why">{why}</span>{:else}<span class="kind">{kind(i)}</span>{/if}</span>
		</button>
	</li>
{/snippet}

<div class="map">
	<header>
		<h1>{t.heading}</h1>
		<p>{t.lead(pieces.length, places.length)}</p>
	</header>

	<div class="table">
		<div class="chart">
			<svg bind:this={svg} viewBox={view.current.join(' ')} role="group" aria-label={t.chart} style:--k={scale}>
				<rect x={-width} y={-height} width={width * 3} height={height * 3} class="water" role="presentation" onclick={() => (chosen !== null || island) && show({}, false)} />
				<g class="grid" aria-hidden="true">{#each Array(9) as _, i}<path d={`M${(i + 0.5) * (width / 9)} ${-height}V${height * 2}M${-width} ${(i + 0.5) * (height / 6)}H${width * 2}`} />{/each}</g>
				<g class="shallows" aria-hidden="true">{#each places as p}<path d={p.shore} transform={p.move} />{/each}</g>
				{#each places as p (p.id)}
					<g class="island" class:quiet={place && place.id !== p.id} role="button" tabindex="0" aria-label={`${p.name[lang]}. ${t.island(on[p.id].length)}`} aria-pressed={place?.id === p.id} onclick={() => show({ island: p.id }, false)} onkeydown={(e) => press(e, () => show({ island: p.id }))}>
						<path class="land" d={p.shore} transform={p.move} />
						<text transform={p.move} x={p.label[0]} y={p.label[1]}>{#each lines(p.name[lang]) as line, k}<tspan x={p.label[0]} dy={k ? '1.12em' : `${-(lines(p.name[lang]).length - 1) * 1.12}em`}>{line}</tspan>{/each}</text>
					</g>
				{/each}
				{#if chosen !== null}<g class="routes" aria-hidden="true">{#each near as [to]}<path d={route(pieces[chosen], pieces[to])} />{/each}</g>{/if}
				<g aria-hidden="true">
					{#each pieces as p, i (p.url)}
						<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
						<g class="dot" class:chosen={i === chosen} class:marked={marked.has(i)} class:faint={marked.size > 0 && !marked.has(i) && i !== chosen} class:pointed={i === pointed} transform={`translate(${p.x} ${p.y})`} onclick={() => show({ piece: i }, false)} onpointerenter={() => (pointed = i)} onpointerleave={() => (pointed = null)}>
							<circle class="reach" r="13" />
							{#if p.light}<path class="flare" d="M0 0C5-7 12-17 19-21 21-14 12-4 0 0z" /><path class="tower" d="M-4 6l2-13h4l2 13zM-3-7h6l-3-4z" />{:else}<circle class="mark" r="5" />{/if}
						</g>
					{/each}
				</g>
				{#each near as [to], k}<g class="number" transform={`translate(${pieces[to].x} ${pieces[to].y}) scale(${Math.max(0.5, scale)})`} aria-hidden="true"><circle r="13" /><text y="5">{k + 1}</text></g>{/each}
			</svg>
			{#if pointed !== null}
				{@const p = pieces[pointed]}
				<p class="tip" style:left={`${Math.min(82, Math.max(18, ((p.x - view.current[0]) / view.current[2]) * 100))}%`} style:top={`${((p.y - view.current[1]) / view.current[3]) * 100}%`} aria-hidden="true">{p.title[lang]}</p>
			{/if}
			{#if island || chosen !== null}<button class="whole" onclick={() => show({}, false)}>{t.whole}</button>{/if}
		</div>

		<section class="panel" bind:this={panel} aria-label={t.title}>
			<label class="search"><span class="hide">{t.search}</span><input type="search" bind:value={query} placeholder={t.search} autocomplete="off" /></label>
			{#if hits}
				<p class="kind" role="status">{hits.length ? t.found(hits.length) : t.nothing}</p>
				<ul>{#each hits.slice(0, 40) as i (i)}{@render item(i, null, null)}{/each}</ul>
			{:else if chosen !== null}
				{@const p = pieces[chosen]}
				<button class="back" onclick={() => show({ island: p.place })}>{place?.name[lang]}</button>
				<h2 tabindex="-1">{p.title[lang]}</h2>
				<p class="kind">{kind(chosen)}</p>
				{#if p.about[lang]}<p>{p.about[lang]}</p>{/if}
				<a class="open" href={address(p.url)} target={outside(p.url) ? '_blank' : undefined} rel={outside(p.url) ? 'noopener noreferrer' : undefined}>{t.read}{#if /^https?:/.test(p.url)}<span class="hide"> ({t.elsewhere})</span>{/if}</a>
				<h3>{t.near}</h3>
				<ul>{#each near as [to, why], k (to)}{@render item(to, reasons[why][lang], k + 1)}{/each}</ul>
			{:else if place}
				<button class="back" onclick={() => show({})}>{t.whole}</button>
				<h2 tabindex="-1">{place.name[lang]}</h2>
				<p>{place.about[lang]}</p>
				<ul>{#each on[place.id] as i, k (i)}{#if k === 0}<li class="begin">{t.light}</li>{/if}{@render item(i, null, null)}{/each}</ul>
			{:else}
				<h2 tabindex="-1">{t.start}</h2>
				<ul class="starts">{#each starts as s}<li><button onclick={() => show({ piece: s.piece })}><span>{s.ask[lang]}</span><b>{pieces[s.piece].title[lang]}</b></button></li>{/each}</ul>
				<button class="drift" onclick={drift}>{t.drift}</button>
				<ul class="key"><li><svg viewBox="-8 -24 30 32"><path class="flare" d="M0 0C5-7 12-17 19-21 21-14 12-4 0 0z" /><path class="tower" d="M-4 6l2-13h4l2 13zM-3-7h6l-3-4z" /></svg>{t.lights}</li><li><svg viewBox="-15 -15 30 30"><circle class="mark" r="6" /></svg>{t.dot}</li></ul>
			{/if}
		</section>
	</div>

	<section class="all">
		<h2>{t.all}</h2>
		<div>
			{#each places as p (p.id)}
				<details><summary>{p.name[lang]} <span>{on[p.id].length}</span></summary>
					<ul>{#each on[p.id] as i (i)}<li><a href={address(pieces[i].url)} target={outside(pieces[i].url) ? '_blank' : undefined} rel={outside(pieces[i].url) ? 'noopener noreferrer' : undefined}>{pieces[i].title[lang]}</a></li>{/each}</ul>
				</details>
			{/each}
		</div>
		<p class="made">{t.made(byHand)} <a href="/contact">{t.tell}</a>.</p>
	</section>
</div>

<style>
	/* Colours from a sea chart: land in buff, shallow water in blue, lights with a magenta flare. */
	.map { --water: #e4edf4; --shallow: #bfd9e8; --land: #f7dd9d; --shore: #a86a10; --ink: #0f172a; --mark: #0f172a; --flare: #b5177d; --line: #cbd8e3; --route: #b5177d; --quiet: #64748b; max-width: 1640px; margin: 0 auto; padding: 40px 16px 80px; }
	:global(.dark) .map { --water: #14233c; --shallow: #22466a; --land: #80622a; --shore: #e9b659; --ink: #f1f5f9; --mark: #fff7e0; --flare: #ff7ac6; --line: #20324f; --route: #ff9ad4; --quiet: #a3b3c9; }
	header { margin-bottom: 24px; }
	h1 { font-size: clamp(34px, 4vw, 52px); font-weight: 700; line-height: 1.05; letter-spacing: -0.025em; }
	header p { margin-top: 10px; max-width: 68ch; font-size: 18px; line-height: 1.55; }
	.table { display: grid; grid-template-columns: minmax(0, 1fr) 400px; border: 1px solid var(--color-separator); border-radius: 6px; overflow: hidden; background: var(--color-card-bg); color: var(--color-card-text); }
	.chart { position: relative; background: var(--water); align-self: stretch; display: grid; align-items: center; overflow: hidden; }
	svg { display: block; width: 100%; overflow: visible; }
	.water { fill: var(--water); } .grid path { stroke: var(--line); stroke-width: calc(1px * var(--k)); fill: none; }
	.shallows path { fill: var(--shallow); stroke: var(--shallow); stroke-width: 34; stroke-linejoin: round; }
	.land { fill: var(--land); stroke: var(--shore); stroke-width: calc(1.5px + 1px * var(--k)); transition: fill 0.2s; }
	.island { cursor: pointer; outline: 0; } .island text { fill: var(--ink); font-size: calc(3px + 18px * var(--k)); font-weight: 650; text-anchor: middle; letter-spacing: -0.01em; paint-order: stroke; stroke: var(--water); stroke-width: calc(5px * var(--k)); stroke-linejoin: round; }
	.island:focus-visible .land { stroke: var(--flare); stroke-width: 5; } .quiet { opacity: 0.55; } @media (hover: hover) { .island:hover text { text-decoration: underline; } }
	.dot { cursor: pointer; } .reach { fill: transparent; } .mark { fill: var(--mark); } .tower { fill: var(--mark); } .flare { fill: var(--flare); }
	.dot .mark { transition: r 0.15s; } .faint { opacity: 0.4; } .marked .mark { fill: var(--flare); r: 6.5px; } .pointed .mark { r: 8px; } .chosen .mark { fill: var(--flare); r: 9px; stroke: var(--color-card-bg); stroke-width: 3; } .chosen .reach { stroke: var(--flare); stroke-width: 2.5; }
	.routes path { fill: none; stroke: var(--route); stroke-width: calc(1px + 1.6px * var(--k)); stroke-dasharray: calc(9px * var(--k)) calc(6px * var(--k)); }
	.number { pointer-events: none; } .number circle { fill: var(--flare); } .number text { fill: #fff; font-size: 15px; font-weight: 700; text-anchor: middle; } :global(.dark) .number text { fill: #2b0a1e; }
	.tip { position: absolute; translate: -50% calc(-100% - 16px); background: var(--ink); color: var(--water); padding: 5px 11px; border-radius: 4px; font-size: 14px; line-height: 1.3; max-width: 260px; width: max-content; pointer-events: none; }
	.whole { position: absolute; left: 12px; bottom: 12px; background: var(--color-card-bg); border: 1px solid var(--color-separator); border-radius: 4px; padding: 9px 15px; font-weight: 600; font-size: 15px; min-height: 44px; }
	.panel { padding: 20px; max-height: min(82vh, 900px); min-height: 560px; overflow-y: auto; border-left: 1px solid var(--color-separator); }
	.panel h2 { font-size: 25px; font-weight: 700; line-height: 1.15; letter-spacing: -0.015em; outline: 0; margin: 14px 0 6px; } .panel h3 { font-size: 18px; font-weight: 700; margin: 26px 0 6px; } .panel p { line-height: 1.5; }
	.search input { width: 100%; border: 1px solid var(--quiet); border-radius: 4px; padding: 10px 13px; min-height: 46px; background: var(--color-page-bg); color: inherit; font-size: 16px; } .hide { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
	.kind, .why { color: var(--quiet); font-size: 15px; line-height: 1.4; } .panel p.kind { margin-bottom: 8px; }
	.item { display: flex; gap: 12px; width: 100%; text-align: left; padding: 10px 8px; margin: 0 -8px; border-radius: 4px; } .item b { display: block; font-weight: 600; line-height: 1.3; } .item > span:last-child { display: block; min-width: 0; } .why { display: block; margin-top: 2px; }
	.num { flex: none; width: 25px; height: 25px; border-radius: 50%; background: var(--flare); color: #fff; display: grid; place-items: center; font-size: 14px; font-weight: 700; } :global(.dark) .num { color: #2b0a1e; }
	@media (hover: hover) { .item:hover, .starts button:hover { background: var(--water); } }
	.open, .drift { display: inline-block; background: #b45309; color: #fff; border-radius: 4px; padding: 11px 26px; font-weight: 600; margin-top: 16px; min-height: 46px; } .drift { background: none; color: inherit; border: 1px solid var(--quiet); }
	.back { margin-top: 12px; font-size: 15px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; min-height: 40px; text-align: left; } .back + h2 { margin-top: 2px; }
	.begin { margin-top: 14px; font-size: 15px; font-weight: 600; color: var(--flare); }
	.starts { display: grid; gap: 8px; margin-top: 12px; } .starts button { width: 100%; text-align: left; border: 1px solid var(--color-separator); border-radius: 4px; padding: 12px 14px; } .starts span { display: block; color: var(--quiet); } .starts b { font-weight: 600; line-height: 1.3; }
	.key { margin-top: 28px; font-size: 15px; display: grid; gap: 4px; } .key li { display: flex; align-items: center; gap: 10px; } .key svg { width: 28px; height: 28px; flex: none; }
	.all { margin-top: 56px; } .all h2 { font-size: 27px; font-weight: 700; letter-spacing: -0.015em; margin-bottom: 12px; } .all > div { columns: 3; column-gap: 40px; }
	details { break-inside: avoid; border-bottom: 1px solid var(--color-separator); } summary { cursor: pointer; padding: 12px 0; font-weight: 600; font-size: 18px; } summary span { font-weight: 400; color: var(--quiet); margin-left: 5px; } details ul { padding: 0 0 14px 18px; } details li { margin: 7px 0; line-height: 1.35; } details a { text-decoration: underline; text-decoration-color: var(--quiet); text-underline-offset: 3px; }
	.made { margin-top: 30px; max-width: 68ch; font-size: 15px; line-height: 1.55; } .made a { text-decoration: underline; text-underline-offset: 3px; }
	button:focus-visible, a:focus-visible, summary:focus-visible, input:focus-visible { outline: 3px solid var(--flare); outline-offset: 2px; } .panel h2:focus-visible { outline: 0; }
	@media (max-width: 1100px) { .table { grid-template-columns: minmax(0, 1fr); } .panel { border-left: 0; border-top: 1px solid var(--color-separator); max-height: none; min-height: 0; } .all > div { columns: 2; } }
	@media (max-width: 639px) { .map { padding: 28px 12px 60px; } .table { margin: 0 -12px; border-radius: 0; border-inline: 0; } .island text { font-size: calc(3px + 23px * var(--k)); } .reach { r: 13.4px; } .all > div { columns: 1; } .panel { padding: 16px; } }
</style>
