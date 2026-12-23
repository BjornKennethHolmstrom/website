# Appendix B: A Minimal Model of Bypass‑Trap Dynamics

This appendix presents the formal dynamical system underlying Simulation A (Section 6.1). It specifies the equations, identifies the system's fixed points, analyses their stability, and derives the condition under which a sunset‑coupled bypass escapes the low‑performance attractor that traps a permanent bypass.

## B.1 State Variables and Parameters

The system has two state variables evolving in discrete time:

- *D*(*t*) ∈ [0, 1]: dysfunction of the unreformed substrate, where 0 represents full functionality and 1 represents complete failure.
- *B*(*t*) ∈ [0, *B*_max(*D*)]: bypass capacity, bounded above by a substrate‑dependent ceiling *B*_max(*D*) = 1 − *c*_cap · *D*, with *c*_cap ∈ [0, 1].

The substrate ceiling parameter *c*_cap captures the degree to which the bypass depends on the unreformed architecture. When *c*_cap = 0, bypass capacity is independent of substrate dysfunction; when *c*_cap = 1, a fully dysfunctional substrate reduces the bypass ceiling to zero.

The system is controlled by two effort variables:

- *R*(*t*): reform pressure applied to the substrate.
- *R*_B(*t*): investment in bypass expansion.

Additional parameters are:

- α: natural rate at which dysfunction deepens when unchecked (logistic growth parameter).
- *K*_R: gain of reform pressure with respect to visible dysfunction.
- *c*_vis: masking coefficient — the degree to which the bypass masks substrate dysfunction from political observation.
- γ: effectiveness of investment in bypass expansion.
- δ: decay rate of bypass capacity (institutional entropy).
- *c*_sunset: how much of the masking the sunset removes (Section B.4), 0 ≤ *c*_sunset ≤ *c*_vis.

## B.2 The Permanent Bypass System

We first analyse the system without sunset coupling, corresponding to the permanent bypass scenario.

**State equations.**

The substrate dysfunction evolves as:

*D*(*t*+1) = *D*(*t*) + α · *D*(*t*) · (1 − *D*(*t*)) − β · *R*(*t*)  (B.1)

where β is the efficiency with which reform pressure reduces dysfunction. The logistic term α · *D* · (1 − *D*) captures the self‑reinforcing character of institutional decay: moderate dysfunction worsens under its own weight unless counteracted by reform. The reform pressure term is:

*R*(*t*) = *K*_R · *D*_vis(*t*)  (B.2)

*D*_vis(*t*) = *D*(*t*) · (1 − *c*_vis · *B*(*t*))  (B.3)

Visible dysfunction *D*_vis is the portion of *D* that remains politically legible after the bypass masks it. When *B* = 0, visible dysfunction equals actual dysfunction. As *B* increases, *D*_vis falls, reducing *R* and therefore weakening the political pressure for substrate reform.

The bypass capacity evolves as:

*B*(*t*+1) = *B*(*t*) + γ · *R*_B(*t*) · (1 − *B*(*t*)/*B*_max(*D*(*t*))) − δ · *B*(*t*)  (B.4)

where *R*_B(*t*) is the investment flow into the bypass, which we treat as constant *R*_B in the permanent bypass scenario. The term (1 − *B*/*B*_max) captures diminishing returns as the bypass approaches its substrate‑determined ceiling. The decay term δ · *B* captures institutional entropy.

**Fixed points.**

A fixed point (*D*, *B*) satisfies *D*(*t*+1) = *D*(*t*) and *B*(*t*+1) = *B*(*t*). Substituting the equilibrium conditions into (B.1)–(B.4) yields:

α · *D* · (1 − *D*) = β · *K*_R · *D* · (1 − *c*_vis · *B*)  (B.5)

γ · *R*_B · (1 − *B* / (1 − *c*_cap · *D*)) = δ · *B*  (B.6)

Equation (B.5) has a trivial solution at *D* = 0 (full substrate functionality). For *D* `>` 0, we can divide through by *D* to obtain:

α · (1 − *D*) = β · *K*_R · (1 − *c*_vis · *B*)  (B.7)

Equation (B.6) can be rearranged to:

