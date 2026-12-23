# Bilaga B: kod och reproduktion

## Källkod

paper_iv_commons_requisite_variety-simulatorn utökar serien till domänen för styrning av allmänningar, och ersätter paper_iii_representation_observability:s modell för preferensöverföring med en dynamikmodell för resursbestånd som styrs av fem distinkta återkopplingsarkitekturer. Den är implementerad i Python med hjälp av NumPy och Matplotlib.

Den fullständiga källkoden finns tillgänglig på:

**[github.com/BjornKennethHolmstrom/gae-governance-simulator](https://github.com/BjornKennethHolmstrom/gae-governance-simulator)**

Lagringsplatsen innehåller nu sex simulatorversioner:

| Fil | Artikel | Beskrivning |
| --- | --- | --- |
| `paper_i_single_node_feedback.py` | Artikel I | Ennods skalär återkopplingsmodell |
| `paper_i_multinode_subsidiarity.py` | Artikel I | Tionods vektormodell, lokaliserad chock |
| `paper_i_multinode_unadjusted.py` | Artikel I | v3 med instabil förstärkning — instabilitetsdemo |
| `paper_ii_fractal_multiscale.py` | Artikel II | Flerskalig störning, tre arkitekturer |
| `paper_iii_representation_observability.py` | Artikel III | Representationskedjans observerbarhet, fyra arkitekturer |
| `paper_iv_commons_requisite_variety.py` | Artikel IV | Styrning av allmänningar, fem arkitekturer (som publicerat) |
| `paper_iv_corrected_comparison.py` | Artikel IV | Rättad jämförelse: andelar, och information under en gemensam regel |

## Reproducera resultaten

```bash
git clone https://github.com/BjornKennethHolmstrom/gae-governance-simulator
cd gae-governance-simulator
pip install numpy matplotlib
python paper_iv_commons_requisite_variety.py

```

Simuleringen är seedad (`numpy.random.default_rng(seed=42)`). Standardparametrarna reproducerar exakt figur 1 och de publicerade kolumnerna i tabellen i del 3.

Den rättade jämförelsen (figur 2 och den andra tabellen) har ett eget skript som bara behöver NumPy och Matplotlib och körs på några sekunder:

```bash
python paper_iv_corrected_comparison.py
```

## Viktiga arkitektoniska skillnader från v5

v6 är en strukturell avvikelse från v5:s modell för preferensöverföring. Där v5 modellerade informationsflöde genom en representationskedja, modellerar v6 ett resursbestånd som styrs av fem distinkta återkopplingsarkitekturer med olika observations- och kontrollegenskaper.

**Resurstillståndets rymd.** Istället för medborgarnas preferensvektorer är tillståndet ett resursbestånd på 12 områden som utvecklas under logistisk tillväxt med diffusion, flerskaliga störningar och utvinning av 20 användargrupper.

**Observationskanal.** Funktionen `observe_resource` returnerar det nuvarande totala beståndet med brus. Den beräknar en fördröjd tidpunkt (`t_obs`) men använder den inte. För Arkitektur E returnerar den också den långsamma signalen för bärkraft, som `compute_extraction` inte använder.

**Utvinningsbeslut.** Funktionen `compute_extraction` implementerar fem kvalitativt olika utvinningslogiker: obegränsad individuell optimering (A), kvotefterlevnad under årlig undersökning (B), prisresponsiv utvinning (C), efterlevnad av samhällsregler med graderade sanktioner (D), och säsongsanpassad utvinning med starkt socialt ansvarsutkrävande (E).

**Flerskaliga störningar.** Funktionen `carrying_capacity` genererar hela trebands-störningsmiljön. Den långsamma komponenten är en cykel, inte en trend.

**Rumslig dynamik.** Områdenas anslutningsbarhet genereras av `generate_patch_connectivity`, som skapar en bandad diffusionsmatris. Utvinning allokeras över områden proportionellt mot det aktuella beståndet.

## Ändra parametrarna

Den första versionen beskrev vad som skulle hända när parametrarna ändrades. Påståendena nedan kommer från att den publicerade koden har körts 100 gånger för varje ändring.

**Den långsamma cykelns storlek.** Att öka `SLOW_AMP` från 20 till 30 höjer kollapserna för både D (från 8 % till 12 %) och E (från 7 % till 10 %). Gapet mellan E och D vidgas inte, och inte heller gapet mellan B och A.

**Observationsfördröjning (Arkitektur B).** Att ändra `obs_lag` påverkar inget resultat, eftersom fördröjningen inte används. `paper_iv_corrected_comparison.py` har en fördröjning som fungerar.

**Sanktioneringsstyrka.** Att minska D:s sanktionering från 0,8 till 0,3 höjer dess andel månader i kollaps från 8 % till 31 %, och utan sanktionering blir den 49 %. Sanktioneringen är en stor del av D:s fördel i denna modell. För E har parametern ingen effekt.

**Kollapströskel.** Att öka θ från 0,20 till 0,35 höjer kollapserna till omkring 75 % av månaderna för D och E och till 90 % eller mer för de andra. Rangordningen bevaras.

**Antal användare (N_users).** Att öka N_users samtidigt som resursparametrarna hålls konstanta höjer utvinningstrycket över alla arkitekturer. Detta utforskar problemet med styrning av allmänningar under befolkningstillväxt — en betydande utvidgning till den verkliga världen som inte modellerats i grundsimuleringen.

## Utöka modellen

**Hysteres och regimskiften.** Att ersätta logistisk tillväxt med en bistabil dynamikmodell (t.ex. en dubbelbrunnspotential i beståndsrymden) skulle testa om prestandarangordningen bevaras när kollaps får irreversibla konsekvenser. Förutsägelsen: information om långsam förändring blir värdefull, eftersom ett tidigt ingripande innan en tröskel korsas inte längre kan ersättas av försiktighet efteråt. Det kräver en regel som använder den långsamma signalen.

**Adaptiv styrning.** Att låta styrningsparametrar utvecklas över tid — arkitekturer som lär sig av utfall och justerar sina observationssystem — skulle modellera framväxten av adaptiv förvaltning. Förutsägelsen: arkitekturer med högre initial observationsdimensionalitet anpassar sig snabbare eftersom de kan observera vad deras styrningsbeslut producerar.

**Flera resurstyper.** Att utöka till kopplade resurssystem (fiske + skog + vatten) med interaktioner dem emellan skulle modellera styrning av biologisk mångfald. Förutsägelsen: den observationsdimensionalitet som krävs för stabil styrning skalar med antalet kopplade resurstyper.

## Bidra

Lagringsplatsen har öppen källkod under MIT-licens. Utökningar, empiriska tillämpningar och kritik välkomnas via GitHub.
