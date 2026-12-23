# Del 3: simuleringen

## Scenariodesign

Simulatorn modellerar en rumsligt fördelad förnybar resurs – ett representativt fiskevatten, en skog eller en akvifär – bestående av tolv resursområden med logistisk tillväxtdynamik och nästa-granne-diffusion. Tjugo användargrupper utvinner från resursen över 360 tidsteg som representerar trettio år. Alla arkitekturer står inför identiska initiala förhållanden, identisk resursdynamik och identiska störningsmiljöer. Arkitekturerna skiljer sig både i vad de beskrivs se och i hur mycket deras regler låter användarna ta. Den första versionen av artikeln tillskrev det förra alla skillnader.

**Resursdynamik.** Varje område utvecklas enligt logistisk tillväxt:

$$dR/dt = r \cdot R \cdot (1 - R/K) - E(t)$$

Där $r = 0.08$ är den inneboende tillväxthastigheten, $K$ är bärkraften (tidsvarierande) och $E(t)$ är utvinningen vid tiden $t$. Områdena är kopplade genom diffusion med hastigheten $\beta = 0.02$, vilket representerar resursrörelse mellan intilliggande rumsliga områden.

**Flerskaliga störningar.** Bärkraften varierar över tre samtidiga störningsband: snabba månatliga stokastiska chocker ($\sigma = 3.0$), en medellång säsongscykel (amplitud $\pm 8$, period 12 månader) och en långsam cykel (amplitud 20 enheter, period 240 månader). Den långsamma komponenten sänker bärkraften till 80 efter fem år, höjer den till 120 efter femton och sänker den till 80 igen efter tjugofem. Den första versionen beskrev den som en nedgång på omkring 20 % under simuleringen, vilket den inte är.

**Kollapströskel.** Resursbestånd under 20% av bärkraften definieras som kollaps – en nivå från vilken logistisk dynamik ger extremt långsam återhämtning och som kan motsvara en tröskel för regimskifte i verkliga ekosystem.

## De fem arkitekturerna

Beskrivningarna nedan säger vad varje arkitektur är tänkt att representera. I koden ändrar antalet observationsdimensioner bara bruset i det observerade totala beståndet. Fördröjningarna, den rumsliga fördelningen, den sociala signalen och den långsamma signalen påverkar inget beslut. Det som skiljer är uttagsregeln:

| Arkitektur | Vad användarna tar på en månad | Genomsnittlig andel av beståndet |
|---|---|---|
| A — Öppen tillgång | Ungefär 2,3 enheter var (46 totalt), tills nästan inget är kvar | — |
| B — Statlig förvaltning | 30 % av det observerade beståndet, som delvis överskrids och delvis inte utnyttjas | 28 % |
| C — Marknadsmekanism | Ungefär 36 enheter totalt, mindre först när beståndet nästan är borta | — |
| D — Gemensamhetsförvaltning | 6,4 % av det observerade beståndet; den som tar för mycket får en sanktion | 5,6 % |
| E — Bioregional / urfolk | 8 % av det observerade beståndet, gånger en säsongsfaktor | 5,6 % |

Som bäst återskapar resursen ungefär 24 enheter i månaden, eller 4 % av ett halvfullt bestånd.

**Arkitektur A — Öppen tillgång.** Ingen styrmekanism. Varje användargrupp maximerar utvinningen baserat på lokal beståndssynlighet, utan samordning eller aggregerad signal. Representerar Hardins ursprungliga scenario – ren individuell optimering utan återkoppling.

**Arkitektur B — Statlig förvaltning.** En central regulator utfärdar årliga kvoter baserat på aggregerade beståndsundersökningar genomförda med 12 månaders fördröjning. Kvotsefterlevnaden är partiell (rigiditet 0.7), genomdrivandet är svagt (sanktionering 0.3) och observationssignalen är endimensionell: endast total aggregerad biomassa. Representerar standardsvaret post-Hardin – extern auktoritet med tvingande kapacitet men hög observationsfördröjning och låg dimensionalitet.

**Arkitektur C — Marknadsmekanism.** Utvinningen reagerar på en prissignal som fungerar som en proxy för knapphet. Prissignalen har 3 månaders fördröjning (kvartalsmarknader) och är endimensionell – den aggregerar all information om resurstillståndet i ett enda nummer. Representerar privatiserings-/marknadsalternativet till statlig reglering.