*B* = (γ · *R*_B · (1 − *c*_cap · *D*)) / (δ · (1 − *c*_cap · *D*) + γ · *R*_B)  (B.8)

The system thus has its interior fixed points where (B.7) and (B.8) meet.

**There is at most one, and it can be found exactly.** By (B.8), *B* falls as *D* rises. The difference between the two sides of (B.7), α · (1 − *D*) − β · *K*_R · (1 − *c*_vis · *B*(*D*)), therefore falls all the way from *D* = 0 to *D* = 1, and can be zero at most once. At *D* = 0 the bypass settles at

*B*₀ = γ · *R*_B / (δ + γ · *R*_B)

and the interior fixed point exists precisely when

α `>` β · *K*_R · (1 − *c*_vis · *B*₀)  (B.8a)

that is, when dysfunction grows faster than what is still seen of it pushes reform. If the inequality goes the other way, the substrate heals with the bypass in place. Without a bypass the condition for healing is simply β · *K*_R `>` α. The *trap* in the strict sense is the range between the two, where the substrate would have healed without the bypass but does not heal with it:

β · *K*_R · (1 − *c*_vis · *B*₀) `<` α `<` β · *K*_R  (B.8b)

Two things follow. If *c*_vis = 0, a bypass that hides nothing, the range is empty and there is no trap. And since there is only one place to end up, a permanent bypass is not a trap in the sense that the starting point decides; the system is drawn there from anywhere.

**The trap equilibrium.**

We are interested in the regime where the bypass is well‑developed and the substrate is moderately to severely dysfunctional. Consider the case where *c*_vis is large — the bypass substantially masks dysfunction — and *c*_cap is moderate — the bypass is partly but not fully constrained by the substrate. When (B.8a) holds, the system possesses an interior fixed point at some (*D*_trap, *B*_trap) with the following properties:

- *D*_trap `>` 0: the substrate remains dysfunctional.
- *B*_trap is substantial: the bypass provides meaningful service delivery.
- *D*_vis(*D*_trap, *B*_trap) is low: the political pressure for further reform is weak.
- *B*_trap `<` *B*_max(*D*_trap): the bypass operates below its theoretical ceiling, because investment stabilises once visible dysfunction falls.

This is the bypass trap: a stable equilibrium in which the bypass is successful enough to suppress reform pressure but constrained enough by the unreformed substrate that overall performance remains well below the level achievable under a genuinely reformed architecture.

**Stability.**

The equilibrium holds itself in place through a negative feedback: if *B* rises, less is seen, *R* falls and *D* drifts upward, which lowers the ceiling on *B* again. In 20,000 combinations of parameters, the end point was the same whether the system started with little or much dysfunction (Section 6.5).

## B.3 Escape Through Exogenous Reform Pressure

Before introducing the sunset coupling, we note that the trap can also be escaped if an exogenous shock — a crisis, a scandal, an external intervention — temporarily reduces the masking coefficient *c*_vis, so that more of the dysfunction is seen. This corresponds to a temporary shift in the parameter regime that destabilises the trap equilibrium, allowing a window during which reform pressure on the substrate can break the attractor. This is the formal analogue of the "policy window" concept: a crisis temporarily changes the structural parameters of the system, making reform possible that was not possible before.

However, reliance on exogenous shocks is not a design principle. A governance architecture that can only reform itself when crises force the issue is precisely an architecture with low transition bandwidth (Section 5.1). The sunset coupling of Section 4.2 is a mechanism for *endogenising* the shock — making the bypass's own success the trigger that forces substrate reform.

## B.4 The Sunset‑Coupled Bypass

We now introduce the sunset coupling. The coupling is a mechanism that lowers the masking coefficient *c*_vis as bypass capacity *B* grows, so that success does not hide the remaining problem but shows it. (The first version of this appendix had the opposite sign in (B.9) and called *c*_vis a visibility coefficient. As written, the sunset hid more and deepened the trap.) Formally, we replace the constant *c*_vis with a function:

*c*_vis(*B*) = *c*_vis⁰ − *c*_sunset · *g*(*B* − *B*_sunset)  (B.9)

