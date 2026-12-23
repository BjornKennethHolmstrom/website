# Part V: Limitations

## What the published simulation did not test

The published simulator describes observation lags, spatial observation, social signals and a slow ecological signal. None of them affects a decision in the code. The architectures differ in their extraction rules, and the results follow from those. The corrected comparison in Part III tests age of information, spatial detail and the slow signal under a common rule, in a resource whose places are all alike and whose slow change returns. It does not test social signals, thresholds, unequal places, enforcement that depends on trust, or learning.

## Logistic growth is a simplification

The resource dynamics in the simulation use logistic growth — a smooth, continuous model that captures the basic regeneration-depletion structure of renewable resources but omits several properties of real ecosystems that may be significant for governance conclusions.

Real ecosystems exhibit threshold effects and hysteresis: stock levels that fall below critical thresholds may shift the system to a qualitatively different regime from which recovery is not simply the reverse of decline. A fishery that collapses past a recruitment failure threshold may not recover to previous productivity even if extraction is halted entirely. Logistic growth assumes continuous, reversible dynamics. In real systems, the consequences of brief excursions into the collapse zone may be far more severe than the simulation models. The simulation may therefore understate the cost of late information where such thresholds exist.

Spatial dynamics in the simulation are simplified to nearest-neighbour diffusion at a fixed rate. Real resource systems have more complex spatial dynamics — directional flows, habitat-specific productivity, source-sink dynamics — that interact with governance architectures in ways the simulation does not capture.

## Observation dimensionality is modelled as a scalar

The simulation assigns a single integer (observation dimensionality) to each architecture and uses this to parameterise the noise and accuracy of the observation. This is a useful simplification but misrepresents the actual structure of observation quality.

In reality, different observation dimensions have different properties: some are easily measured, some are difficult; some are available to all observers, some are available only to specifically positioned ones; some are reliable, some are noisy; some are leading indicators, some are lagging. The simulation treats all dimensions as equally informative and equally accessible to the governance system that nominally has them.

The slow ecological signal in Architecture E is particularly simplified. The code gives Architecture E direct access to the carrying capacity trend, although the published rule does not use it. Real traditional ecological knowledge is not a clean signal — it is embedded in cultural practices, seasonal protocols, and interpretive frameworks that require expertise to read correctly. The effective slow-variable observation that indigenous governance systems achieve is harder to access and easier to lose than the simulation's clean parametric assignment suggests.

## Population growth and extraction pressure are held constant

The simulation holds the number of user groups and their baseline extraction needs constant over the thirty-year horizon. Real commons governance faces the additional challenge of governing under growing extraction pressure — more users, higher per-capita consumption, more powerful extraction technology. All governance architectures would perform worse under rising pressure; the question is whether the performance ranking would change.

The theoretical prediction — higher requisite variety architectures are more robust to pressure increases because they can detect and respond to rising pressure signals — is plausible but not demonstrated in this simulation. This is a significant omission given that population growth and technological intensification are the primary historical drivers of commons collapse.

## Indigenous governance systems are diverse

Architecture E is a model of structural properties common to indigenous governance systems — long-run ecological embeddedness, high-variety observation, intergenerational knowledge, strong social accountability — not a model of any specific system. Real indigenous governance systems are enormously diverse in their specific protocols, decision rules, enforcement mechanisms, and ecological contexts.

The simulation does not demonstrate that the structural properties Architecture E embodies produce superior commons outcomes, as the first version claimed. Nor does it demonstrate that all indigenous governance systems have these properties to an equal degree, that no indigenous systems have failed historically, or that any specific indigenous system would perform identically to the model. Indigenous governance systems, like all governance systems, vary in quality, have been subject to historical disruption, and face challenges of adaptation to changed conditions.

The paper's claim is a structural hypothesis: other things equal, and above all with equally cautious rules, governance systems that observe more dimensions over longer times should do better. It is a claim about architecture, not a blanket endorsement of all practices of all communities.

## The epistemic dimension is not fully captured

Perhaps the most significant limitation is the simulation's implicit assumption that observation dimensionality is purely a matter of signal availability — that if a governance system has access to a signal dimension, it can use it effectively. This understates the epistemic complexity of traditional ecological knowledge.

Indigenous ecological knowledge is not simply a larger number of observations. It involves different epistemological frameworks for what counts as a relevant signal, how signals are interpreted, what relationships between signals are meaningful, and how observations translate into governance decisions. These frameworks have been refined over generations precisely because they have been tested against ecological outcomes — the ones that led to collapse were abandoned; the ones that sustained resources were maintained and transmitted.

Replicating the observation dimensionality of traditional ecological knowledge without the interpretive framework that makes it legible is not obviously possible. An external monitoring programme that installed the same sensor array and collected the same data dimensions would not necessarily produce the same governance quality, because the signal processing — the knowledge of what the signals mean and how to respond to them — is embedded in the community's interpretive tradition, not in the signals themselves.

This limitation suggests that any simulation of this kind may overstate the achievable performance of any governance system that attempts to replicate the observation dimensionality of embedded indigenous governance through technological means alone.
