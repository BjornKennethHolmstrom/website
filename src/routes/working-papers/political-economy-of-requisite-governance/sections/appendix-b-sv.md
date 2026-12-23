# Appendix B: En minimal modell av förbikopplingsfällans dynamik

Detta appendix presenterar det formella dynamiska system som ligger till grund för Simulering A (avsnitt 6.1). Det specificerar ekvationerna, identifierar systemets fixpunkter, analyserar deras stabilitet och härleder det villkor under vilket en solnedgångskopplad förbikoppling undkommer den lågprestations‑attraktor som fångar en permanent förbikoppling.

## B.1 Tillståndsvariabler och parametrar

Systemet har två tillståndsvariabler som utvecklas i diskret tid:

- *D*(*t*) ∈ [0, 1]: dysfunktionen hos den oreformerade grunden, där 0 representerar full funktionalitet och 1 representerar totalt haveri.
- *B*(*t*) ∈ [0, *B*_max(*D*)]: förbikopplingskapacitet, begränsad uppåt av ett grundberoende tak *B*_max(*D*) = 1 − *c*_tak · *D*, med *c*_tak ∈ [0, 1].

Takparameters *c*_tak fångar graden av beroende mellan förbikopplingen och den oreformerade arkitekturen. När *c*_tak = 0 är förbikopplingskapaciteten oberoende av grundens dysfunktion; när *c*_tak = 1 reducerar en fullständigt dysfunktionell grund förbikopplingstaket till noll.

Systemet styrs av två ansträngningsvariabler:

- *R*(*t*): reformtryck applicerat på grunden.
- *R*_B(*t*): investering i förbikopplingens expansion.

Ytterligare parametrar är:

- α: naturlig takt med vilken dysfunktion fördjupas när den lämnas okontrollerad (logistisk tillväxtparameter).
- *K*_R: förstärkning av reformtryck med avseende på synlig dysfunktion.
- *c*_syn: maskeringskoefficient — graden till vilken förbikopplingen maskerar grundens dysfunktion från politisk observation.
- γ: effektivitet av investering i förbikopplingens expansion.
- δ: avklingningstakt för förbikopplingskapacitet (institutionell entropi).
- *c*_solnedgång: hur mycket av maskeringen som solnedgången tar bort (avsnitt B.4), 0 ≤ *c*_solnedgång ≤ *c*_syn.

## B.2 Det permanenta förbikopplingssystemet

Vi analyserar först systemet utan solnedgångskoppling, vilket motsvarar det permanenta förbikopplingsscenariot.

**Tillståndsekvationer.**

Grundens dysfunktion utvecklas som:

*D*(*t*+1) = *D*(*t*) + α · *D*(*t*) · (1 − *D*(*t*)) − β · *R*(*t*)  (B.1)

där β är den effektivitet med vilken reformtryck minskar dysfunktion. Den logistiska termen α · *D* · (1 − *D*) fångar det självförstärkande draget hos institutionellt förfall: måttlig dysfunktion förvärras under sin egen tyngd om den inte motverkas av reform. Reformtryckstermen är:

*R*(*t*) = *K*_R · *D*_syn(*t*)  (B.2)

*D*_syn(*t*) = *D*(*t*) · (1 − *c*_syn · *B*(*t*))  (B.3)

Synlig dysfunktion *D*_syn är den del av *D* som förblir politiskt läsbar efter att förbikopplingen maskerat den. När *B* = 0 är synlig dysfunktion lika med faktisk dysfunktion. När *B* ökar faller *D*_syn, vilket minskar *R* och därmed försvagar det politiska trycket för reform av grunden.

Förbikopplingskapaciteten utvecklas som:

*B*(*t*+1) = *B*(*t*) + γ · *R*_B(*t*) · (1 − *B*(*t*)/*B*_max(*D*(*t*))) − δ · *B*(*t*)  (B.4)

där *R*_B(*t*) är investeringsflödet in i förbikopplingen, vilket vi behandlar som konstant *R*_B i det permanenta förbikopplingsscenariot. Termen (1 − *B*/*B*_max) fångar avtagande avkastning när förbikopplingen närmar sig sitt grundbestämda tak. Avklingningstermen δ · *B* fångar institutionell entropi.

