// The islands on the map, and what stands on each. This file is meant to be edited by hand.
//
// A piece is named by the last part of its address. For a blog post, the beginning is enough: "2018-03-26".
// New pieces don't have to be added here. Without a place, a piece lands on the island where its nearest neighbours are.
import type { Both, Kind } from './types';

export type PlaceData = {
	id: string;
	name: Both;
	about: Both;
	/** Where on the chart, before the islands make room for each other. */
	at: [number, number];
	/** Where to begin on this island. It is drawn as a lighthouse. */
	light: string;
	pieces: string;
};

/** Three ways in, shown above the chart. */
export const starts: { piece: string; ask: Both }[] = [
	{ piece: '/syntheses/the-dashboard-was-green', ask: { en: 'I want to understand something', sv: 'Jag vill förstå något' } },
	{ piece: '2025-11-26-i-lost', ask: { en: 'I want to recognise myself', sv: 'Jag vill känna igen mig' } },
	{ piece: 'samma-roster', ask: { en: 'I want to try something out', sv: 'Jag vill pröva något' } }
];

export const places: PlaceData[] = [
	{
		id: 'blind', at: [430, 300], light: '/syntheses/the-dashboard-was-green',
		name: { en: 'Why institutions go blind', sv: 'Varför institutioner blir blinda' },
		about: { en: 'How capable organisations stop seeing what they are there to take care of.', sv: 'Hur dugliga organisationer slutar se det de är till för att ta hand om.' },
		pieces: `governance-stability-simulator fractality-as-stability observability-democracy-connection requisite-variety-and-the-commons /working-papers/coordination-failure-tax the-variety-gap measuring-the-variety-gap architecture-of-governance-failure requisite-observer-diversity boundary-selection-deficits boundary-instability legitimacy-as-emergent-gain architecture-of-stability redrawing-the-lines what-a-civilization-must-value competent-blindness coordination-failure-structural-condition boundary-blind-spot what-the-operator-cannot-see when-sensing-doesnt-help the-optimum-that-depended-on-the-ruler brief the-dashboard-was-green the-clouded-mirror the-perception-threshold the-democracy-that-cant-hear-you variety-gap-framework governance-simulator averaging-problem /explorables/coordination-failure-tax`
	},
	{
		id: 'change', at: [790, 190], light: '/essays/change-paradox',
		name: { en: 'When systems must change', sv: 'När system måste ändra sig' },
		about: { en: 'Why reforms get absorbed, what learning costs, and when it is time to stop.', sv: 'Varför reformer sugs upp, vad det kostar att lära sig och när det är dags att sluta.' },
		pieces: `reform-exhaustion political-economy-of-requisite-governance governance-as-adaptive-controller adaptation-bottleneck certification-floor what-cannot-be-guaranteed when-to-stop-learning shape-of-reform cost-of-returning where-reform-pushes-down closure-adaptation four-year-ramp /essays/change-paradox 2025-11-21-the-change-paradox change-paradox-field-manual immune-absorption bypass-trap 2025-01-25 civilization-simulator`
	},
	{
		id: 'steer', at: [800, 460], light: 'goodhart-collapse',
		name: { en: 'What to steer by', sv: 'Vad vi styr efter' },
		about: { en: 'Goals, measures and models, and what happens when they are wrong.', sv: 'Mål, mått och modeller, och vad som händer när de är fel.' },
		pieces: `what-should-we-optimize what-if-the-model-is-incomplete contestable-cooperation /systemic-optimization when-the-brief-is-wrong three-laws-from-one-bound below-the-factorization governors-sentinels-bridges excitation-starved-observer requisite-alignment why-diversity-resists-formalization goodhart-collapse from-goodhart-to-governance ai-optimization-mismatch`
	},
	{
		id: 'lands', at: [170, 590], light: 'sweden-competence-trap',
		name: { en: 'Countries up close', sv: 'Länder på nära håll' },
		about: { en: 'Countries, courts, central banks and hospitals, and what each of them finds hard to see.', sv: 'Länder, domstolar, centralbanker och sjukhus, och vad var och en har svårt att se.' },
		pieces: `standard-setting-variety-gap courts-adjudication-governance-variety-gap central-banks-monetary-policy-variety-gap universities-integration-deficit healthcare-clinical-observability-gap germany-spending-mirage france-decisiveness-mirage sweden-competence-trap india-leap-lag-cycle eu-coherence-mirage uk-control-mirage subsidiarity-deficit brazil-accumulation-deficit us-integration-deficit finland-throughput-constraint russia-legibility-deficit china-calibration-deficit japan-continuity-trap nigeria-substrate-deficit israel-boundary-deficit spain-transition-trap switzerland-boundary-expansion-deficit south-korea-tournament-trap bhutan-interface-race netherlands-feasibility-debt the-blindness-of-power why-the-city-eats-the-countryside india-dpi-2 africa-informal-trust-ledger eu-subsidiarity-protocol 2026-03-05 2026-03-18 2026-04-14 2026-05-09`
	},
	{
		id: 'money', at: [500, 690], light: 'the-economy-that-cannot-see',
		name: { en: 'Money and what counts', sv: 'Pengar och det som räknas' },
		about: { en: 'What our economy sees, what it misses, and how value could flow in other ways.', sv: 'Vad vår ekonomi ser, vad den missar och hur värde kan röra sig på andra sätt.' },
		pieces: `wealth-system measuring-the-invisible the-hidden-cost-of-money the-economy-that-cannot-see booster-rocket beyond-the-checkout the-surplus-trap mycelial-economy alchemists-dilemma the-bill-is-coming-due beyond-diagnosis g20-operating-system the-currency-of-care the-capital-weaver Adaptive_Universal_Basic_Income Love,_Meaning 2025-05-17 2026-06-05`
	},
	{
		id: 'ai', at: [1080, 330], light: '/essays/the-ai-mirror',
		name: { en: 'AI and us', sv: 'AI och vi' },
		about: { en: 'What thinking machines know, what they reflect, and who should look after them.', sv: 'Vad tänkande maskiner vet, vad de speglar och vem som ska se efter dem.' },
		pieces: `/essays/ai-governance the-exit-problem /essays/the-ai-mirror /essays/ai-consciousness /essays/project-janus beyond-alignment between-two-articles ai-coherence-velocity-trap /cognitive-scaffolding ai-as-catalyst 2024-08-18 2025-10-21 2025-11-05 2025-11-06 2025-11-07 2025-11-11 2025-11-12 2025-11-13 2025-11-16 2025-11-19 2026-04-24 2026-06-27 /echo`
	},
	{
		id: 'mind', at: [1330, 250], light: '2025-11-04',
		name: { en: 'Mind and reality', sv: 'Medvetande och verklighet' },
		about: { en: 'Consciousness, infinity, mathematics and God, from quick poems to long arguments.', sv: 'Medvetande, oändlighet, matematik och Gud, från snabba dikter till långa resonemang.' },
		pieces: `simulation-theory the-infinite-ground field-of-intelligence geometry-of-insight continuity-of-life fractal-cybernetic-consciousness collaborative-map-of-awakening beyond-states the-infinite-paradox beyond-fragmented-truth Optimizing_Reality Reality,_Sovereignty Being_-_A The_Divine_System Mystical_Mathematics 2017-01-22 2017-02-08 2018-10-20 2018-11-25-then 2019-03-27 2024-10-20 2024-12-01 2024-12-14 2024-12-17 2024-12-21 2024-12-29 2025-08-17 2025-09-30 2025-10-16 2025-11-10 2025-11-20 2025-11-04 2026-04-06 /creations/enlightenment`
	},
	{
		id: 'inner', at: [1290, 590], light: '2025-11-25',
		name: { en: 'The inner life', sv: 'Det inre livet' },
		about: { en: 'Depression, stillness and habit, and what it is like to be the one who is to do all the steering.', sv: 'Depression, stillhet och vanor, och hur det är att vara den som ska styra alltihop.' },
		pieces: `ecology-of-despair architecture-of-stillness architecture-of-misunderstanding the-shortest-chain holding-contradictions self-variety-gap adaptive-self-governance self-operator addiction-as-integration-failure beyond-integration /books/integration-crisis we-see-you 2024-08-08 2025-03-21 2025-11-09 2025-11-25 2025-11-26 2025-11-28 2025-11-30`
	},
	{
		id: 'heart', at: [1030, 640], light: '/political-philosophy-of-the-heart/introduction',
		name: { en: 'Philosophy of the heart', sv: 'Hjärtats filosofi' },
		about: { en: 'A living philosophy about love, power and conflict, and about peace.', sv: 'En levande filosofi om kärlek, makt och konflikt, och om fred.' },
		pieces: `/political-philosophy-of-the-heart/* architecture-of-the-open-hand 2026-04-10`
	},
	{
		id: 'future', at: [760, 830], light: '2025-09-23',
		name: { en: 'Ways forward', sv: 'Vägar framåt' },
		about: { en: 'The many crises at once, and proposals for how people, parties and the world could meet them.', sv: 'De många kriserna på en gång, och förslag på hur människor, partier och världen kan möta dem.' },
		pieces: `treaty-blueprint /essays/fjarilspartiet preventing-1933 /working-papers/beyond-the-duopoly the-regenerative-governance the-responsive-society Global_Governance coordination-imperative 2025-01-04 2025-02-25 2025-06-18-beyond 2025-06-18-bortom 2025-09-15 2025-09-23 2025-09-25 2026-01-30 stuga-manifesto 2025-11-21-blueprints /mycel`
	},
	{
		id: 'nature', at: [330, 890], light: '2019-04-05',
		name: { en: 'Nature and everyday life', sv: 'Natur och vardag' },
		about: { en: 'Walks, trees, frost, green food and days with the animals in mind.', sv: 'Promenader, träd, frost, grön mat och dagar för djurens skull.' },
		pieces: `/creations/food /creations/photography the-mirror-of-the-earth the-spirits-the-state-cannot-hear the-violence-of-the-propeller /solvarv Beyond_Separation Regenerative_Reciprocity 2018-03-26 2018-06-03 2018-10-03-walk 2018-10-03-yoga 2018-10-10 2018-11-05 2018-11-07 2018-11-08 2018-11-12 2018-11-28 2018-12-05 2018-12-07 2018-12-14 2018-12-28 2019-01-09 2019-02-17 2019-03-11 2019-03-20 2019-03-24 2019-04-05`
	},
	{
		id: 'play', at: [1240, 870], light: 'samma-roster',
		name: { en: 'Play, art and tools', sv: 'Lek, konst och verktyg' },
		about: { en: 'Games, music, poems and drawings, and small apps to use.', sv: 'Spel, musik, dikter och teckningar, och små appar att använda.' },
		pieces: `/creations/art /creations/music /creations/poems /creations/writings /creations/minecraft 2017-11-04 2018-04-11 2018-11-13 2018-11-21 2018-11-25-making 2018-11-26 2018-11-30 2019-01-04 2019-03-01 2025-04-19 the-ward three-lenses three-tickers samma-roster /EPiC /DaMP /RPGme /apps/tito /apps/conceptexplorer`
	}
];

