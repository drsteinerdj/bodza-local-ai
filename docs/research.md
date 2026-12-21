# Bodza research notes · Compression, verification and feedback

**Built with Qwen** · [Project](../README.md) · [48 paired score records](../benchmark/research.csv)

I proposed three directions for Bodza: sharing weight patterns, checking what compression changes, and letting context determine how matrix outputs combine. I used ChatGPT, Codex and Claude to develop and evaluate these ideas. HMW, LLV and DLMF are working names for these experiments. This case study makes no claim of scientific priority.

## How the experiments were scored

The initial experiments used 168 training examples and 24 development examples. The evaluation set comprised eight Hungarian and eight English passages. Each had three questions with yes, no and unknown targets. The score counts correct first tokens selected greedily from the **full vocabulary**. The initial evaluation ran on three CPU threads with 512 tokens of context. The same 48 questions were reused for later comparisons, so the follow-up is exploratory.

This protocol is separate from the [30 Hungarian, 30 English and three JavaScript tasks](method.md). The scores cannot be pooled. The CSV contains a one for each correct first token and a zero for each miss. Gains and losses compare each row to the baseline of its own run.

| Configuration | Correct /48 | Gained | Lost |
|---|---:|---:|---:|
| Initial baseline | 27 | — | — |
| HMW across all feed-forward blocks, Q8_0 export | 0 | 0 | 27 |
| HMW across all feed-forward blocks, direct operator | 0 | 0 | 27 |
| HMW in blocks 1 and 35 | 22 | 4 | 9 |
| Restored file with strict fallback | 27 | 0 | 0 |
| DLMF feedback | 28 | 3 | 2 |
| v0.7 baseline | 27 | — | — |
| v0.7 direct Q8_0 | 30 | 5 | 2 |
| v0.7 HMW followed by Q8_0 | 30 | 6 | 3 |

## HMW · Hierarchical Meta-Weights

**Question.** How much of the model can be represented by shared patterns plus local corrections?

The first prototype grouped neurons and approximated feed-forward weights using a shared basis, parent coefficients and local differences. Replacing the feed-forward layers throughout all 36 blocks destroyed performance on this task. Restricting the intervention to two blocks recovered much of the score but still fell below baseline.

A separate v0.7 experiment targeted only the two FP16 matrices in block 35. It fitted five ternary components per group of 64 weights, then exported the approximation as Q8_0. A matched control quantized those same two matrices directly. Both executable files shrank from 2,219,831,552 to 2,194,764,032 bytes (1.13%). Both scored 30/48. The HMW path fixed one more answer and broke one more. The simpler control remains the more convincing choice here.

## LLV · Lossless Logical Verification

**Question.** Can we recover the original bytes and detect changes to the computation?

The file audit recovered all 435 tensors, with zero differing bytes across 2,219,831,552 bytes. The archive and manifest used 2,166,380,249 bytes, a 2.41% saving before restoration. The restored GGUF still required its original size. The v0.7 two-matrix exact residual package, by contrast, needed 67,114,398 bytes for 53,477,376 original bytes.

At runtime, strict verification reverted to the original state on all 217 calls. Every first token matched the baseline, including the 21 wrong ones. Byte reconstruction, equivalent outputs and correct reasoning are three distinct properties. The test only established exact restoration for this file and matching first tokens under fallback.

## DLMF · Dynamic Language-Matrix Fusion

**Question.** Can the current language state guide how two local matrix operations contribute to a prediction?

In block 35, the prototype computed context-dependent mixing weights, combined the two outputs, checked numerical limits and fed a bounded update back into the state. All 217 calls reached the four-iteration cap. Convergence was not established. Three wrong answers became correct and two correct answers became wrong. A net gain of one on a reused set is weak evidence.

## What to try next

Freeze the settings, use new passages, and compare direct quantization and HMW under the same byte budget. Track gains and regressions by passage. Measure decoding latency in interleaved runs and log how often feedback converges before its limit.

The archived scores support a paired audit via `node --test`. The original checkpoints, research runtime and training materials remain private. The live demo contains two Hungarian solvers only.