**Fixpunkter.**

En fixpunkt (*D*, *B*) uppfyller *D*(*t*+1) = *D*(*t*) och *B*(*t*+1) = *B*(*t*). Substituering av jämviktsvillkoren i (B.1)–(B.4) ger:

α · *D* · (1 − *D*) = β · *K*_R · *D* · (1 − *c*_syn · *B*)  (B.5)

γ · *R*_B · (1 − *B* / (1 − *c*_tak · *D*)) = δ · *B*  (B.6)

Ekvation (B.5) har en trivial lösning vid *D* = 0 (full grundfunktionalitet). För *D* `>` 0 kan vi dividera genom med *D* för att erhålla:

α · (1 − *D*) = β · *K*_R · (1 − *c*_syn · *B*)  (B.7)

Ekvation (B.6) kan arrangeras om till:

*B* = (γ · *R*_B · (1 − *c*_tak · *D*)) / (δ · (1 − *c*_tak · *D*) + γ · *R*_B)  (B.8)

Systemet har således sina inre fixpunkter där (B.7) och (B.8) möts.

**Det finns som mest en, och den går att hitta exakt.** Enligt (B.8) sjunker *B* när *D* stiger. Skillnaden mellan de två leden i (B.7), α · (1 − *D*) − β · *K*_R · (1 − *c*_syn · *B*(*D*)), sjunker därför hela vägen från *D* = 0 till *D* = 1 och kan vara noll som mest en gång. Vid *D* = 0 stannar förbikopplingen vid

*B*₀ = γ · *R*_B / (δ + γ · *R*_B)

och den inre fixpunkten finns precis när

α `>` β · *K*_R · (1 − *c*_syn · *B*₀)  (B.8a)

det vill säga när dysfunktionen växer snabbare än det som ännu syns av den driver på reformen. Om olikheten går åt andra hållet läker grunden med förbikopplingen på plats. Utan förbikoppling är villkoret för läkning helt enkelt β · *K*_R `>` α. *Fällan* i strikt mening är området mellan de två, där grunden skulle ha läkt utan förbikopplingen men inte läker med den:

β · *K*_R · (1 − *c*_syn · *B*₀) `<` α `<` β · *K*_R  (B.8b)

Två saker följer. Om *c*_syn = 0, en förbikoppling som inte döljer något, är området tomt och det finns ingen fälla. Och eftersom det bara finns ett ställe att hamna på är en permanent förbikoppling ingen fälla i den meningen att startpunkten avgör; systemet dras dit varifrån det än börjar.

**Fällans jämviktsläge.**

Vi är intresserade av den regim där förbikopplingen är välutvecklad och grunden är måttligt till allvarligt dysfunktionell. Betrakta fallet där *c*_syn är stor — förbikopplingen maskerar dysfunktion väsentligt — och *c*_tak är måttlig — förbikopplingen är delvis men inte fullständigt begränsad av grunden. När (B.8a) gäller har systemet en inre fixpunkt vid något (*D*_fälla, *B*_fälla) med följande egenskaper:

- *D*_fälla `>` 0: grunden förblir dysfunktionell.
- *B*_fälla är betydande: förbikopplingen tillhandahåller meningsfull tjänsteleverans.
- *D*_syn(*D*_fälla, *B*_fälla) är låg: det politiska trycket för ytterligare reform är svagt.
- *B*_fälla `<` *B*_max(*D*_fälla): förbikopplingen opererar under sitt teoretiska tak, eftersom investering stabiliseras när synlig dysfunktion faller.

Detta är förbikopplingsfällan: ett stabilt jämviktsläge där förbikopplingen är tillräckligt framgångsrik för att undertrycka reformtryck men tillräckligt begränsad av den oreformerade grunden för att den totala prestandan förblir långt under den nivå som vore uppnåbar under en genuint reformerad arkitektur.

