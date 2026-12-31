// Crossings with a reason of their own. This file is meant to be edited by hand.
//
// Each line joins two pieces, both ways. The reason has to be true read from either side.
// Everything that isn't here is worked out from the texts (see build.ts).
// To take away a connection that you don't agree with, put the pair in `apart` at the end.
import type { Both } from './types';
const j = (a: string, b: string, en: string, sv: string): { a: string; b: string; why: Both } => ({ a, b, why: { en, sv } });

export const joined = [
	// the years in the Basque Country
	j('mycelial-economy', '2025-11-26', 'Two memories of the same years in the Basque Country, when little was needed.', 'Två minnen från samma år i Baskien, när inte mycket behövdes.'),
	j('mycelial-economy', '/creations/food', 'The recipes are from the same place: a life of fruit and simple food in the Basque Country.', 'Recepten kommer från samma plats: ett liv med frukt och enkel mat i Baskien.'),
	j('2026-04-06', '2024-12-29', 'Both begin with something read or heard in the Basque Country, about God.', 'Båda börjar i något som lästes eller hördes i Baskien, om Gud.'),
	j('/creations/poems', '2017-11-04', 'More poems from the same time.', 'Fler dikter från samma tid.'),
	// the inner life and the big systems
	j('2025-11-25', '2025-11-09', 'One is the lived experience of depression, the other a way of seeing it.', 'Den ena är depressionen inifrån, den andra ett sätt att se på den.'),
	j('2025-11-09', 'ecology-of-despair', 'The same image, the thistle in hard soil: first as a short post, then as an essay.', 'Samma bild, tisteln i den hårda jorden: först som ett kort inlägg, sedan som en essä.'),
	j('2025-11-25', '2025-03-21', 'A personal story about depression, and a gentle guide for whoever is in it.', 'En personlig berättelse om depression, och en varsam vägledning för den som är mitt i den.'),
	j('2025-11-25', 'we-see-you', 'Two texts for a day when you are tired.', 'Två texter för en dag när du är trött.'),
	j('2025-11-26', '2025-11-28', 'The first tells of losing stillness, the second asks what once held it up.', 'Den första berättar om att förlora stillheten, den andra frågar vad som en gång bar upp den.'),
	j('2025-11-28', 'architecture-of-stillness', 'The same thought about what stillness needs, as a post and as an essay.', 'Samma tanke om vad stillheten behöver, som inlägg och som essä.'),
	j('2025-11-28', '2025-11-30', 'From one person\'s stillness to a society that leaves room for it.', 'Från en människas stillhet till ett samhälle som ger plats för den.'),
	j('2025-11-26', 'addiction-as-integration-failure', 'A personal question about compulsion, and the paper that takes it further.', 'En personlig fråga om tvång, och artikeln som för den vidare.'),
	j('2025-11-25', '2019-01-04', 'What the games once meant, and what became of that joy.', 'Vad spelen en gång betydde, och vad som hände med den glädjen.'),
	j('2025-11-25', '/creations/music', 'About playing music, and about when the guitar went quiet.', 'Om att spela musik, och om när gitarren tystnade.'),
	j('the-shortest-chain', 'self-variety-gap', 'Both turn the question of how to govern towards the one who asks it.', 'Båda vänder frågan om hur man styr mot den som ställer den.'),
	j('the-shortest-chain', 'boundary-blind-spot', 'What happens to the observer who tries to see themselves?', 'Vad händer med betraktaren som försöker se sig själv?'),
	j('self-operator', 'what-the-operator-cannot-see', 'An institution can\'t see more than the people in it do. One is the paper, the other the essay.', 'En institution kan inte se mer än människorna i den. Den ena är artikeln, den andra essän.'),
	j('architecture-of-misunderstanding', 'the-variety-gap', 'The same idea, in a conversation between two people and in a whole society.', 'Samma idé, i ett samtal mellan två människor och i ett helt samhälle.'),
	j('architecture-of-misunderstanding', '/political-philosophy-of-the-heart/anger-conflict-power', 'How to stay in contact when it is hardest.', 'Hur man håller kontakten när det är som svårast.'),
	j('beyond-integration', 'fractal-cybernetic-consciousness', 'A personal and a theoretical way into the same questions about consciousness.', 'En personlig och en teoretisk väg in i samma frågor om medvetandet.'),
	j('holding-contradictions', '/political-philosophy-of-the-heart/values-conflict', 'Holding on to several truths at once.', 'Att hålla fast vid flera sanningar på en gång.'),
	// blindness in many shapes
	j('the-dashboard-was-green', 'goodhart-collapse', 'Read about the numbers that looked fine, and then make it happen yourself.', 'Läs om siffrorna som såg bra ut, och få det sedan att hända själv.'),
	j('the-dashboard-was-green', 'the-ward', 'A story and a game about the same thing: what the dashboard doesn\'t show.', 'En berättelse och ett spel om samma sak: det som instrumentpanelen inte visar.'),
	j('the-dashboard-was-green', 'the-economy-that-cannot-see', 'The cod and GDP: one number for something far richer.', 'Torsken och BNP: en enda siffra för något mycket rikare.'),
	j('the-mirror-of-the-earth', '2019-04-05', 'One asks why we don\'t hear the Earth. The other is a day spent listening to it.', 'Den ena frågar varför vi inte hör jorden. Den andra är en dag då någon lyssnade.'),
	j('the-mirror-of-the-earth', '2017-11-04', 'The Earth speaks in both, once in measurements and once in a poem.', 'Jorden talar i båda, en gång i mätvärden och en gång i en dikt.'),
	j('the-spirits-the-state-cannot-hear', 'beyond-diagnosis', 'Ways of knowing that the state has no box for.', 'Sätt att veta som staten inte har någon ruta för.'),
	j('the-violence-of-the-propeller', 'the-mirror-of-the-earth', 'Two pieces about what we drown out.', 'Två texter om det vi överröstar.'),
	j('the-blindness-of-power', 'russia-legibility-deficit', 'The essay and the report about the same chain of command.', 'Essän och rapporten om samma befälskedja.'),
	j('the-democracy-that-cant-hear-you', 'observability-democracy-connection', 'The essay for everyone, and the paper with the calculations.', 'Essän för alla, och artikeln med beräkningarna.'),
	j('the-democracy-that-cant-hear-you', 'samma-roster', 'How a wish gets lost on the way, and how the same votes can give different results.', 'Hur en önskan försvinner på vägen, och hur samma röster kan ge olika resultat.'),
	j('coordination-failure-structural-condition', '/books/competent-blindness', 'The report that gathers all the cases, and the book that grew from them.', 'Rapporten som samlar alla fallen, och boken om samma sak.'),
	j('/working-papers/coordination-failure-tax', '/explorables/coordination-failure-tax', 'Read the paper, or try it.', 'Läs artikeln, eller pröva själv.'),
	j('reform-exhaustion', 'immune-absorption', 'Why reforms lose their force, as a paper and as something to try.', 'Varför reformer tappar kraft, som artikel och som något att pröva.'),
	j('three-tickers', 'requisite-observer-diversity', 'The game shows in a minute what the paper explains: several voices can share one source.', 'Spelet visar på en minut det artikeln förklarar: flera röster kan ha en och samma källa.'),
	j('three-lenses', 'the-perception-threshold', 'One crisis, and only some of it to be seen from where you stand.', 'En kris, och bara en del av den går att se därifrån du står.'),
	// what we count, and what counts
	j('measuring-the-invisible', '2025-03-21', 'The same index for love, meaning and connection: for a society, and for a heavy day.', 'Samma index för kärlek, mening och samhörighet: för ett samhälle, och för en tung dag.'),
	j('measuring-the-invisible', 'bhutan-interface-race', 'Bhutan already measures happiness. What happens to it when everything speeds up?', 'Bhutan mäter redan lycka. Vad händer med det när allt går fortare?'),
	j('2026-03-05', 'the-currency-of-care', 'What is work? Both start with the care that nobody pays for.', 'Vad är arbete? Båda handlar om omsorgen som ingen betalar för.'),
	j('2026-03-05', 'sweden-competence-trap', 'Sweden from a course at the job centre, and Sweden from above.', 'Sverige från en arbetsmarknadskurs, och Sverige uppifrån.'),
	j('2026-04-10', '/political-philosophy-of-the-heart/heart-as-knowing', 'A meeting on the pavement, and what the heart noticed afterwards.', 'Ett möte på trottoaren, och vad hjärtat märkte efteråt.'),
	j('2025-05-17', 'wealth-system', 'First the post, then the longer essay, on why the rich get richer.', 'Först inlägget, sedan den längre essän, om varför de rika blir rikare.'),
	j('beyond-the-checkout', '2019-02-17', 'Can you shop your way to a better world? The one doubts it, the other stood in the square and talked to people.', 'Kan man handla sig till en bättre värld? Den ena tvivlar, den andra stod på torget och pratade med folk.'),
	j('why-the-city-eats-the-countryside', 'uk-control-mirage', 'What happens to the places far from where decisions are made.', 'Vad som händer med platserna långt från där besluten fattas.'),
	// AI, and the mirror
	j('2025-11-07', '/essays/the-ai-mirror', 'The short version and the long.', 'Den korta och den långa versionen.'),
	j('2025-11-12', '/essays/ai-consciousness', 'The post and the essay about the same study: what does it mean to know?', 'Inlägget och essän om samma studie: vad innebär det att veta?'),
	j('2025-11-11', '/essays/ai-governance', 'The post and the essay about who decides whether a machine can feel.', 'Inlägget och essän om vem som avgör om en maskin kan känna.'),
	j('2025-11-19', '/essays/project-janus', 'Why the project was opened up, and what it is.', 'Varför projektet öppnades för alla, och vad det är.'),
	j('2026-06-27', 'the-exit-problem', 'The question of whether AIs really agree, and an attempt to measure it.', 'Frågan om AI-modeller verkligen är överens, och ett försök att mäta det.'),
	j('2026-06-27', '/echo', 'The post tells what the instrument found.', 'Inlägget berättar vad instrumentet visade.'),
	j('/essays/the-ai-mirror', '2025-11-04', 'Who is the one looking?', 'Vem är det som tittar?'),
	j('2025-11-10', 'simulation-theory', 'The post and the essay about why the world can\'t be a simulation.', 'Inlägget och essän om varför världen inte kan vara en simulering.'),
	j('2025-10-16', 'the-infinite-ground', 'The long proof, and the shorter road to the same place.', 'Den långa bevisföringen, och en kortare väg till samma plats.'),
	j('2025-09-30', 'the-infinite-ground', 'Why is there anything at all? Two attempts at an answer.', 'Varför finns det något över huvud taget? Två försök till svar.'),
	j('2024-12-14', 'continuity-of-life', 'Where does life begin? First the post, later the essay.', 'Var börjar livet? Först inlägget, senare essän.'),
	j('2024-10-20', '2018-10-20', 'Mathematics as a way of being amazed, six years apart.', 'Matematik som ett sätt att förundras, med sex års mellanrum.'),
	j('2018-11-25-then', '2025-11-04', 'The same riddle, in a few lines and in a longer post: it\'s you.', 'Samma gåta på några rader och i ett längre inlägg: det är du.'),
	// ways forward
	j('2025-09-23', '2025-09-25', 'Two parts: what is happening, and what we can do.', 'Två delar: vad som händer, och vad vi kan göra.'),
	j('2025-06-18-beyond', 'treaty-blueprint', 'The invitation, and the proposal itself.', 'Inbjudan, och själva förslaget.'),
	j('2025-06-18-bortom', '2025-06-18-beyond', 'The same text in Swedish and in English.', 'Samma text på svenska och engelska.'),
	j('2025-02-25', '/essays/fjarilspartiet', 'The day the Butterfly Party was presented, and the thinking behind it.', 'Dagen då Fjärilspartiet presenterades, och tanken bakom.'),
	j('2025-09-15', '/working-papers/beyond-the-duopoly', 'The announcement and the paper.', 'Nyheten och artikeln.'),
	j('2025-11-21-the-change-paradox', '/essays/change-paradox', 'Two texts with the same name: why change is so hard to bear.', 'Två texter med samma namn: varför förändring är så svår att bära.'),
	j('2025-11-21-blueprints', '/mycel', 'From an idea of a gentler internet to something that helps people meet in person.', 'Från en idé om ett snällare internet till något som hjälper människor att ses på riktigt.'),
	j('stuga-manifesto', '/mycel', 'Neighbours who know each other before they need each other.', 'Grannar som känner varandra innan de behöver varandra.'),
	j('2026-05-09', 'eu-coherence-mirage', 'The post reads a newspaper article through the report.', 'Inlägget läser en tidningsartikel med rapporten som glasögon.'),
	j('architecture-of-the-open-hand', '/political-philosophy-of-the-heart/vision', 'Why is there war, and what would the opposite look like?', 'Varför finns det krig, och hur skulle motsatsen se ut?'),
	j('architecture-of-the-open-hand', 'israel-boundary-deficit', 'War as a child asks about it, and as a state is caught in it.', 'Kriget som ett barn frågar om det, och som en stat sitter fast i det.'),
	// days, play and tools
	j('/DaMP', '/creations/food', 'What to eat: from a collection of recipes to a planner for the week.', 'Vad ska man äta? Från en receptsamling till en planerare för veckan.'),
	j('2018-03-26', '/creations/food', 'Fruit, in a picture and in recipes.', 'Frukt, på bild och i recept.'),
	j('/EPiC', '2019-01-09', 'A run in the snow, or ten minutes indoors.', 'En joggingtur i snön, eller tio minuter inomhus.'),
	j('/RPGme', '2019-01-04', 'For the one who thinks in classes and quests.', 'För den som tänker i klasser och uppdrag.'),
	j('/RPGme', '/essays/project-janus', 'Two ways to describe a whole human being, one playful and one thorough.', 'Två sätt att beskriva en hel människa, ett lekfullt och ett grundligt.'),
	j('/solvarv', '2019-04-05', 'Spring, on a walk in the forest and as light returning to a wheel.', 'Våren, på en promenad i skogen och som ljus som återvänder på ett hjul.'),
	j('/solvarv', '2024-12-17', 'Two ways to loosen the straight line of time: in thought, and as a circle.', 'Två sätt att lossa på tidens raka linje: i tanken, och som en cirkel.'),
	j('/solvarv', '/apps/tito', 'Two clocks: one for the hours, one for the year.', 'Två klockor: en för timmarna, en för året.'),
	j('samma-roster', 'the-optimum-that-depended-on-the-ruler', 'The answer depends on how you count.', 'Svaret beror på hur man räknar.'),
	j('2018-11-26', '2018-11-21', 'The poem plays with the new word from the text about music and mathematics.', 'Dikten leker med det nya ordet från texten om musik och matematik.'),
	j('2019-03-01', '2019-03-11', 'Trees in Minecraft, and trees in a park, ten days apart.', 'Träd i Minecraft, och träd i en park, med tio dagars mellanrum.'),
	j('2018-04-11', '2025-11-21-blueprints', 'The tools shape our hands, and our habits.', 'Verktygen formar våra händer, och våra vanor.'),
	j('2018-11-08', '2024-08-08', 'Two short notes from ordinary life, with a loose grip on who one is.', 'Två korta anteckningar ur vardagen, med ett löst grepp om vem man är.')
];

/** Pairs that should not be shown as close, even if the texts seem alike: ['one piece', 'another piece']. */
export const apart: [string, string][] = [];
