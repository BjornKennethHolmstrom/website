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
					'A simple, efficient web application for tracking time spent on various projects.'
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
       description: 'A simple, efficient web application for tracking time spent on various projects. Free, open source, and works offline.'
     },
     download: 'Download TiTo 1.11.0 (ZIP file)',
     features: {
       title: 'Features',
       coreUi: 'Core User Experience',
       coreTracking: 'Core Time Tracking',
       management: 'Time Entry Management',
       reporting: 'Reporting & Visualization',
       technical: 'Technical & Functional'
     },
     updates: {
       title: 'Latest Updates',
       v1110: 'Fixed time ranges for reports. Added daily report.',
       v1100: 'Added time goals.',
       v1090: 'Removed unnecessary pause function. Customized timer button to dark/light mode.',
       v1082: 'Made time entries follow local timezone.',
       v1081: 'Added dark mode. Added support for French, German and Japanese. Added icon.'
     },
     planned: 'Planned Features',
     issues: 'Known Issues',
     installation: {
       title: 'Installation & Usage',
       step1: 'Download the TiTo Time Tracker 1.11.0 ZIP file from the link below.',
       step2: 'Extract the contents of the ZIP file to a location on your computer.',
       step3: 'Open the extracted folder and locate the index.html file.',
       step4: 'Double-click index.html to open it in your default web browser.',
       bookmarkTitle: 'Recommended: Create a Bookmark',
       bookmarkText: 'For quick and easy access to TiTo Time Tracker, create a bookmark in your web browser (typically by pressing Ctrl+D or Cmd+D, or by clicking the star icon in the address bar). Move the bookmark to your bookmarks bar for one-click access. This lets you open the time tracker quickly when you need it, enhancing your productivity.'
     },
     contributing: {
       title: 'Contributing',
       text: 'Feel free to suggest features via my {contactLink}. If you would like to support the project, you can {donateLink} (please write TiTo in the donation message).'
     },
     license: {
       title: 'License',
       text: 'TiTo is released under a custom license. For more information, see the LICENSE file included in the download or repo.'
     },
     acknowledgments: {
       title: 'Acknowledgments',
       text: 'Built with the help of Claude 3.5 & 4 Sonnet, an AI assistant created by Anthropic.'
     },
     screenshots: 'Screenshots'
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
				tagline: 'En enkel och effektiv webbapplikation för att spåra tid spenderad på olika projekt.'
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
						'En enkel och effektiv webbapplikation för att spåra tid spenderad på olika projekt. Gratis, öppen källkod och fungerar offline.'
				},
				download: 'Ladda ner TiTo 1.11.0 (ZIP-fil)',
				features: {
					title: 'Funktioner',
					coreUi: 'Kärnanvändarupplevelse',
					coreTracking: 'Grundläggande Tidsspårning',
					management: 'Hantering av Tidsposter',
					reporting: 'Rapportering och Visualisering',
					technical: 'Tekniskt och Funktionellt'
				},
				updates: {
					title: 'Senaste Uppdateringar',
					v1110: 'Fixade tidsintervall för rapporter. Lade till dagsrapport.',
					v1100: 'Lade till tidsmål.',
					v1090: 'Tog bort onödig pausfunktion. Anpassade timer-knapp till mörkt/ljust läge.',
					v1082: 'Gjorde så att tidsposter följer lokal tidszon.',
					v1081:
						'Lade till mörkt läge. Lade till stöd för franska, tyska och japanska. Lade till ikon.'
				},
				planned: 'Planerade Funktioner',
				issues: 'Kända Problem',
				installation: {
					title: 'Installation och Användning',
					step1: 'Ladda ner TiTo Time Tracker 1.11.0 ZIP-filen från länken nedan.',
					step2: 'Extrahera innehållet i ZIP-filen till en plats på din dator.',
					step3: 'Öppna den extraherade mappen och hitta filen index.html.',
					step4: 'Dubbelklicka på index.html för att öppna den i din standardwebbläsare.',
					bookmarkTitle: 'Rekommenderat: Skapa ett Bokmärke',
					bookmarkText:
						'För snabb och enkel åtkomst till TiTo Time Tracker, skapa ett bokmärke i din webbläsare (vanligtvis genom att trycka Ctrl+D eller Cmd+D, eller genom att klicka på stjärnikonen i adressfältet). Flytta bokmärket till ditt bokmärkesfält för åtkomst med ett klick. Detta låter dig öppna tidspåraren snabbt när du behöver den, vilket förbättrar din produktivitet.'
				},
				contributing: {
					title: 'Bidra',
					text: 'Föreslå gärna funktioner via min {contactLink}. Om du vill stödja projektet kan du {donateLink} (skriv gärna TiTo i donationsmeddelandet).'
				},
				license: {
					title: 'Licens',
					text: 'TiTo släpps under en anpassad licens. För mer information, se LICENS-filen som ingår i nedladdningen eller repot.'
				},
				acknowledgments: {
					title: 'Tack',
					text: 'Byggd med hjälp av Claude 3.5 & 4 Sonnet, en AI-assistent skapad av Anthropic.'
				},
				screenshots: 'Skärmdumpar'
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
