# Part III: The simulation

## Scenario design

The simulator models a spatially distributed renewable resource — a representative fishery, forest, or aquifer — consisting of twelve resource patches with logistic growth dynamics and nearest-neighbour diffusion. Twenty user groups extract from the resource over 360 time steps representing thirty years. All architectures face identical initial conditions, identical resource dynamics, and identical disturbance environments. The architectures differ both in what they are described as seeing and in how much their rules let users take. The first version of this paper attributed all differences to the former.

**Resource dynamics.** Each patch evolves according to logistic growth:

```
dR/dt = r · R · (1 - R/K) - E(t)
```

Where r = 0.08 is the intrinsic growth rate, K is the carrying capacity (time-varying), and E(t) is extraction at time t. Patches are coupled through diffusion at rate β = 0.02, representing resource movement between adjacent spatial areas.

**Multi-scale disturbances.** Carrying capacity varies across three simultaneous disturbance bands: fast monthly stochastic shocks (σ = 3.0), a medium seasonal cycle (amplitude ±8, period 12 months), and a slow cycle (amplitude 20 units, period 240 months). The slow component takes carrying capacity down to 80 after five years, up to 120 after fifteen and down to 80 again after twenty-five. The first version described it as a decline of about 20% over the simulation, which it is not.

**Collapse threshold.** Resource stock below 20% of carrying capacity is defined as collapse — a level from which logistic dynamics produce extremely slow recovery and which may correspond to a regime shift threshold in real ecosystems.

## The five architectures

The descriptions below say what each architecture is meant to represent. In the code, the number of observation dimensions changes only the noise in the observed total stock. The lags, the spatial distribution, the social signal and the slow signal do not affect any decision. What does differ is the extraction rule:

| Architecture | What users take in a month | Average share of the stock |
|---|---|---|
| A — Open access | About 2.3 units each (46 in all), until little is left | — |
| B — State management | 30% of the observed stock, partly exceeded and partly unused | 28% |
| C — Market mechanism | About 36 units in all, less only when the stock is nearly gone | — |
| D — Community commons | 6.4% of the observed stock; those who take too much are sanctioned | 5.6% |
| E — Bioregional / indigenous | 8% of the observed stock, times a seasonal factor | 5.6% |

At its best the resource renews about 24 units a month, or 4% of a half-full stock.

**Architecture A — Open access.** No governance mechanism. Each user group maximises extraction based on local stock visibility, with no coordination or aggregate signal. Represents Hardin's original scenario — pure individual optimisation without feedback.

**Architecture B — State management.** A central regulator issues annual quotas based on aggregate stock surveys conducted with 12-month latency. Quota compliance is partial (rigidity 0.7), enforcement is weak (sanctioning 0.3), and the observation signal is single-dimensional: total aggregate biomass only. Represents the standard post-Hardin response — external authority with coercive capacity but high observation latency and low dimensionality.

**Architecture C — Market mechanism.** Extraction responds to a price signal that serves as a proxy for scarcity. The price signal has 3-month latency (quarterly markets) and is single-dimensional — it aggregates all information about resource state into one number. Represents the privatization/market alternative to state regulation.

**Architecture D — Community commons.** Ostrom-style local governance with monthly monitoring, multi-dimensional observation (stock level, spatial distribution across patches, social pressure signals from other community members), graduated sanctions for rule violations, and strong boundary rules. Observation dimensionality = 3. Represents the self-governing community commons that Ostrom documented empirically and whose superior performance conventional theory predicted could not exist.

**Architecture E — Bioregional / indigenous.** Extends Architecture D with access to the full observation spectrum: seasonal phenological indicators, species co-occurrence signals, soil and water quality proxies, and — critically — the slow ecological signal reflecting the long-run carrying capacity trend. Observation dimensionality = 6. Continuous relational monitoring, strong social accountability (sanctioning 0.9), and governance rules matched to seasonal dynamics. Represents the governance properties common to indigenous systems with long-run ecological embeddedness in their managed territory.

## Simulation output

![Simulation output: four rows of panels. Top row: resource stock trajectories for all five architectures over 30 years. Middle left: requisite variety coverage diagram showing which architectures observe which disturbance frequency bands. Middle right: extraction inequality (Gini coefficient) over time. Bottom left: slow variable tracking — 24-month rolling mean of stock as proxy for trend detection. Bottom right: summary bar chart of mean stock, collapse risk, and extraction inequality.](/working-papers/images/requisite-variety-and-the-commons/ggf-simulator-v6.png)

