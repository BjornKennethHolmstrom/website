# Del IV — Simulering: Den legitimitetsdrivna regulatorn

Det formella ramverket i Del II modellerar legitimitet som ett emergent kopplingstillstånd L(t) som modulerar både aktuering och observation, och som utvecklas under sin egen dynamik som svar på leverans, transparens och svek. Del III spårar de resulterande felsätten — prestanda–legitimitetsspiralen, transparensfällan, högundertryckningssprödhet, hysteres och smitta — genom deras strukturella logik. Detta avsnitt underkastar en del av denna dynamik kontrollerad simulering och frågar när den uppstår, med alla andra arkitektoniska primitiver hållna vid ideala värden.

Simuleringen är inte en kalibrering mot något specifikt verkligt system. Den är ett existensbevis: den visar att fällan och kollapsen av lånad legitimitet kan genereras av en liten uppsättning antaganden om hur legitimitet svarar på prestanda och transparens, och under vilka villkor. Parametrarna är valda för att synliggöra mekanismerna. Koden är öppen källkod, med fixerade frön för replikerbarhet, Monte Carlo-fördelningar över 100 frön, och parametersvep. Avsnitt 4.3 skrevs om i december 2026, när resultaten kontrollerades mot koden.

## 4.1 Modellspecifikation

Den simulerade världen består av ett styrsystem som kontrollerar en tvådimensionell tillståndsvektor **x**(t) = [x₁(t), x₂(t)]ᵀ, som för konkretionens skull representerar två policyrelevanta dimensioner såsom ekonomisk produktion och miljökvalitet, eller tjänsteleverans och fiskal balans. Den sanna dynamiken är linjär och tidsinvariant:

**x**(t+1) = **A**·**x**(t) + **B**_eff(t)·**u**(t) + **w**(t)

där **A** = 1,05·**I**₂ i de publicerade figurerna: tillståndet driver bort från noll (målet) med 5 % per steg när ingen styr det. Den första versionen av pappret angav 0,95, ett tillstånd som återgår av sig självt. Båda jämförs i Avsnitt 4.3. Vidare är **w**(t) ~ 𝒩(**0**, 0,01·**I**₂) processbrus, och **B**_eff(t) är den effektiva aktueringsmatrisen:

**B**_eff(t) = L_B(t) · **B**

med **B** = **I**₂ som representerar den designade aktiveringskapaciteten. När L_B = 1 har regulatorn full auktoritet; när L_B = 0,5 förloras hälften av dess styrsignal.

Regulatorn observerar systemet genom en brusig mätkanal:

**y**(t) = **x**(t) + **v**(t), **v**(t) ~ 𝒩(**0**, **V**(t))

där mätbrusets kovarians är **V**(t) = **V**₀ / L_C(t), med **V**₀ = 0,05·**I**₂. När L_C = 1 är mätbruset vid sitt designade minimum. När L_C faller stiger bruset; när L_C → 0 är observationskanalen förstörd.

Regulatorn tillämpar proportionell tillståndsåterkoppling baserat på sin optimala skattning **x̂**(t). Skattningen produceras av ett Kalmanfilter, såsom beskrivs i Avsnitt 2.3. Styrlagen är:

**u**(t) = −**K**·**x̂**(t)

där **K** är den linjärkvadratiska regulatorförstärkningen (LQR) beräknad för det nominella systemet (**A**, **B**, **Q** = **I**, **R** = 0,1·**I**), vilket ger **K** ≈ 0,96·**I**₂ för **A** = 1,05·**I**₂ (0,87 för 0,95; den första versionen angav 0,75). Regulatorns mål är **x**_mål = **0**.

Regulatorn väljer också en transparensnivå T(t) ∈ [0,1] och en utlovad tillståndsbana **x**_utlovat(t). För enkelhetens skull håller simuleringen det utlovade tillståndet konstant vid **x**_utlovat = **0** (målet), så leveransgapet är helt enkelt det observerade kvadrerade felet ‖**x̂**(t)‖². I utvidgningar kan regulatorn justera sin utlovade bana för att hantera förväntningar.

**Legitimitetsdynamik.** Den sammansatta legitimiteten L(t) utvecklas enligt uppdateringsekvationen i Avsnitt 2.2, med hysteresasymmetrin från Avsnitt 2.4:

L(t+1) = clip( L(t) − α(t) · ‖**x**_rap(t)‖² + β · T(t) − γ · D(t) + δ, 0, 1 )