**Stabilitet.**

Jämviktsläget håller sig på plats genom en negativ återkoppling: om *B* stiger syns mindre, *R* sjunker och *D* glider uppåt, vilket åter sänker taket för *B*. I 20 000 kombinationer av parametrar blev slutpunkten densamma vare sig systemet började med lite eller mycket dysfunktion (avsnitt 6.5).

## B.3 Flykt genom exogent reformtryck

Innan vi introducerar solnedgångskopplingen noterar vi att fällan också kan undkommas om en exogen chock — en kris, en skandal, en extern intervention — tillfälligt minskar maskeringskoefficienten *c*_syn, så att mer av dysfunktionen syns. Detta motsvarar ett tillfälligt skifte i parameterregimen som destabiliserar fällans jämviktsläge, vilket möjliggör ett fönster under vilket reformtryck på grunden kan bryta attraktorn. Detta är den formella motsvarigheten till begreppet "policyfönster": en kris förändrar tillfälligt systemets strukturella parametrar och möjliggör reform som inte var möjlig tidigare.

Att förlita sig på exogena chocker är emellertid ingen konstruktionsprincip. En styrningsarkitektur som endast kan reformera sig själv när kriser framtvingar frågan är just en arkitektur med låg övergångsbandbredd (avsnitt 5.1). Solnedgångskopplingen i avsnitt 4.2 är en mekanism för att *endogenisera* chocken — att göra förbikopplingens egen framgång till den utlösare som tvingar fram reform av grunden.

## B.4 Den solnedgångskopplade förbikopplingen

Vi introducerar nu solnedgångskopplingen. Kopplingen är en mekanism som sänker maskeringskoefficienten *c*_syn i takt med att förbikopplingskapaciteten *B* växer, så att framgång inte döljer det kvarvarande problemet utan visar det. (Den första versionen av detta appendix hade motsatt tecken i (B.9) och kallade *c*_syn för en synlighetskoefficient. Som den var skriven dolde solnedgången mer och fördjupade fällan.) Formellt ersätter vi den konstanta *c*_syn med en funktion:

*c*_syn(*B*) = *c*_syn⁰ − *c*_solnedgång · *g*(*B* − *B*_solnedgång)  (B.9)

där *g*(·) är en jämn stegfunktion (t.ex. en sigmoid) som är nära noll när *B* `<` *B*_solnedgång och nära ett när *B* `>` *B*_solnedgång. Parametern *c*_solnedgång är hur mycket av maskeringen som tas bort när förbikopplingen korsar tröskeln *B*_solnedgång, och *c*_syn⁰ är den grundläggande maskeringskoefficient som verkar innan solnedgången utlöses.

Det modifierade reformtrycket blir:

*R*(*t*) = *K*_R · *D*(*t*) · (1 − *c*_syn(*B*(*t*)) · *B*(*t*))  (B.10)

När *B* `<` *B*_solnedgång beter sig systemet identiskt med det permanenta förbikopplingsfallet och kan slå sig till ro i fällans jämviktsläge om ett sådant existerar. När *B* överstiger *B*_solnedgång ökar den effektiva synligheten av dysfunktion kraftigt. Reformtrycket *R* stiger, vilket driver *D* nedåt. När *D* faller stiger förbikopplingstaket *B*_max(*D*), vilket tillåter *B* att expandera ytterligare. Den positiva återkopplingsslingan — högre *B* → lägre *c*_syn → högre *R* → lägre *D* → högre *B*_max → högre *B* — kan föra systemet ut ur fällan och mot ett nytt jämviktsläge med låg *D* och hög *B*.

**Villkoret för att komma ut.**

