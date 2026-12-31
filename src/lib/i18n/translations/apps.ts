// src/lib/i18n/translations/apps.ts

export const appsTranslations = {
	en: {
		apps: {
			meta: {
				title: 'Apps | Björn Kenneth Holmström',
				description: 'A collection of open-source games, web apps and tools.'
			},
			hero: {
				title: 'Apps & Tools',
				subtitle: 'A collection of games, web applications and code experiments.'
			},
			activeTitle: 'Active Projects',
			archiveTitle: 'Archived Experiments',
			learnMore: 'Learn More',
			visitOnline: 'Try Online',
   play: 'Play',
			viewOnGithub: 'View on GitHub',
			downloadZip: 'Download ZIP',

			// --- App Cards ---
   theward: {
     title: 'The Ward',
     tagline: "A hospital-operations puzzle in two lenses: the institutions that read as wasteful overhead on the dashboard are the ones that absorb the crisis it can't see coming. Build them before you know why. You\'ll likely lose a few times before it clicks."
   },
   threelenses: {
     title: 'Three Lenses',
     tagline: 'A control-room puzzle played through three incompatible lenses on one hidden crisis — each resolves different things and can only act in its own language. Survive a collapse the dashboard cannot see coming.'
   },
   threetickers: {
     title: 'Three Tickers',
     tagline: 'A 60-second instrument-panel puzzle: three independent-looking readouts, one hidden sensor. A playable demonstration of why redundant observers can fail together.'
   },
   echo: {
     title: 'ECHO',
     tagline: 'An instrument that measures whether the observers you rely on — AI models, experts, indicators — are genuinely independent, or just echoing each other.'
   },
			solvarv: {
				title: 'Solvarv',
				tagline:
					'The year as a wheel: the daylight where you live, the moon, and what comes back each year. Turn the hand to any day, add your own days, and print it as a poster.'
			},
			sammaroster: {
				title: 'Same Ballots',
				tagline:
					'Twenty-five neighbours have voted on what their yard should become. Count the same ballots in six different ways and watch the winner change.'
			},
			rpgme: {
				title: 'RPGme',
				tagline:
					'A character sheet for real life: your abilities, companions and quests, with the story behind each one. Fill in your own, or one for a friend to give away.'
			},
			epic: {
				title: 'EPiC',
				tagline:
					'Five to fifteen minutes of movement at home, with animated figures and no equipment to buy. Each session becomes a stripe in a rag rug.'
			},
			damp: {
				title: 'DaMP',
				tagline:
					'A meal planner that starts from what a body needs, then lets your values choose: climate, cost, time and season. You cook only on the evenings you want to.'
			},
			tito: {
				title: 'TiTo Time Tracker',
				tagline:
					'A private time tracker with no account. Press the clock, and see where the hours went.'
			},
			conceptexplorer: {
				title: 'ConceptExplorer',
				tagline:
					'An interactive web app designed to help explore and understand complex ideas.'
			},
   mycel: {
       title: 'Mycel',
       tagline: 'A coordination substrate for living communities. See who\'s around, what they offer, what they need — then go meet in person.'
   },
			adit: {
				title: 'ADIT (Audio-based Digital Information Transfer)',
				description:
					'A protocol for sending short data sequences as high-frequency sounds between mobile devices. Developed in Matlab and Java. The project was stalled as the sound remained audible.'
			},
			mutiny: {
				title: '🏴‍☠️ Mutiny',
				description:
					'An AutoHotKey overlay for Spotify from the early 2000s. It auto-muted commercials, fetched lyrics, and downloaded guitar tabs for the currently playing song.'
			},
   titoDetail: {
				meta: {
					title: 'TiTo Time Tracker | Björn Kenneth Holmström',
					description:
						'A private time tracker that runs in the browser. Press the clock, and see where the hours went. No account, works offline, in seven languages.'
				},
				download: 'Download TiTo 2.0.0 (ZIP file)',
				screenshots: {
					time: 'TiTo with the timer running: the clock on the left, then the projects and the entries of the chosen project.',
					overview: 'The overview in dark mode, with time per project and when during the week it was used.'
				},
				features: {
					title: 'What it does',
					items: [
						['Timer', 'Press the clock to start and stop. It keeps counting even if you close the page or the computer.'],
						['Projects', 'With colours, in the order you like, each with its own time goal per day, week or month.'],
						['Entries', 'Add time by hand, change times and descriptions directly in the list, and undo what went wrong.'],
						['Overview', 'See how the time was shared between projects, and when during the day it was used.'],
						['Reports', 'By day, week or month, saved as CSV or Markdown, or printed and saved as PDF.'],
						['Languages', 'English, Spanish, Swedish, Basque, French, German and Japanese.'],
						['Private', 'Everything is saved in your own browser and sent nowhere. There are no accounts and no tracking.']
					]
				},
				news: {
					title: 'New in version 2',
					intro:
						'TiTo was rebuilt from the ground up in December 2026. The clock from the logo is now the start button: its hands spell T, i, T, and they show the time while the timer runs.',
					items: [
						'A running timer is no longer lost when the page is reloaded or closed.',
						'Time that goes past midnight is shared between the days. Before, it was counted in full on both.',
						'Monthly and weekly reports no longer leave out a month or the last week, which could happen with some dates. If an old report matters to you, make it again.',
						'Charts and PDF work without a connection, and the exported file now includes time goals.',
						'A new look, and room for phones.'
					],
					changelog: 'All changes'
				},
				upgrade: {
					title: 'If you already use TiTo',
					text: 'In the web version, your projects and entries are still there when you open the new one. If you use a downloaded copy, export your data from the old copy first, then import the file in the new one. Exported files from every earlier version can be imported.'
				},
				installation: {
					title: 'Use it from your own computer',
					text: 'TiTo works in the browser without any installation. If you would rather have your own copy:',
					steps: [
						'Download the ZIP file and extract it where you want to keep it.',
						'Open the TiTo folder and double-click index.html.',
						'Bookmark the page, so that it is easy to find again.'
					],
					note: 'The web version and your own copy keep separate data. Export and import moves it between them. Export a copy now and then in any case: if the browser is cleared, the data is gone.'
				},
				contributing: {
					title: 'Contributing',
					text: 'Suggestions and reports of mistakes are welcome through the {contactLink} or on {githubLink}. Version 2 has been tested in Chromium but not yet in Firefox or Safari, so word from there is especially useful. If you would like to support the project, you can {donateLink} (please write TiTo in the message).',
					contact: 'contact page',
					donate: 'donate here'
				},
				license: {
					title: 'Licence',
					text: 'TiTo is free for non-commercial use, and the source code is open to read and change under the same terms. The LICENSE file has the details.'
				},
				acknowledgments: {
					title: 'Acknowledgments',
					text: 'Built with the help of Claude, an AI assistant made by Anthropic. The typeface is Jost.'
				}
			},
   // --- Placeholder for ConceptExplorer (EN) ---
conceptexplorerDetail: {
				meta: {
					title: 'ConceptExplorer | Björn Kenneth Holmström',
					description:
						'An interactive web app to explore complex ideas, from philosophy to politics, in a balanced and engaging way.'
				},
				visitGithub: 'Explore the Code on GitHub',
				why: {
					title: 'Why ConceptExplorer?',
					body: 'Every concept, from Democracy to Quantum Theory, carries both opportunities and challenges. Rather than taking rigid stances, ConceptExplorer presents ideas in a balanced way, highlighting both their positive aspects and potential pitfalls. This approach encourages critical thinking and deeper understanding of the ideas that shape our world.'
				},
				features: {
					title: 'Key Features',
					libraryTitle: 'Rich Concept Library',
					libraryBody:
						'Spans multiple domains: political ideologies, philosophical movements, scientific theories, cultural movements, economic theories, and more. Each concept is presented with its historical context, core principles, and connections to other ideas.',
					interactiveTitle: 'Interactive Exploration',
					interactiveBody:
						'Goes beyond traditional encyclopedic presentations by offering intuitive navigation, multi-faceted filtering, dynamic search, and expandable concept cards with detailed information.',
					gamifiedTitle: 'Learning Through Play',
					gamifiedBody:
						'Includes interactive games to reinforce learning, such as "Guess the Concept" to test your understanding through description-based challenges. More games are planned for the future.',
					responsiveTitle: 'Modern, Responsive Design',
					responsiveBody:
						'Built with the latest web technologies for a clean, intuitive interface that works on any device, with smooth transitions and efficient use of screen space.'
				},
				technical: {
					title: 'Technical Implementation',
					body: 'ConceptExplorer leverages modern web technologies to deliver a smooth, responsive experience. It is built with Svelte 5 and TypeScript, styled with TailwindCSS, and enhanced with Lucide icons for clear visual communication.'
				},
				vision: {
					title: 'Vision and Future',
					body: 'ConceptExplorer is more than just a reference tool – it’s a platform for intellectual exploration. Future plans may include expanding the concept library with community contributions, adding more interactive learning games, and developing personalized learning paths.'
				},
				contributing: {
					title: 'Join the Journey',
					body: 'This is an open-source project, and contributions are welcome, from adding new concepts to fixing bugs or enhancing the UI. Your input can help make this tool even more valuable for learners worldwide. Feel free to {contactLink} for collaboration.'
				}
			}
		}
	},
	sv: {
		apps: {
			meta: {
				title: 'Appar | Björn Kenneth Holmström',
				description: 'En samling spel, webbappar och verktyg med öppen källkod.'
			},
			hero: {
				title: 'Appar och verktyg',
				subtitle: 'En samling spel, webbapplikationer och kodexperiment.'
			},
			activeTitle: 'Aktiva projekt',
			archiveTitle: 'Arkiverade experiment',
			learnMore: 'Läs mer',
			visitOnline: 'Testa online',
   play: 'Spela',
			viewOnGithub: 'Visa på GitHub',
			downloadZip: 'Ladda ner ZIP',

			// --- App Cards ---
   theward: {
     title: 'The Ward',
     tagline: 'Ett pussel om sjukhusdrift i två linser: institutionerna som ser ut som rent slöseri på instrumentpanelen är de som dämpar krisen den inte kan se komma. Bygg dem innan du vet varför. Du kommer förmodligen att förlora några gånger innan det klickar.'
   },
   threelenses: {
     title: 'Tre linser',
     tagline: 'Ett kontrollrumspussel som spelas genom tre oförenliga linser på en enda dold kris — var och en uppfattar olika saker och kan bara agera på sitt eget språk. Överlev en kollaps som instrumentpanelen inte kan se komma.'
   },
   threetickers: {
     title: 'Tre mätare',
     tagline: 'Ett instrumentpussel på 60 sekunder: tre till synes oberoende mätvärden, men en enda dold sensor. En spelbar demonstration av varför redundanta observatörer kan svika samtidigt.'
   },
   echo: {
     title: 'ECHO',
     tagline: 'Ett instrument som mäter om observatörerna du förlitar dig på — AI-modeller, experter, indikatorer — verkligen är oberoende, eller bara ekar varandra.'
   },
			solvarv: {
				title: 'Solvarv',
				tagline:
					'Året som ett hjul: dagsljuset där du bor, månen och det som kommer tillbaka varje år. Vrid visaren till vilken dag du vill, lägg till dina egna dagar och skriv ut det som affisch.'
			},
			sammaroster: {
				title: 'Samma röster',
				tagline:
					'Tjugofem grannar har röstat om vad gården ska bli. Räkna samma röster på sex olika sätt och se hur vinnaren ändras.'
			},
			rpgme: {
				title: 'RPGme',
				tagline:
					'Ett rollformulär för verkliga livet: dina förmågor, följeslagare och uppdrag, med berättelsen bakom. Fyll i ditt eget, eller ett åt en vän att ge bort.'
			},
			epic: {
				title: 'EPiC',
				tagline:
					'Fem till femton minuters rörelse hemma, med animerade figurer och utan att köpa någon utrustning. Varje pass blir en rand i en trasmatta.'
			},
			damp: {
				title: 'DaMP',
				tagline:
					'En matplanerare som utgår från vad kroppen behöver och sedan låter dina värderingar välja: klimat, kostnad, tid och säsong. Du lagar mat bara de kvällar du vill.'
			},
			tito: {
				title: 'TiTo Time Tracker',
				tagline: 'En privat tidtagare utan konto. Tryck på klockan och se vart timmarna tog vägen.'
			},
			conceptexplorer: {
				title: 'ConceptExplorer',
				tagline:
					'En interaktiv webbapp designad för att hjälpa till att utforska och förstå komplexa idéer.'
			},
   mycel: {
       title: 'Mycel',
       tagline: 'Ett koordineringssubstrat för levande samhällen. Se vilka som finns i närheten, vad de erbjuder, vad de behöver — och träffas sedan på riktigt.'
   },
			adit: {
				title: 'ADIT (Audio-based Digital Information Transfer)',
				description:
					'Ett protokoll för att skicka korta datasekvenser som högfrekvent ljud mellan mobila enheter. Utvecklat i Matlab och Java. Projektet pausades då ljudet förblev hörbart.'
			},
			mutiny: {
				title: '🏴‍☠️ Mutiny',
				description:
					'Ett AutoHotKey-overlay för Spotify från tidigt 2000-tal. Det tystade automatiskt reklam, hämtade låttexter och gitarrtabulatur för låten som spelades.'
			},
			titoDetail: {
				meta: {
					title: 'TiTo Time Tracker | Björn Kenneth Holmström',
					description:
						'En privat tidtagare som körs i webbläsaren. Tryck på klockan och se vart timmarna tog vägen. Inget konto, fungerar utan uppkoppling, på sju språk.'
				},
				download: 'Ladda ner TiTo 2.0.0 (ZIP-fil)',
				screenshots: {
					time: 'TiTo med timern igång: klockan till vänster, sedan projekten och tidsposterna för det valda projektet.',
					overview: 'Översikten i mörkt läge, med tid per projekt och när under veckan den användes.'
				},
				features: {
					title: 'Vad det gör',
					items: [
						['Timer', 'Tryck på klockan för att starta och stoppa. Den fortsätter att räkna även om du stänger sidan eller datorn.'],
						['Projekt', 'Med färger, i den ordning du vill, och vart och ett med eget tidsmål per dag, vecka eller månad.'],
						['Tidsposter', 'Lägg till tid för hand, ändra tider och beskrivningar direkt i listan, och ångra det som blev fel.'],
						['Översikt', 'Se hur tiden fördelades mellan projekten och när på dagen den användes.'],
						['Rapporter', 'Per dag, vecka eller månad, sparade som CSV eller Markdown, eller utskrivna och sparade som PDF.'],
						['Språk', 'Svenska, engelska, spanska, baskiska, franska, tyska och japanska.'],
						['Privat', 'Allt sparas i din egen webbläsare och skickas ingenstans. Det finns inga konton och ingen spårning.']
					]
				},
				news: {
					title: 'Nytt i version 2',
					intro:
						'TiTo byggdes om från grunden i december 2026. Klockan i logotypen är nu startknappen: visarna stavar T, i, T, och de visar tiden medan timern går.',
					items: [
						'En timer som är igång försvinner inte längre när sidan laddas om eller stängs.',
						'Tid som går över midnatt delas mellan dagarna. Tidigare räknades den fullt ut på båda.',
						'Månads- och veckorapporter hoppar inte längre över en månad eller den sista veckan, vilket kunde hända med vissa datum. Är en gammal rapport viktig för dig, gör om den.',
						'Diagram och PDF fungerar utan uppkoppling, och den exporterade filen har nu med tidsmålen.',
						'Nytt utseende, som också får plats på en telefon.'
					],
					changelog: 'Alla ändringar'
				},
				upgrade: {
					title: 'Om du redan använder TiTo',
					text: 'I webbversionen finns dina projekt och tidsposter kvar när du öppnar den nya. Använder du en nedladdad kopia exporterar du först dina data från den gamla och importerar sedan filen i den nya. Exporterade filer från alla tidigare versioner går att importera.'
				},
				installation: {
					title: 'Använd det från din egen dator',
					text: 'TiTo fungerar i webbläsaren utan installation. Vill du hellre ha en egen kopia:',
					steps: [
						'Ladda ner ZIP-filen och packa upp den där du vill ha den.',
						'Öppna mappen TiTo och dubbelklicka på index.html.',
						'Gör ett bokmärke av sidan, så att den är lätt att hitta igen.'
					],
					note: 'Webbversionen och din egen kopia har var sina data. Med export och import flyttar du mellan dem. Exportera hur som helst en kopia ibland: rensas webbläsaren försvinner allt.'
				},
				contributing: {
					title: 'Bidra',
					text: 'Förslag och felrapporter är välkomna via {contactLink} eller på {githubLink}. Version 2 är testad i Chromium men ännu inte i Firefox eller Safari, så hör gärna av dig om hur det går där. Vill du stödja projektet kan du {donateLink} (skriv gärna TiTo i meddelandet).',
					contact: 'kontaktsidan',
					donate: 'donera här'
				},
				license: {
					title: 'Licens',
					text: 'TiTo är fritt att använda icke-kommersiellt, och källkoden får läsas och ändras på samma villkor. Detaljerna står i filen LICENSE.'
				},
				acknowledgments: {
					title: 'Tack',
					text: 'Byggt med hjälp av Claude, en AI-assistent från Anthropic. Typsnittet heter Jost.'
				}
			},
			conceptexplorerDetail: {
				meta: {
					title: 'ConceptExplorer | Björn Kenneth Holmström',
					description:
						'En interaktiv webbapp för att utforska komplexa idéer, från filosofi till politik, på ett balanserat och engagerande sätt.'
				},
				visitGithub: 'Utforska koden på GitHub',
				why: {
					title: 'Varför ConceptExplorer?',
					body: 'Varje koncept, från Demokrati till Kvantteori, bär på både möjligheter och utmaningar. Istället för att ta rigida ställningstaganden presenterar ConceptExplorer idéer på ett balanserat sätt, och belyser både deras positiva aspekter och potentiella fallgropar. Detta tillvägagångssätt uppmuntrar till kritiskt tänkande och djupare förståelse för de idéer som formar vår värld.'
				},
				features: {
					title: 'Nyckelfunktioner',
					libraryTitle: 'Rikt Konceptbibliotek',
					libraryBody:
						'Spänner över flera domäner: politiska ideologier, filosofiska rörelser, vetenskapliga teorier, kulturella rörelser, ekonomiska teorier och mer. Varje koncept presenteras med sitt historiska sammanhang, kärnprinciper och kopplingar till andra idéer.',
					interactiveTitle: 'Interaktivt Utforskande',
					interactiveBody:
						'Går bortom traditionella encyklopediska presentationer genom att erbjuda intuitiv navigering, mångfacetterad filtrering, dynamisk sökning och expanderbara konceptkort med detaljerad information.',
					gamifiedTitle: 'Lärande Genom Lek',
					gamifiedBody:
						'Inkluderar interaktiva spel för att förstärka lärandet, som "Gissa Konceptet" för att testa din förståelse genom beskrivningsbaserade utmaningar. Fler spel planeras för framtiden.',
					responsiveTitle: 'Modern, Responsiv Design',
					responsiveBody:
						'Byggd med de senaste webbteknologierna för ett rent, intuitivt gränssnitt som fungerar på alla enheter, med smidiga övergångar och effektiv användning av skärmutrymme.'
				},
				technical: {
					title: 'Teknisk Implementation',
					body: 'ConceptExplorer utnyttjar moderna webbteknologier för att leverera en smidig, responsiv upplevelse. Den är byggd med Svelte 5 och TypeScript, stylad med TailwindCSS och förbättrad med Lucide-ikoner för tydlig visuell kommunikation.'
				},
				vision: {
					title: 'Vision och Framtid',
					body: 'ConceptExplorer är mer än bara ett referensverktyg – det är en plattform för intellektuellt utforskande. Framtida planer kan inkludera att expandera konceptbiblioteket med bidrag från gemenskapen, lägga till fler interaktiva lärandespel och utveckla personliga lärandevägar.'
				},
				contributing: {
					title: 'Delta i Resan',
					body: 'Detta är ett projekt med öppen källkod, och bidrag är välkomna, från att lägga till nya koncept till att fixa buggar eller förbättra gränssnittet. Din input kan hjälpa till att göra detta verktyg ännu mer värdefullt för lärare över hela världen. {contactLink} gärna för samarbete.'
				}
			}
		}
	}
};