*Figure 1: The published simulator output, one run with seed 42. Top panel: Architectures A, B and C collapse within the first years; D and E keep a stock above or near 20% of K. The panels on requisite variety coverage and slow variable tracking show how the architectures were described, not something the simulation tests: the slow signal is not used in any decision. The published difference between D and E in this figure is due to chance (see below).*

## What the published rules show

| Architecture | Mean stock, published | Collapse, published | Mean stock, 100 runs | Collapse, 100 runs (5–95%) |
|---|---|---|---|---|
| A — Open access | 4.2% | 93.6% | 4.4% | 93.2% (92–94%) |
| B — State management | 3.7% | 98.9% | 3.5% | 98.9% (99–99%) |
| C — Market mechanism | 9.6% | 86.4% | 9.1% | 86.8% (84–89%) |
| D — Community commons | 27.2% | 30.3% | 30.7% | 8.0% (0–28%) |
| E — Bioregional / indigenous | 31.1% | 3.6% | 31.0% | 6.7% (0–23%) |

Collapse is the share of months in which the stock is below 20% of carrying capacity.

**The permitted share explains the ranking.** Architecture B does worst because its rule permits a catch several times larger than the resource can renew. When the state is given the community's share, it is in collapse 28% of the months instead of 99%. (The remaining difference to the community comes from sanctions, which keep its actual catch at 5.6% of the stock, against 6.0% for the state.) When the community is given the state's share, it is in collapse 99% of the months. The observation lag of twelve months, which the first version of this paper named as the mechanism, is calculated in the code but never used: with a lag of 0, 12 or 120 months the results are identical.

**The published step from D to E was chance.** Over 100 runs with different random shocks the community and the bioregional architecture do equally well. Both take 5.6% of the stock a month on average.

**Sanctions matter.** Without sanctions, the community's share of months in collapse rises from 8% to 49%. The first version claimed that most of the community's advantage would remain without them.

**The inequality figures are inputs.** The published Gini coefficients (from 0.018 to 0.096) follow from how much random variation each extraction rule was given. They are not a result of better observation, and the claim that equity and sustainability were co-produced has been withdrawn.

## The same rule, different information

To test what information contributes, every regime must follow the same rule. In the comparison below the resource is unchanged, and three things vary: how old the information is, whether each place is seen by itself or only the average, and whether the slow change in carrying capacity is known. The *cautious rule* takes what the resource can renew at its most productive, and less when the stock seems to be below half of capacity.

![Two panels of horizontal bars showing the share of months in collapse. Left: the published rules. Open access 93, state 99, community 7, bioregional 7, state with the community's share 28, the same with information 12 months old 46, community with the state's share 99. Right: one rule for everyone. A fixed share of 6.4 percent gives 50 and 53 with information one and twelve months old. A fixed share of 4 percent gives 0 and 0, and 51 with information 60 months old. The cautious rule gives 0 in every case except with information 60 months old, 48.](/working-papers/images/requisite-variety-and-the-commons/paper_iv_corrected_comparison.png)

*Figure 2: The corrected comparison. Share of months in collapse, average of 500 runs with different random shocks.*

| Rule and information | Mean stock | Collapse | Harvest per month |
|---|---|---|---|
| Fixed share 6.4%, 1 month old | 22.5% | 50.0% | 16.4 |
| Fixed share 6.4%, 12 months old | 19.9% | 53.2% | 16.1 |
| Fixed share 4%, 1 month old | 50.3% | 0.0% | 23.0 |
| Fixed share 4%, 12 months old | 48.6% | 0.1% | 22.9 |
| Fixed share 4%, 60 months old | 32.2% | 51.0% | 16.6 |
| Cautious rule, 1 month old, average only | 52.6% | 0.0% | 22.9 |
| Cautious rule, 12 months old, average only | 52.1% | 0.0% | 22.8 |
| Cautious rule, 60 months old, average only | 34.1% | 47.8% | 15.9 |
| Cautious rule, every place seen | 53.1% | 0.0% | 22.9 |
| Cautious rule, slow signal known | 51.5% | 0.0% | 23.0 |

**Caution comes first.** A rule that takes 4% of the stock instead of 6.4% ends collapse, and gives a larger harvest: 23 units a month instead of 16.

**Delay matters when it is long, or when the margin is thin.** With the published community share, a year-old total raises the state's collapse from 28% to 46% of the months. With a cautious rule a year makes no difference. Five years does, whatever the rule.

**Spatial detail and the slow signal make no difference here.** This is a statement about the model, not about real commons. All twelve places in the model are alike, so seeing each of them adds little. The slow change is small and comes back, so a cautious rule handles it without knowing it. A model that could show their value would need places that differ, change that does not return, and thresholds beyond which a place does not recover.