**Arkitektur D — Gemensamhetsförvaltning (Community commons).** Lokal styrning i Ostroms stil med månatlig övervakning, flerdimensionell observation (beståndsnivå, rumslig fördelning över områden, sociala trycksignaler från andra samhällsmedlemmar), graderade sanktioner för regelöverträdelser och starka gränsregler. Observationsdimensionalitet = 3. Representerar de självstyrande allmänningar som Ostrom dokumenterade empiriskt och vars överlägsna prestanda konventionell teori förutsade inte kunde existera.

**Arkitektur E — Bioregional / urfolk.** Utökar Arkitektur D med tillgång till hela observationsspektrumet: säsongsmässiga fenologiska indikatorer, signaler om arters samexistens, proxys för mark- och vattenkvalitet och – kritiskt – den långsamma ekologiska signalen som återspeglar den långsiktiga trenden för bärkraft. Observationsdimensionalitet = 6. Kontinuerlig relationell övervakning, starkt socialt ansvarsutkrävande (sanktionering 0.9) och styrningsregler anpassade till säsongsdynamiken. Representerar de styrningsegenskaper som är gemensamma för urfolks system med långsiktig ekologisk inbäddning i deras förvaltade territorium.

## Simuleringsresultat

![Simuleringsutdata: fyra rader med paneler. Översta raden: resursbeståndstrajektorier för alla fem arkitekturer över 30 år. Mitten till vänster: diagram över erforderlig variationstäckning som visar vilka arkitekturer som observerar vilka störningsfrekvensband. Mitten till höger: extraktionsojämlikhet (Gini-koefficient) över tid. Nederst till vänster: långsam variabelspårning — 24-månaders rullande medelvärde av beståndet som representation för trenddetektering. Nederst till höger: sammanfattande stapeldiagram över medelbestånd, kollapsrisk och extraktionsojämlikhet.](/working-papers/images/requisite-variety-and-the-commons/ggf-simulator-v6.png)

*Figur 1: Den publicerade simuleringens resultat, en körning med slumpfrö 42. Översta panelen: arkitekturerna A, B och C kollapsar under de första åren; D och E behåller ett bestånd över eller nära 20 % av K. Panelerna om variationstäckning och spårning av långsamma variabler visar hur arkitekturerna beskrevs, inte något som simuleringen prövar: den långsamma signalen används inte i något beslut. Den publicerade skillnaden mellan D och E i figuren beror på slumpen (se nedan).*

## Vad de publicerade reglerna visar

| Arkitektur | Medelbestånd, publicerat | Kollaps, publicerat | Medelbestånd, 100 körningar | Kollaps, 100 körningar (5–95 %) |
|---|---|---|---|---|
| A — Öppen tillgång | 4,2 % | 93,6 % | 4,4 % | 93,2 % (92–94 %) |
| B — Statlig förvaltning | 3,7 % | 98,9 % | 3,5 % | 98,9 % (99–99 %) |
| C — Marknadsmekanism | 9,6 % | 86,4 % | 9,1 % | 86,8 % (84–89 %) |
| D — Gemensamhetsförvaltning | 27,2 % | 30,3 % | 30,7 % | 8,0 % (0–28 %) |
| E — Bioregional / urfolk | 31,1 % | 3,6 % | 31,0 % | 6,7 % (0–23 %) |

Kollaps är andelen månader då beståndet ligger under 20 % av bärkraften.

**Den tillåtna andelen förklarar rangordningen.** Arkitektur B klarar sig sämst eftersom dess regel tillåter ett uttag som är flera gånger större än vad resursen kan återskapa. När staten får gemenskapens andel är den i kollaps 28 % av månaderna i stället för 99 %. (Den skillnad som återstår mot gemenskapen kommer av sanktionerna, som håller dess faktiska uttag på 5,6 % av beståndet, mot 6,0 % för staten.) När gemenskapen får statens andel är den i kollaps 99 % av månaderna. Den fördröjning på tolv månader som den första versionen angav som mekanism beräknas i koden men används aldrig: med 0, 12 eller 120 månaders fördröjning blir resultaten identiska.

