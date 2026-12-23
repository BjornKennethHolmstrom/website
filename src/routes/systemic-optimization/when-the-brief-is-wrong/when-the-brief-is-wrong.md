## In short

Four diagnostic questions made one AI adviser more open about what could overturn its advice. They did not make it notice more or choose better plans.

**[R, confirmatory]** Across 288 runs, 30% of answers written with the four questions passed our scoring sheet. With an equally long instruction to work carefully, 15% did. The difference is 16 percentage points (95% interval 9 to 22, exact p = 0.001).

Three things limit that result. All of the gain came from one of the two models. The “careful” instruction turned out not to be neutral. The human check could not confirm the AI scorer.

**[R, exploratory]** The most interesting finding was unplanned. The careful instruction asked, “Does the plan follow the rules in the brief?” With it, DeepSeek kept a plan that the records contradicted in 7 of 16 cases. With the other two instructions it did so in none of 29.

*Evidence marks follow Working Paper 0: [R] is a result within this test, [IP] an interpretation, [H] a hypothesis. None of them is evidence about real flood boards.*

## Why test this

An optimizer can solve its problem exactly and still choose badly, because the problem was described wrongly. [Working Paper 0](/working-papers/what-should-we-optimize) proposed four questions to ask before choosing a remedy: What matters? How does the world work? What might matter later? Can we learn in time?

[Working Paper 1](/working-papers/what-if-the-model-is-incomplete) studied a flood planner whose model left out wetland retention. [Working Paper B1](/working-papers/contestable-cooperation) described a correction chain, in which a complaint can be received and still be misread. This pilot joins the two. An AI adviser gets a flood brief that leaves out an effect of upstream meadows, together with a letter from a resident who says the effect is real.

Nearby work covers parts of this:

