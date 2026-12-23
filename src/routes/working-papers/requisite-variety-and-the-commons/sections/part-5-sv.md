# Del 5: begränsningar

## Vad den publicerade simuleringen inte prövade

Den publicerade simulatorn beskriver fördröjningar, rumslig observation, sociala signaler och en långsam ekologisk signal. Ingen av dem påverkar något beslut i koden. Arkitekturerna skiljer sig i sina uttagsregler, och resultaten följer av dem. Den rättade jämförelsen i del 3 prövar informationens ålder, rumslig detalj och den långsamma signalen under en gemensam regel, i en resurs vars platser alla är likadana och vars långsamma förändring går tillbaka. Den prövar inte sociala signaler, trösklar, olika platser, efterlevnad som beror på förtroende eller lärande.

## Logistisk tillväxt är en förenkling

Resursdynamiken i simuleringen använder logistisk tillväxt – en jämn, kontinuerlig modell som fångar den grundläggande strukturen av regenerering och utarmning i förnybara resurser, men som utelämnar flera egenskaper hos verkliga ekosystem som kan vara betydande för slutsatser om styrning.

Verkliga ekosystem uppvisar tröskeleffekter och hysteres: beståndsnivåer som faller under kritiska trösklar kan flytta systemet till en kvalitativt annorlunda regim från vilken återhämtning inte helt enkelt är det motsatta till nedgång.  Ett fiskevatten som kollapsar förbi en tröskel för reproduktionssvikt kanske inte återhämtar sig till tidigare produktivitet även om utvinningen stoppas helt. Logistisk tillväxt antar en kontinuerlig, reversibel dynamik. I verkliga system kan konsekvenserna av korta utflykter i kollapszonen vara mycket allvarligare än vad simuleringen modellerar. Simuleringen kan därför underskatta kostnaden för sen information där sådana trösklar finns.

Rumslig dynamik i simuleringen är förenklad till nästa-granne-diffusion med en fast hastighet. Verkliga resurssystem har mer komplex rumslig dynamik – riktade flöden, habitatspecifik produktivitet, källa-sänka-dynamik (source-sink dynamics) – som interagerar med styrningsarkitekturer på sätt som simuleringen inte fångar.

## Observationsdimensionalitet modelleras som en skalär

Simuleringen tilldelar ett enda heltal (observationsdimensionalitet) till varje arkitektur och använder detta för att parametrisera brus och noggrannhet i observationen. Detta är en användbar förenkling men ger en missvisande bild av observationskvalitetens faktiska struktur.

I verkligheten har olika observationsdimensioner olika egenskaper: vissa är lätta att mäta, andra är svåra; vissa är tillgängliga för alla observatörer, andra är endast tillgängliga för de med en specifik position; vissa är tillförlitliga, andra är brusiga; vissa är ledande indikatorer, andra är eftersläpande. Simuleringen behandlar alla dimensioner som lika informativa och lika tillgängliga för det styrsystem som nominellt besitter dem.

Den långsamma ekologiska signalen i Arkitektur E är särskilt förenklad. Koden ger Arkitektur E direkt tillgång till trenden för bärkraft, även om den publicerade regeln inte använder den. Verklig traditionell ekologisk kunskap är inte en ren signal – den är inbäddad i kulturella sedvänjor, säsongsmässiga protokoll och tolkningsramar som kräver expertis för att läsas av korrekt. Den effektiva observationen av långsamma variabler som urfolkens styrsystem uppnår är svårare att få tillgång till och lättare att förlora än vad simuleringens rena parametriska tilldelning antyder.

## Befolkningstillväxt och utvinningstryck hålls konstanta

Simuleringen håller antalet användargrupper och deras grundläggande utvinningsbehov konstanta över den trettioåriga horisonten. Verklig förvaltning av allmänningar står inför den ytterligare utmaningen att styra under ett växande utvinningstryck – fler användare, högre konsumtion per capita, kraftfullare utvinningsteknik. Alla styrningsarkitekturer skulle prestera sämre under ett ökande tryck; frågan är om prestandarangordningen skulle förändras.

Den teoretiska förutsägelsen – att arkitekturer med högre erforderlig variation är mer robusta mot tryckökningar eftersom de kan upptäcka och reagera på signaler om stigande tryck – är rimlig men demonstreras inte i denna simulering. Detta är en betydande utelämnande med tanke på att befolkningstillväxt och teknisk intensifiering är de primära historiska drivkrafterna bakom allmänningens kollaps.

## Urfolkens styrsystem uppvisar stor mångfald

Arkitektur E är en modell av strukturella egenskaper som är gemensamma för urfolks styrsystem – långsiktig ekologisk inbäddning, observation med hög variation, intergenerationell kunskap, starkt socialt ansvarsutkrävande – inte en modell av något specifikt system. Verkliga styrsystem hos urfolk uppvisar en enorm mångfald i sina specifika protokoll, beslutsregler, mekanismer för genomdrivande och ekologiska kontexter.

Simuleringen demonstrerar inte att de strukturella egenskaper som Arkitektur E förkroppsligar producerar överlägsna utfall för allmänningen, vilket den första versionen hävdade. Den demonstrerar inte heller att alla urfolks styrsystem har dessa egenskaper i lika hög grad, att inga urfolkssystem historiskt har misslyckats, eller att något specifikt urfolkssystem skulle prestera identiskt med modellen. Urfolkens styrsystem, liksom alla styrsystem, varierar i kvalitet, har varit utsatta för historiska avbrott och står inför utmaningar när det gäller anpassning till förändrade förhållanden.

Artikelns påstående är en strukturell hypotes: allt annat lika, och framför allt med lika försiktiga regler, bör styrsystem som observerar fler dimensioner över längre tid klara sig bättre. Det är ett påstående om arkitektur, inte ett generellt godkännande av alla samhällens alla sedvänjor.

## Den epistemiska dimensionen fångas inte fullt ut

Den kanske mest betydande begränsningen är simuleringens implicita antagande att observationsdimensionalitet enbart handlar om signalers tillgänglighet – att om ett styrsystem har tillgång till en signaldimension, kan det använda den effektivt. Detta underskattar den epistemiska komplexiteten hos traditionell ekologisk kunskap.

Urfolkens ekologiska kunskap handlar inte bara om ett större antal observationer. Den involverar olika epistemologiska ramverk för vad som räknas som en relevant signal, hur signaler tolkas, vilka relationer mellan signaler som är meningsfulla, och hur observationer översätts till styrningsbeslut. Dessa ramverk har förfinats över generationer just för att de har testats mot ekologiska utfall – de som ledde till kollaps övergavs; de som upprätthöll resurser behölls och fördes vidare.

Att replikera observationsdimensionaliteten hos traditionell ekologisk kunskap utan det tolkningsramverk som gör den begriplig är inte självklart möjligt. Ett externt övervakningsprogram som installerade samma sensoruppsättning och samlade in samma datadimensioner skulle inte nödvändigtvis producera samma styrningskvalitet, eftersom signalbehandlingen – kunskapen om vad signalerna betyder och hur man ska reagera på dem – är inbäddad i samhällets tolkningstradition, inte i själva signalerna.

Denna begränsning tyder på att varje simulering av detta slag kan överskatta den uppnåeliga prestandan hos alla styrsystem som försöker replikera observationsdimensionaliteten hos inbäddad urfolksstyrning enbart med hjälp av tekniska medel.