där:
- **x**_rap(t) är det *rapporterade* tillståndet — tillståndet såsom det uppfattas av den styrda befolkningen. När regulatorn är transparent (T hög), **x**_rap(t) = **x**(t), det sanna tillståndet. När regulatorn undertrycker transparens är **x**_rap(t) en filtrerad version av det sanna tillståndet, enligt beskrivning nedan.
- α(t) = α_nedgång om ‖**x**_rap(t)‖² > ‖**x**_rap(t−1)‖² (försämrad prestanda), och α_återhämtning annars, med α_nedgång = 0,12, α_återhämtning = 0,03 (en 4:1 asymmetri).
- β = 0,08 är transparenskänsligheten.
- γ är svekskänsligheten, satt till γ_byggd = 0,5 för scenarier med byggd legitimitet och γ_lånad = 3,0 för scenarier med lånad legitimitet.
- D(t) är indikatorn för avslöjat svek, aktiverad när den kumulativa dolda avvikelsen överskrider en tröskel.
- δ = 0,005 är en liten exogen drift.

**Mekanismen med delat tillstånd för transparensfällan.** För att modellera transparensfällan rent, särskiljer simuleringen mellan det sanna tillståndet **x**(t) och det rapporterade tillståndet **x**_rap(t). Regulatorn väljer en undertryckningsparameter λ ∈ [0,1]. När λ = 1 är det rapporterade tillståndet lika med det sanna tillståndet: full transparens. När λ < 1 är det rapporterade tillståndet en konvex kombination av det sanna tillståndet och en smickrande referens:

**x**_rap(t) = λ · **x**(t) + (1−λ) · **x**_utlovat(t)

Den styrda befolkningen uppdaterar L baserat på **x**_rap(t), inte **x**(t). Undertryckning upprätthåller således högre skenbar L på kort sikt. Emellertid integrerar en dold avvikelsevariabel E_svek(t) det kumulativa gapet mellan det sanna och det rapporterade tillståndet:

E_svek(t+1) = E_svek(t) + ‖**x**(t) − **x**_rap(t)‖²

Sannolikheten för avslöjande — händelsen att sveket blir offentligt synligt — modelleras som en hazard rate som ökar med E_svek:

P(avslöjande vid t) = 1 − exp( −h · E_svek(t) )

där h = 0,02 är hazardkoefficienten. När avslöjande inträffar sätts D(t) till 1 för det tidssteget och undertryckningsparametern λ tvingas till 1 därefter (regulatorn kan inte längre dölja). Sveksbestraffningen −γ · D(t) slår då mot legitimitetsuppdateringen med full kraft.

Denna mekanism med delat tillstånd operationaliserar Mätparadoxen från teknisk rapport VIII i legitimitetsdomänen: själva handlingen att undertrycka information för att skydda L bygger en dold skuld vars slutliga återbetalning är katastrofal.

**Initialvillkor och simuleringslängd.** Simuleringen körs under T = 300 tidssteg. Inkörningsperioden är 20 steg. Initial legitimitet sätts till L(0) = 0,7 för hög-legitimitets-scenarier och L(0) = 0,3 för låg-legitimitets-scenarier. Det initiala tillståndet är **x**(0) = **0** (på målet). Externa chocker introduceras som tillfälliga perturbationer av **x** för att testa systemets motståndskraft.

## 4.2 Scenarier

Fyra scenarier simuleras, motsvarande felsätten i Del III.

**Scenario 1: Hög-transparens, hög-legitimitets-jämvikt.** Regulatorn börjar med L(0) = 0,7 och upprätthåller full transparens (T = 1, λ = 1). Inget svek inträffar. Regulatorn eftersträvar målet med LQR-förstärkningen. En måttlig extern chock introduceras vid t = 50, som förskjuter **x** från origo. Scenariot demonstrerar att ett transparent system med hög L absorberar chocker effektivt: L förblir högt, tillståndet återgår till målet, och ingen fälla aktiveras.

**Scenario 2: Legitimitetsfällan.** Regulatorn börjar med L(0) = 0,7 och full transparens, men vid t = 50 förskjuter en stor extern chock **x** långt från målet. L faller till nära noll inom något steg. Det låga L försvagar aktiveringen och försämrar observationen. Med **A** = 1,05·**I**₂ växer tillståndet nu snabbare än regulatorn kan hålla emot, leveransgapet kvarstår och L stannar på noll i 99 % av körningarna. Med **A** = 0,95·**I**₂ tar samma chock också L till noll, men tillståndet läker, och L är tillbaka på 0,6 efter omkring 26 steg.

**Scenario 3: Återhämtning genom transparensintervention.** Regulatorn börjar med L(0) = 0,3. Vid t = 50 byter den till en strategi för att bygga upp legitimiteten igen: den halverar sin styrförstärkning och ökar transparensen till maximum (T = 1). Scenariot var tänkt att visa en långsam återhämtning ur en låg-L-attraktor, och det gör det inte. Utan en chock är L = 0,3 ingen fälla: L är tillbaka på 0,6 efter 4 steg med full öppenhet, och efter 20 till 23 steg med öppenheten 0,2, innan interventionen börjar. Vad scenariot visar är att öppenhet påskyndar återkomsten.

