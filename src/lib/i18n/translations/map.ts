import type { Both, Kind } from '$lib/map/types';
export const mapTranslations = {
	en: {
		title: 'Map', heading: 'Find your way', lead: (n: number, m: number) => `Everything I have made and written lies here as a sea chart: ${n} pieces on ${m} islands. Choose an island, or a piece, and see what lies close to it and why.`, description: 'A sea chart of essays, papers, reports, poems, photographs, games and tools, with the connections between them.',
		start: 'Three ways ashore', drift: 'Let the wind decide', search: 'Search the map', found: (n: number) => (n === 1 ? '1 piece found' : `${n} pieces found`), nothing: 'Nothing on the map matches that.', whole: 'The whole chart', light: 'Begin here', read: 'Open', island: (n: number) => `Island with ${n} pieces`, near: 'Close by', close: 'Back to the start',
		all: 'Everything, island by island', elsewhere: 'opens another site', onlyEnglish: '', chart: 'Sea chart with twelve islands', lights: 'Lighthouse: a good place to begin', dot: 'A piece', route: 'A route to something close by',
		made: (n: number) => `The connections are worked out from the texts themselves each time the site is built. ${n} of them have reasons written one by one, with the help of AI. If one seems wrong, or is missing, please`, tell: 'tell me', nearby: 'Close by on the map', see: 'See it on the map'
	},
	sv: {
		title: 'Karta', heading: 'Hitta rätt', lead: (n: number, m: number) => `Allt jag har gjort och skrivit ligger här som ett sjökort: ${n} verk på ${m} öar. Välj en ö eller ett verk och se vad som ligger nära, och varför.`, description: 'Ett sjökort över essäer, artiklar, rapporter, dikter, fotografier, spel och verktyg, med sambanden mellan dem.',
		start: 'Tre vägar i land', drift: 'Låt vinden bestämma', search: 'Sök på kartan', found: (n: number) => `${n} verk hittade`, nothing: 'Inget på kartan stämmer med det.', whole: 'Hela sjökortet', light: 'Börja här', read: 'Öppna', island: (n: number) => `Ö med ${n} verk`, near: 'Ligger nära', close: 'Tillbaka till början',
		all: 'Alltihop, ö för ö', elsewhere: 'öppnar en annan webbplats', onlyEnglish: 'på engelska', chart: 'Sjökort med tolv öar', lights: 'Fyr: ett bra ställe att börja på', dot: 'Ett verk', route: 'En led till något som ligger nära',
		made: (n: number) => `Sambanden räknas fram ur själva texterna varje gång webbplatsen byggs. ${n} av dem har skäl som är skrivna ett och ett, med hjälp av AI. Om något samband verkar fel eller saknas, `, tell: 'hör gärna av dig', nearby: 'Ligger nära på kartan', see: 'Se det på kartan'
	}
};
export const kinds: Record<Kind, Both> = {
	paper: { en: 'Paper', sv: 'Artikel' }, report: { en: 'Report', sv: 'Rapport' }, book: { en: 'Book', sv: 'Bok' }, essay: { en: 'Essay', sv: 'Essä' }, post: { en: 'Blog post', sv: 'Blogginlägg' }, creation: { en: 'Collection', sv: 'Samling' }, philosophy: { en: 'From the philosophy of the heart', sv: 'Ur hjärtats filosofi' }, guide: { en: 'Guide', sv: 'Guide' }, simulation: { en: 'Simulation', sv: 'Simulering' }, app: { en: 'App or game', sv: 'App eller spel' }
};