**Det publicerade steget från D till E var slump.** Över 100 körningar med olika slumpmässiga störningar klarar sig gemenskapen och den bioregionala arkitekturen lika bra. Båda tar i genomsnitt 5,6 % av beståndet i månaden.

**Sanktioner har betydelse.** Utan sanktioner ökar gemenskapens andel månader i kollaps från 8 % till 49 %. Den första versionen hävdade att merparten av gemenskapens fördel skulle kvarstå utan dem.

**Siffrorna för ojämlikhet är indata.** De publicerade Gini-koefficienterna (från 0,018 till 0,096) följer av hur mycket slumpmässig variation varje uttagsregel fick. De är inte ett resultat av bättre observation, och påståendet att jämlikhet och hållbarhet samproducerades har dragits tillbaka.

## Samma regel, olika information

För att pröva vad information bidrar med måste alla följa samma regel. I jämförelsen nedan är resursen oförändrad, och tre saker varierar: hur gammal informationen är, om varje plats ses för sig eller bara genomsnittet, och om den långsamma förändringen i bärkraft är känd. Den *försiktiga regeln* tar det som resursen kan återskapa när den är som mest produktiv, och mindre när beståndet ser ut att ligga under halva bärkraften.

![Två paneler med liggande staplar som visar andelen månader i kollaps. Till vänster: de publicerade reglerna. Öppen tillgång 93, staten 99, gemenskapen 7, bioregional 7, staten med gemenskapens andel 28, samma med 12 månader gammal information 46, gemenskapen med statens andel 99. Till höger: en regel för alla. En fast andel på 6,4 procent ger 50 och 53 med en respektive tolv månader gammal information. En fast andel på 4 procent ger 0 och 0, och 51 med 60 månader gammal information. Den försiktiga regeln ger 0 i alla fall utom med 60 månader gammal information, 48.](/working-papers/images/requisite-variety-and-the-commons/paper_iv_corrected_comparison.png)

*Figur 2: Den rättade jämförelsen (figurens text är på engelska). Andel månader i kollaps, genomsnitt av 500 körningar med olika slumpmässiga störningar.*

| Regel och information | Medelbestånd | Kollaps | Uttag per månad |
|---|---|---|---|
| Fast andel 6,4 %, 1 månad gammal | 22,5 % | 50,0 % | 16,4 |
| Fast andel 6,4 %, 12 månader gammal | 19,9 % | 53,2 % | 16,1 |
| Fast andel 4 %, 1 månad gammal | 50,3 % | 0,0 % | 23,0 |
| Fast andel 4 %, 12 månader gammal | 48,6 % | 0,1 % | 22,9 |
| Fast andel 4 %, 60 månader gammal | 32,2 % | 51,0 % | 16,6 |
| Försiktig regel, 1 månad gammal, bara genomsnittet | 52,6 % | 0,0 % | 22,9 |
| Försiktig regel, 12 månader gammal, bara genomsnittet | 52,1 % | 0,0 % | 22,8 |
| Försiktig regel, 60 månader gammal, bara genomsnittet | 34,1 % | 47,8 % | 15,9 |
| Försiktig regel, varje plats ses | 53,1 % | 0,0 % | 22,9 |
| Försiktig regel, långsam signal känd | 51,5 % | 0,0 % | 23,0 |

**Försiktigheten kommer först.** En regel som tar 4 % av beståndet i stället för 6,4 % gör slut på kollapserna och ger ett större uttag: 23 enheter i månaden i stället för 16.

**Fördröjning har betydelse när den är lång eller när marginalen är liten.** Med gemenskapens publicerade andel höjer en årsgammal siffra statens kollaps från 28 % till 46 % av månaderna. Med en försiktig regel gör ett år ingen skillnad. Det gör fem år, vilken regeln än är.

**Rumslig detalj och den långsamma signalen gör ingen skillnad här.** Det är ett påstående om modellen, inte om verkliga allmänningar. Alla tolv platser i modellen är likadana, så det tillför lite att se var och en av dem. Den långsamma förändringen är liten och går tillbaka, så en försiktig regel klarar den utan att känna till den. En modell som skulle kunna visa deras värde behöver platser som skiljer sig åt, förändringar som inte går tillbaka och trösklar bortom vilka en plats inte återhämtar sig.