**Scenario 4: Lånad-legitimitet-kollaps.** Regulatorn börjar med måttlig legitimitet (L(0) = 0,55) men låg transparens (T = 0,2, λ = 0,3). Det rapporterade tillståndet **x**_rap(t) är väsentligt smickrande: den styrda befolkningen uppfattar utfallen som bättre än de är. Skenbar L förblir stabil eller avtar endast långsamt, medan det sanna tillståndet varierar med processbrus och regulatorns interventioner. Den dolda avvikelsen E_svek(t) växer. Vid en stokastisk utlösarpunkt avslöjas sveket. D(t) = 1, och sveksbestraffningen γ_lånad = 3,0 tillämpas. L faller till noll, medan en ärlig regulator med samma prestanda aldrig faller under omkring 0,56. Den delen av påståendet håller. Men fallet varar inte i modellen: L är tillbaka på 0,6 efter i median 9 steg, delvis för att modellen gör regulatorn helt öppen från avslöjandet, och andelen körningar som slutar i fällan är densamma som för den ärliga regulatorn (8 % och 9 %).

**Parametersvep.** Simuleringen varierar svekskänsligheten γ, den förväntade tiden före avslöjande, kvoten α_nedgång / α_återhämtning, det initiala L(0) tillsammans med transparensnivån T och, sedan rättelsen, hur snabbt själva problemet växer.

## 4.3 Resultat

*Detta avsnitt ersätter "Förväntade resultat och nyckelfigurer" i den första versionen. Alla figurer finns i Appendix B.7. Siffrorna nedan kommer från 400 körningar per fall om inget annat anges.*

**Fällan beror på om problem växer eller läker.** Efter en stor chock, med full öppenhet, är andelen körningar som slutar i fällan 0 % när 95 % eller 98 % av ett problem finns kvar efter varje steg, 76 % när problem varken läker eller växer, och 99 % när de växer med 2 % eller 5 % per steg. Tröskeln som härleds i Avsnitt 2.4 är liten: L* är 0,02 vid 2 % tillväxt och 0,05 vid 5 %. Den har betydelse eftersom en stor chock tar L under den.

**Där problem läker stänger öppenhet fällan.** Med **A** = 0,95·**I**₂ och ingen öppenhet alls fastnar varje körning efter en stor chock, eftersom inget bygger upp förtroendet igen. Med byggd legitimitet räcker en öppenhet på 0,15 till 0,2 för att stänga fällan. Med lånad legitimitet krävs omkring 0,3.

| Öppenhet T efter en stor chock | 0 | 0,1 | 0,2 | 0,3 eller mer |
|---|---|---|---|---|
| Problem läker, byggd legitimitet | 100 % | 14 % | 0 % | 0 % |
| Problem läker, lånad legitimitet | 100 % | 95 % | 6 % | 0 % |
| Problem växer, byggd legitimitet | 100 % | 100 % | 100 % | 99–100 % |

*Andel körningar som slutar i fällan.*

Detta stöder två av papprets centrala påståenden, i en smalare form än de först hade: transparens som standard skyddar mot fällan, och lånad legitimitet är skörare än byggd. Det visar också en gräns. Där problem växer räddar öppenhet inte en regulator vars legitimitet har fallit under tröskeln. Där väger förebyggande och hjälp utifrån tyngre.

**Asymmetrin skapar inte fällan.** När förtroende förloras och återvinns i samma takt fastnar ändå 96 % av körningarna om problem växer. Om de läker, och regulatorn är öppen, fastnar ingen ens när förtroende faller tio gånger snabbare än det stiger. Den första versionen hävdade motsatsen.

**Att dölja gör fallet djupare, inte längre.** Ett avslöjat svek tar L till noll, där ärlighet skulle ha hållit det över omkring 0,56. Djupet beror på γ: det lägsta L är omkring 0,4 till 0,5 för γ = 0,5, och noll från γ = 3. Det beror inte tydligt på hur länge undertryckningen varade.

**Vad simuleringen inte visar.** Den visar inte någon varaktig misstro efter en kris eller en skandal, inte något låg-L-tillstånd som håller sig självt vid liv utan en chock, och inte att denna dynamik hör till varje system där legitimitet kopplar samman aktivering och observation. I en separat agentbaserad modell som anpassats till svenska data, [Institutional Coupling Lab](https://bjornkennethholmstrom.github.io/coupling-lab/), kom förtroendet i samhället som helhet också tillbaka efter en skandal, medan den misstro som enskilda människor bar med sig bestod.

Simuleringen förutsäger inte utfall för något verkligt styrsystem. Dess bidrag är att säga var man ska leta efter fällan: i problem som växer när de inte styrs, och i institutioner som har stängt de kanaler genom vilka förtroendet kunde komma tillbaka.