where *g*(·) is a smooth step function (e.g., a sigmoid) that is near zero when *B* `<` *B*_sunset and near one when *B* `>` *B*_sunset. The parameter *c*_sunset is how much of the masking is removed once the bypass crosses the threshold *B*_sunset, and *c*_vis⁰ is the baseline masking coefficient that operates before the sunset triggers.

The modified reform pressure becomes:

*R*(*t*) = *K*_R · *D*(*t*) · (1 − *c*_vis(*B*(*t*)) · *B*(*t*))  (B.10)

When *B* `<` *B*_sunset, the system behaves identically to the permanent bypass case and may settle into the trap equilibrium if one exists. When *B* exceeds *B*_sunset, the effective visibility of dysfunction increases sharply. Reform pressure *R* rises, driving *D* downward. As *D* falls, the bypass ceiling *B*_max(*D*) rises, allowing *B* to expand further. The positive feedback loop — higher *B* → lower *c*_vis → higher *R* → lower *D* → higher *B*_max → higher *B* — can carry the system out of the trap and toward a new equilibrium with low *D* and high *B*.

**The condition for escape.**

The argument that gave (B.8a) applies again, now with the masking that remains after the sunset. If the bypass is large enough for the sunset to stay on when the substrate works (*B*₀ `>` *B*_sunset), full functionality is stable when β · *K*_R · (1 − (*c*_vis⁰ − *c*_sunset) · *B*₀) `>` α, which can be written as

*c*_sunset `>` *c*_vis⁰ − (1 − α / (β · *K*_R)) / *B*₀  (B.11)

The sunset must remove at least as much masking as this. If β · *K*_R is below α, no sunset helps, since the substrate would not heal even if everything were seen. And if the bypass in the trap never reaches *B*_sunset, the sunset is never triggered, however strong it is.

The first version of this appendix gave another condition, containing an unspecified term for inertia, and stated that Simulation A had confirmed it by sweeping *c*_sunset. The published code contains no such sweep. In 20,000 combinations of parameters, the corrected sunset frees 59% of the cases that a permanent bypass traps (Section 6.5).

## B.5 Design Implications

The formal analysis yields three conditions for a sunset‑coupled bypass to succeed where a permanent bypass fails.

First, the sunset threshold *B*_sunset must be set *above* the level at which the bypass can be captured or reversed by the incumbent but *below* the level at which the bypass stabilises the trap equilibrium. If *B*_sunset is too low, the bypass triggers reform pressure before it has demonstrated sufficient performance to build a political coalition for substrate reform; the pressure dissipates, and the bypass is wound down or captured. If *B*_sunset is too high, the bypass settles below it, and the sunset is never triggered at all.

Second, *c*_sunset must be large enough to satisfy (B.11) for the given substrate. This means the sunset mechanism must be *institutionally credible*: it must genuinely increase the visibility of remaining dysfunction, in a way the incumbent cannot neutralise. A sunset clause that the incumbent can capture — by redefining the trigger condition, by challenging the evidence of bypass performance, or by simply ignoring the legislative mandate — has *c*_sunset ≈ 0 and will not escape the trap.

Third, the baseline parameters — particularly the substrate ceiling coefficient *c*_cap — must permit the bypass to reach *B*_sunset in the first place. If the substrate is so dysfunctional that the bypass ceiling *B*_max(*D*) lies below *B*_sunset for all attainable *D*, the bypass can never trigger the sunset, and the system is consigned to the trap permanently. In such cases, architectural reform must target the substrate directly (through a crisis window or an exogenous shock) rather than through a bypass strategy.

## B.6 Limitations

The model presented in this appendix is minimal. It abstracts away from several features of real bypass dynamics: the heterogeneity of the substrate (dysfunction is typically uneven across domains, and a bypass may relieve pressure selectively), the strategic behaviour of incumbents who may deliberately degrade the substrate to keep the bypass below *B*_sunset, and the possibility that the bypass itself becomes captured by the same interests that control the substrate. These extensions are tractable within the same modelling framework and represent directions for subsequent work. The present model captures the first‑order dynamics that distinguish permanent from sunset‑coupled bypasses, and it provides the formal underpinning for the design principle developed in Section 4.2.