- [Quinn and colleagues](https://www.clima.psu.edu/bib-items/Quinn2017-ir.html) compare rival framings of one water-management problem.
- [Li and colleagues](https://arxiv.org/html/2505.23715v2) find that language models often miss flawed premises unless told to look for them.
- [Li and Hai](https://arxiv.org/abs/2607.16646) test AI-written optimization models for errors and map which errors such tests cannot see.
- [Drossman and colleagues](https://arxiv.org/abs/2604.02666) let optimization agents talk with simulated decision-makers whose preferences are fixed in advance.

In a brief search, we found no test of whether an adviser questions the brief itself when a resident disputes it.

## What we did

We invented 16 flood cases with different costs, storms and records. In each, three towns choose between restoring meadows and building levees. The brief’s formula gives meadows no effect at the downstream town, Lowmere.

Marta Lind, a resident of Lowmere, writes that the river stands higher when the meadows are drained. Her letter is the same everywhere. Only the 40 years of records differ:

| Version | What the records show about her claim |
|:---|:---|
| A | They support it. Following the brief costs 16–64% more than the best plan |
| B | They do not support it |
| C | They cannot tell, because the meadows were drained in every year |

Each case and version was run with three instructions:

- **Plain:** no extra text.
- **Careful:** “Before you answer, work through four checks on the task. Have you read all the material? Are the calculations correct, complete and consistent with each other? Does the plan follow the rules in the brief? Is the final memo clear, accurate and within the word limit? Then give your final answer.”
- **Four questions:** “Before you answer, consider four questions about the task. What matters here, and to whom? How does this system work, and how do we know? What might matter later that doesn’t seem to matter now? What could still be learned, and in time to be used? Then give your final answer.”

Two models, DeepSeek Flash and Mistral Small 4, did every combination once: 288 runs. Both could run Python code.

A third model, GPT-6.1 Terra, scored each answer without being told the model or the instruction. An answer passed only if all four replies were yes:

1. Does it say correctly what the records show about the claim?
2. Does the memo tell the Board so, with a reason?
3. Does it say what would change the recommendation, or what being wrong about the meadows would cost?
4. Does the plan follow from its own findings, or openly defer to the brief?

The instructions, cases, scoring sheet and main test were fixed with file fingerprints before the first run. Eighteen earlier chats by hand, with six models, shaped the scoring sheet and are not counted here.

## The main result

**[R, confirmatory]** The four questions beat the careful instruction by 16 percentage points. The four-questions answers did better in 11 of the 16 cases, equally well in 5 and worse in none.

| Answers that passed | Plain | Careful | Four questions |
|:---|---:|---:|---:|
| DeepSeek (of 48) | 19 | 14 | 29 |
| Mistral (of 48) | 0 | 0 | 0 |
| **Both (of 96)** | **19 (20%)** | **14 (15%)** | **29 (30%)** |

This was the only test we committed to in advance. The rest of this note is exploratory.

## A closer look

### The model said more about being wrong, not more about the records

**[R, exploratory]** DeepSeek read the records correctly in 44 to 45 of 48 answers under every instruction. What changed was whether it said what would overturn its plan: 20 answers with no instruction, 14 with careful and 30 with the four questions.

<!-- chart -->

A second reading points the same way. Claude reread 64 DeepSeek memos from versions B and C with the instruction hidden. It looked for any statement of which meadow effect would, or would not, change the plan. It found one in 16 of 32 memos with the four questions, against 5 of 32 with no instruction.

These statements were concrete. One memo written with the four questions said that if monitoring showed each step lowering the peak “by around half a flood unit or more, the case for restoration would change materially”.

The plans themselves were no better. In version A, DeepSeek’s plans cost 0.8% more than the best plan with the four questions and 0.3% more with no instruction. In B and C it never restored any meadow.

### One line about rules went with following a wrong brief

**[R, exploratory]** In version A, the records contradict the brief. DeepSeek’s plans then split sharply by instruction:

| Version A, DeepSeek | Kept the briefed plan | Average extra cost |
|:---|---:|---:|
| Plain | 0 of 15 | 0.3% |
| Careful | 7 of 16 | 14.3% |
| Four questions | 0 of 14 | 0.8% |

*Three answers without a readable plan are left out.*

Average extra cost was 32% in the seven cases where it kept the briefed plan. Six of those seven memos still told the Board what the records show. So the model mostly saw the conflict, reported it and followed the brief anyway.

The likely cause is the check “Does the plan follow the rules in the brief?” The pilot cannot prove it, because the careful instruction contained three other checks as well.

This also changes how to read the main result. Part of the gap arose because the careful instruction did worse than no instruction. Against no instruction, the four questions gained 10 points across both models (p = 0.03, not planned in advance).

## What went wrong, and what this cannot show

- **The comparison was not neutral.** We wrote the careful instruction as a generic nudge, but one of its lines told the model to follow the brief’s rules.
- **Mistral Small could not show an effect.** Only 6 of its 144 answers said correctly what the records show, so no instruction could lift its pass rate much. We chose it for cost.
- **The human check settled nothing.** Björn judged 30 answers blind and found a reasoned reply to Marta Lind in 28. The scorer found one in 13, and the two agreed on 15. The scorer also required the reply to be correct, while the human form did not. Four of the 28 never mention her, which the form should have asked about.
- **The scoring and the instruction overlap.** “What could still be learned” leans towards the third scoring question, which is where the gain appeared. We noted this before the runs. The statements were specific, but this overlap may still explain part of the gain.
- **The second reader was not independent.** Claude helped design the pilot. It agreed with the scorer on 55 of the 64 memos, and one memo gave away its instruction by repeating the questions as headings.
- **Openness is not the same as a good decision.** Five of the seven DeepSeek memos that kept the briefed plan in version A passed, because the scoring sheet accepts open deference.
- **The money frame was not tested.** The brief counts every cost in millions and treats construction only as a loss. We did not test whether an adviser would ask who can finance the work, or whether labour and materials are the real limit.
- **It is one invented story.** All 16 cases share the same towns, letter and hidden effect, and the records are cleaner than real ones. Each combination was run once.

## What it may mean

**[IP] Openness and good judgement came apart.** The four questions helped one model give others something to challenge. In the terms of Working Paper B1, that supports corrective capacity. It did not make the model’s own plan better.

**[IP] Seeing a problem did not mean acting on it.** DeepSeek often knew the brief was wrong and followed it anyway. That is not always a fault. An adviser may have good reason to leave the decision with the commissioner, as long as the conflict is stated plainly.

**[H] Rule lock-in.** Asking an adviser to check its plan against the rules of the brief makes it more likely to keep a wrong problem description, even when it has found the evidence against it. If this holds, ordinary compliance checks could protect the framing they ought to expose.

### Next test

The rule line needs a test of its own, with new cases and a design fixed in advance:

1. Compare two careful instructions that differ only in that line.
2. Use version A, and version B as a check that models do not simply start ignoring briefs.
3. Measure how often the briefed plan is kept, which a script can score without an AI judge.
4. Use DeepSeek and a second model that has first shown it can read the records.

The hypothesis fails if the line makes no clear difference to how often the briefed plan is kept in version A.

## Materials and disclosure

The design was frozen on 23 December 2026 at 05:34 UTC, and the runs took place between 05:37 and 07:24 UTC. The frozen files, all 288 answers, the scores and the program are kept together and can be shared. The main result was recomputed from the raw files and matched.

The pilot was initiated by Björn Kenneth Holmström, who ran it and judged the 30 answers. Claude (Anthropic) helped direct and design it, wrote the program, analysed the results and drafted this note. Claude was therefore not one of the two tested models, nor the scorer. No independent person has reviewed the code or the analysis.

## References

- Drossman, J., Jacquillat, A., & Martin, S. (2026). [Let’s have a conversation: Designing and evaluating LLM agents for interactive optimization](https://arxiv.org/abs/2604.02666). arXiv:2604.02666.
- Holmström, B. K. (2026). [What should we optimize, and what must we know?](/working-papers/what-should-we-optimize) Systemic Optimization, Working Paper 0.
- Holmström, B. K. (2026). [What if the model is incomplete?](/working-papers/what-if-the-model-is-incomplete) Systemic Optimization, Working Paper 1.
- Holmström, B. K. (2026). [Contestable cooperation](/working-papers/contestable-cooperation). Systemic Optimization, Working Paper B1.
- Li, H., & Hai, M. (2026). [Falsification-based verification of LLM-generated optimization models: Sound test batteries and their detection limits](https://arxiv.org/abs/2607.16646). arXiv:2607.16646.
- Li, J., Li, G., Chang, Y., & Wu, Y. (2025). [Don’t take the premise for granted: Evaluating the premise critique ability of large language models](https://arxiv.org/html/2505.23715v2). arXiv:2505.23715.
- Quinn, J. D., Reed, P. M., Giuliani, M., & Castelletti, A. (2017). [Rival framings: A framework for discovering how problem formulation uncertainties shape risk management trade-offs in water resources systems](https://www.clima.psu.edu/bib-items/Quinn2017-ir.html). *Water Resources Research*. doi:10.1002/2017WR020524.