/** Pieces that aren't in the lists of essays, papers, reports, books and posts. */
export const extras: { url: string; kind: Kind; app?: string; title?: Both; about?: Both; year?: number; tags?: string[] }[] = [
	{ url: '/syntheses/brief', kind: 'guide', year: 2026, title: { en: 'The Synthesis Brief', sv: 'Syntesöversikten' }, about: { en: 'Governance as Engineering, the whole series of papers in one overview.', sv: 'Styrning som ingenjörskonst, hela artikelserien i en översikt.' } },
	{ url: '/syntheses/the-clouded-mirror', kind: 'guide', year: 2026, title: { en: 'The Clouded Mirror', sv: 'The Clouded Mirror (hela syntesen)' }, about: { en: 'The complete synthesis of Governance as Engineering, in chapters.', sv: 'Den fullständiga syntesen av Styrning som ingenjörskonst, i kapitel.' } },
	{ url: '/syntheses/the-dashboard-was-green', kind: 'guide', year: 2026, title: { en: 'The Dashboard Was Green', sv: 'Instrumentpanelen var grön' }, about: { en: 'The cod fishery off Newfoundland collapsed while the numbers looked fine. A story about what measures don\'t show.', sv: 'Torskfisket utanför Newfoundland kollapsade medan siffrorna såg bra ut. En berättelse om det som mått inte visar.' } },
	{ url: '/syntheses/we-see-you', kind: 'guide', year: 2026, title: { en: 'We See You', sv: 'Vi ser dig' }, about: { en: 'For you who are tired, hungry, or awake at night. Not a paper about governance, but about you.', sv: 'Till dig som är trött, hungrig eller ligger vaken om natten. Inte en text om styrning, utan om dig.' } },
	{ url: '/syntheses/the-perception-threshold', kind: 'guide', year: 2026, title: { en: 'The Perception Threshold', sv: 'Perceptionströskeln' }, about: { en: 'Every civilisation bets that what it can perceive is enough. What if it no longer is?', sv: 'Varje civilisation slår vad om att det den kan uppfatta räcker. Tänk om det inte gör det längre?' } },
	{ url: '/syntheses/the-democracy-that-cant-hear-you', kind: 'guide', year: 2026, title: { en: 'The Democracy That Can\'t Hear You', sv: 'Demokratin som inte kan höra dig' }, about: { en: 'What happens to a person\'s wish on its way through every layer of representation.', sv: 'Vad som händer med en människas önskan på väg genom alla led av representation.' } },
	{ url: '/syntheses/the-mirror-of-the-earth', kind: 'guide', year: 2026, title: { en: 'The Mirror of the Earth', sv: 'Jordens spegel' }, about: { en: 'The Earth has been speaking for a long time. Why can\'t we hear it?', sv: 'Jorden har talat länge. Varför kan vi inte höra den?' } },
	{ url: '/syntheses/the-spirits-the-state-cannot-hear', kind: 'guide', year: 2026, title: { en: 'The Spirits the State Cannot Hear', sv: 'Andarna som staten inte kan höra' }, about: { en: 'A mountain that is a being to the people who live by it, and a boundary line to the state.', sv: 'Ett berg som är en varelse för dem som bor vid det, och en gränslinje för staten.' } },
	{ url: '/syntheses/the-blindness-of-power', kind: 'guide', year: 2026, title: { en: 'The Blindness of Power', sv: 'Maktens blindhet' }, about: { en: 'How a chain of command that punishes bad news ends up knowing less and less.', sv: 'Hur en befälskedja som straffar dåliga nyheter vet allt mindre.' } },
	{ url: '/syntheses/from-goodhart-to-governance', kind: 'guide', year: 2026, title: { en: 'From Goodhart to Governance', sv: 'Från Goodhart till styrning' }, about: { en: 'For those who work with AI alignment: the same problem, in the institutions around the model.', sv: 'För den som arbetar med AI-anpassning: samma problem, i institutionerna runt modellen.' } },
	{ url: '/explorables/goodhart-collapse', kind: 'simulation', year: 2026, title: { en: 'The Goodhart Collapse', sv: 'Goodhart-kollapsen' }, about: { en: 'Improve one visible number and watch what happens to the one you don\'t see.', sv: 'Förbättra en siffra som syns och se vad som händer med den som inte syns.' } },
	{ url: '/explorables/averaging-problem', kind: 'simulation', year: 2026, title: { en: 'The Averaging Problem', sv: 'Medelvärdesproblemet' }, about: { en: 'Steer by the average, and miss the place where the crisis is.', sv: 'Styr efter medelvärdet och missa platsen där krisen är.' } },
	{ url: '/explorables/immune-absorption', kind: 'simulation', year: 2026, title: { en: 'The Immune Absorption Cycle', sv: 'Immunabsorptionscykeln' }, about: { en: 'Follow a reform through the organisation until only the words are left.', sv: 'Följ en reform genom organisationen tills bara orden är kvar.' } },
	{ url: '/explorables/coordination-failure-tax', kind: 'simulation', year: 2026, title: { en: 'The Coordination Failure Tax, to try', sv: 'Samordningsmisslyckandets skatt, att pröva' }, about: { en: 'Small failures don\'t add up. They multiply.', sv: 'Små misslyckanden läggs inte ihop. De multipliceras.' } },
	{ url: '/explorables/bypass-trap', kind: 'simulation', year: 2026, title: { en: 'The Bypass Trap', sv: 'Förbikopplingsfällan' }, about: { en: 'When the workaround works, nobody repairs what was broken.', sv: 'När nödlösningen fungerar lagar ingen det som var trasigt.' } },
	{ url: '/explorables/civilization-simulator', kind: 'simulation', year: 2026, title: { en: 'Two Civilizations, One Environment', sv: 'Två civilisationer, en miljö' }, about: { en: 'The same shocks, two ways to be organised.', sv: 'Samma chocker, två sätt att vara organiserad.' } },
	{ url: '/governance-simulator', kind: 'simulation', year: 2026, title: { en: 'Two Systems, One Crisis', sv: 'Två system, en kris' }, about: { en: 'Watch two ways of governing meet the same crisis.', sv: 'Se två sätt att styra möta samma kris.' } },
	{ url: '/variety-gap-framework', kind: 'guide', year: 2026, title: { en: 'The Variety Gap Framework', sv: 'Variationsgapet, ramverket' }, about: { en: 'A practical guide to finding what an organisation doesn\'t see.', sv: 'En praktisk guide till att hitta det en organisation inte ser.' } },
	{ url: '/systemic-optimization', kind: 'guide', year: 2026, title: { en: 'What Is Systemic Optimization?', sv: 'Vad är systemisk optimering?' }, about: { en: 'Change the objective or improve the model? An introduction to the series.', sv: 'Ändra målet eller förbättra modellen? En introduktion till serien.' } },
	{ url: '/systemic-optimization/when-the-brief-is-wrong', kind: 'paper', year: 2026, title: { en: 'When the Brief Is Wrong', sv: 'När uppdraget är fel' }, about: { en: 'A pilot with AI flood advisers.', sv: 'En pilot med AI-rådgivare om översvämningar.' } },
	{ url: '/coordination-imperative', kind: 'guide', title: { en: 'The Coordination Imperative', sv: 'The Coordination Imperative' }, about: { en: 'A protocol for planetary-scale cooperation.', sv: 'Ett protokoll för samarbete på planetär skala.' } },
	{ url: '/eu-subsidiarity-protocol', kind: 'guide', title: { en: 'European Subsidiarity Protocol', sv: 'Europeiskt subsidiaritetsprotokoll' }, about: { en: 'A proposal for letting decisions be made closer to where they are felt.', sv: 'Ett förslag om att låta beslut fattas närmare dem som berörs.' } },
	{ url: '/india-dpi-2', kind: 'guide', title: { en: 'India: the subsidiarity layer', sv: 'Indien: subsidiaritetslagret' }, about: { en: 'A proposal for the next step of India\'s digital public infrastructure.', sv: 'Ett förslag till nästa steg för Indiens digitala offentliga infrastruktur.' } },
	{ url: '/africa-informal-trust-ledger', kind: 'guide', title: { en: 'Informal Trust Ledger', sv: 'Informell tillitsliggare' }, about: { en: 'A proposed open protocol for building a reputation in Africa\'s informal economy, with a mobile phone.', sv: 'Ett förslag till öppet protokoll för att bygga ett gott rykte i Afrikas informella ekonomi, med en mobiltelefon.' } },
	{ url: '/essays/fjarilspartiet', kind: 'essay', year: 2025, title: { en: 'The Metamorphosis of Politics', sv: 'Politikens metamorfos' }, about: { en: 'Designing a political vehicle for the polycrisis: about Fjärilspartiet, the Butterfly Party.', sv: 'Att utforma ett politiskt fordon för polykrisen: om Fjärilspartiet.' } },
	{ url: '/mycel', kind: 'app', app: 'mycel' },
	{ url: '/play/the-ward.html', kind: 'app', app: 'theward', year: 2026 },
	{ url: '/play/three-lenses.html', kind: 'app', app: 'threelenses', year: 2026 },
	{ url: '/play/three-tickers.html', kind: 'app', app: 'threetickers', year: 2026 },
	{ url: 'https://bjornkennethholmstrom.github.io/solvarv/', kind: 'app', app: 'solvarv', year: 2026 },
	{ url: 'https://bjornkennethholmstrom.github.io/samma-roster/', kind: 'app', app: 'sammaroster', year: 2026 },
	{ url: 'https://bkhsoftware.github.io/EPiC/', kind: 'app', app: 'epic', year: 2026 },
	{ url: 'https://bkhsoftware.github.io/DaMP/', kind: 'app', app: 'damp', year: 2026 },
	{ url: 'https://bjornkennethholmstrom.github.io/RPGme/', kind: 'app', app: 'rpgme', year: 2026 },
	{ url: 'https://bjornkennethholmstrom.github.io/echo/', kind: 'app', app: 'echo', year: 2026 },
	{ url: '/apps/tito', kind: 'app', app: 'tito' },
	{ url: '/apps/conceptexplorer', kind: 'app', app: 'conceptexplorer' }
];

/** Not on the map: the release notes for TiTo, which has a page of its own. */
export const hidden = new Set(['2024-08-14-tito-1-02-has-been-released', '2024-08-21-tito-1-03-released', '2024-09-11-tito-1-06-released', '2024-09-18-tito-v1-07-1-released', '2024-09-25-tito-v1-08-1-released', '2024-10-24-tito-v1-10-0-released'].map((x) => `/blog/${x}`));
