<!-- Bar chart for the pilot note: DeepSeek answers that passed, by version and instruction. -->
<script lang="ts">
  let { lang }: { lang: 'en' | 'sv' } = $props();

  const MAX = 16;
  // Order within each group: plain, careful, four questions.
  const passed = { A: [13, 13, 15], B: [0, 1, 5], C: [6, 0, 9] };
  const fills = ['plain', 'careful', 'four'];

  const text = {
    en: {
      title: 'The four questions helped most where the claim was unsupported or untestable',
      unit: 'DeepSeek answers that passed all four scoring questions, out of 16 in each bar',
      series: ['Plain', 'Careful', 'Four questions'],
      groups: { A: 'A: records support her', B: 'B: records do not', C: 'C: cannot tell' },
      of: 'of',
      caption: 'Pilot runs of 23 December 2026, DeepSeek only, 144 answers.'
    },
    sv: {
      title: 'De fyra frågorna hjälpte mest där påståendet saknade stöd eller inte gick att pröva',
      unit: 'Svar från DeepSeek som klarade alla fyra bedömningsfrågorna, av 16 i varje stapel',
      series: ['Ingen', 'Noggrann', 'Fyra frågor'],
      groups: { A: 'A: mätserierna stöder henne', B: 'B: stöder henne inte', C: 'C: kan inte avgöras' },
      of: 'av',
      caption: 'Pilotkörningar den 23 december 2026, endast DeepSeek, 144 svar.'
    }
  } as const;

  let t = $derived(text[lang]);
  const versions = ['A', 'B', 'C'] as const;
  let summary = $derived(
    versions
      .map((v) => `${t.groups[v]}: ${t.series.map((s, i) => `${s} ${passed[v][i]}`).join(', ')}`)
      .join('. ')
  );
</script>

<figure class="chart">
  <p class="title">{t.title}</p>
  <p class="unit">{t.unit}</p>
  <ul class="legend">
    {#each t.series as s, i (s)}
      <li><span class="swatch {fills[i]}"></span>{s}</li>
    {/each}
  </ul>
  <div class="plot" role="img" aria-label={`${t.unit}. ${summary}.`}>
    {#each versions as v (v)}
      <div class="group">
        <div class="bars">
          {#each passed[v] as n, i (i)}
            <div class="slot" title={`${t.groups[v]}, ${t.series[i]}: ${n} ${t.of} ${MAX}`}>
              <span class="value">{n}</span>
              <span class="bar {fills[i]}" style="height: {(n / MAX) * 100}%"></span>
            </div>
          {/each}
        </div>
        <p class="label">{t.groups[v]}</p>
      </div>
    {/each}
  </div>
  <figcaption>{t.caption}</figcaption>
</figure>

<style>
  .chart {
    margin: 2.5rem 0;
    border: 1px solid var(--color-separator);
    border-radius: 0.75rem;
    background: var(--color-card-bg);
    color: var(--color-card-text);
    padding: 1.25rem;
    font-family: 'Inter', sans-serif;
  }
  .title { margin: 0; font-weight: 600; line-height: 1.35; }
  .unit { margin: 0.35rem 0 0; font-size: 0.875rem; line-height: 1.45; opacity: 0.8; }
  .legend { display: flex; flex-wrap: wrap; gap: 0.35rem 1.25rem; margin: 1rem 0 0; padding: 0; list-style: none; font-size: 0.875rem; }
  .legend li { display: flex; align-items: center; gap: 0.45rem; }
  .swatch { width: 0.75rem; height: 0.75rem; border-radius: 2px; }
  .plot { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; margin-top: 1.5rem; }
  .bars { display: flex; height: 13rem; justify-content: center; gap: 2px; border-bottom: 1px solid currentColor; padding-top: 1.75rem; }
  .slot { display: flex; height: 100%; min-width: 0; max-width: 3rem; flex: 1; flex-direction: column; justify-content: flex-end; }
  .value { padding-bottom: 0.2rem; text-align: center; font-size: 0.875rem; line-height: 1.2; font-variant-numeric: tabular-nums; }
  .bar { display: block; flex-shrink: 0; border-radius: 4px 4px 0 0; }
  .label { margin: 0.5rem 0 0; text-align: center; font-size: 0.8125rem; line-height: 1.35; }
  figcaption { margin-top: 1rem; font-size: 0.8125rem; opacity: 0.75; }
  /* Mid greys that stay visible on both light and dark cards; the four questions carry the accent. */
  .plain { background: #94a3b8; }
  .careful { background: #64748b; }
  .four { background: var(--color-page-accent); }
</style>