Resonemanget som gav (B.8a) gäller igen, nu med den maskering som återstår efter solnedgången. Om förbikopplingen är stor nog för att solnedgången ska förbli påslagen när grunden fungerar (*B*₀ `>` *B*_solnedgång) är full funktionalitet stabil när β · *K*_R · (1 − (*c*_syn⁰ − *c*_solnedgång) · *B*₀) `>` α, vilket kan skrivas som

*c*_solnedgång `>` *c*_syn⁰ − (1 − α / (β · *K*_R)) / *B*₀  (B.11)

Så mycket maskering måste solnedgången minst ta bort. Om β · *K*_R är mindre än α hjälper ingen solnedgång, eftersom grunden inte skulle läka ens om allt syntes. Och om förbikopplingen i fällan aldrig når *B*_solnedgång utlöses solnedgången aldrig, hur stark den än är.

Den första versionen av detta appendix gav ett annat villkor, med en ospecificerad term för tröghet, och angav att Simulering A hade bekräftat det genom att svepa *c*_solnedgång. Den publicerade koden innehåller inget sådant svep. I 20 000 kombinationer av parametrar befriar den rättade solnedgången 59 % av de fall som en permanent förbikoppling fångar (avsnitt 6.5).

## B.5 Konstruktionsimplikationer

Den formella analysen ger tre villkor för att en solnedgångskopplad förbikoppling ska lyckas där en permanent förbikoppling misslyckas.

För det första måste solnedgångströskeln *B*_solnedgång sättas *över* den nivå där förbikopplingen kan infångas eller reverseras av den etablerade men *under* den nivå där förbikopplingen stabiliserar fällans jämviktsläge. Om *B*_solnedgång är för låg utlöser förbikopplingen reformtryck innan den har demonstrerat tillräcklig prestanda för att bygga en politisk koalition för reform av grunden; trycket förflyktigas, och förbikopplingen avvecklas eller infångas. Om *B*_solnedgång är för hög stannar förbikopplingen under den, och solnedgången utlöses aldrig alls.

För det andra måste *c*_solnedgång vara tillräckligt stor för att uppfylla (B.11) för den givna grunden. Detta innebär att solnedgångsmekanismen måste vara *institutionellt trovärdig*: den måste genuint öka synligheten av kvarvarande dysfunktion, på ett sätt som den etablerade inte kan neutralisera. En solnedgångsklausul som den etablerade kan infånga — genom att omdefiniera utlösarvillkoret, genom att ifrågasätta evidensen för förbikopplingens prestanda, eller genom att helt enkelt ignorera det legislativa mandatet — har *c*_solnedgång ≈ 0 och kommer inte att undkomma fällan.

För det tredje måste de grundläggande parametrarna — särskilt grundtakskoefficienten *c*_tak — tillåta förbikopplingen att nå *B*_solnedgång från första början. Om grunden är så dysfunktionell att förbikopplingstaket *B*_max(*D*) ligger under *B*_solnedgång för alla uppnåbara *D*, kan förbikopplingen aldrig utlösa solnedgången, och systemet är dömt till fällan permanent. I sådana fall måste arkitektonisk reform rikta sig direkt mot grunden (genom ett krisfönster eller en exogen chock) snarare än genom en förbikopplingsstrategi.

## B.6 Begränsningar

Modellen som presenteras i detta appendix är minimal. Den abstraherar bort från flera drag hos verklig förbikopplingsdynamik: grundens heterogenitet (dysfunktion är typiskt sett ojämn över domäner, och en förbikoppling kan lätta på trycket selektivt), det strategiska beteendet hos etablerade som avsiktligt kan försämra grunden för att hålla förbikopplingen under *B*_solnedgång, och möjligheten att förbikopplingen själv blir infångad av samma intressen som kontrollerar grunden. Dessa utvidgningar är hanterbara inom samma modelleringsramverk och representerar riktningar för efterföljande arbete. Den föreliggande modellen fångar den första ordningens dynamik som skiljer permanenta från solnedgångskopplade förbikopplingar, och den tillhandahåller det formella underlaget för den konstruktionsprincip som utvecklats i avsnitt 4.2.
