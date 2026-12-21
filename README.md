# Bodza · Local AI for Hungarian tasks

**Built with Qwen** · CPU only · 3.4B parameters · Project concept and direction by Dávid Szabó

Can a local language model handle Hungarian time arithmetic more reliably with a small amount of task-specific code? On a fixed set of 30 Hungarian prompts, enabling Bodza's modules raised the score from **8 to 17**. Nine answers improved and none regressed.

[English project brief (PDF)](docs/bodza-english.pdf) · [Explore the recorded answers](docs/index.html) · [Hungarian project brief (PDF)](docs/bodza-hu.pdf) · [Evaluation protocol](docs/method.md) · [Licensing and provenance](docs/rights.md)

## Try two solvers in under a minute

With Node.js 22 or newer, run these commands from the repository root. No package installation, GPU, API key or model download is needed.

```sh
node src/demo.mjs
node src/demo.mjs "22:57 után 92 perccel mennyi az idő?"
node --test
```

The example asks for the time 92 minutes after 22:57. The solver returns **00:29**. Try a different start time or duration. Unsupported questions fall through to a message explaining where inference would take over.

For a side-by-side comparison, download the repository ZIP, extract it and open **docs/index.html** locally. GitHub displays the HTML source. The offline viewer lets you filter to changed scores and inspect all 252 recorded answers. Model output is displayed as text.

## Results on this machine

| Configuration | Hungarian /30 | English /30 | JS cases /12 | Tokens/s | Peak MiB |
|---|---:|---:|---:|---:|---:|
| Bodza with modules | **17** | 19 | 12 | 9.90 | 2413 |
| Same Bodza weights, modules off | 8 | 18 | 10 | 7.74 | 2390 |
| Qwen2.5 3B Instruct | 8 | 18 | 12 | 8.36 | 2302 |
| Qwen2.5 Coder 3B Instruct | 9 | 14 | 12 | 9.08 | 2315 |

The first two rows isolate the module switch. All four runs used four CPU threads. Three short speed samples cannot establish a causal speedup. The coding score covers three functions with four cases each.

## My role and AI assistance

I proposed Bodza, set the goals and directed the project. I relied on ChatGPT, Codex and Claude to turn the idea into working code, run experiments and tests, and prepare the documentation.

## How Bodza works

Bodza combines Hungarian task recognition with local inference. Two weight matrices in the final transformer block were calibrated. The comparison above measures the effect of enabling the modules with those weights held fixed.

| Path through Bodza | Hungarian hits | Example |
|---|---:|---|
| Direct computation | 9/9 | Time offsets, sorting, discounts, ordering |
| Morphology-guided decoding | 1/2 | Hungarian case inflection |
| Standard generation | 7/19 | Recall, translation, JSON extraction |

A practical failure surfaced in all three Hungarian JSON extraction prompts. The model used the fruit name as a key instead of producing the requested fields. The next experiment should test schema validation on fresh prompts.

## Research experiments

I proposed three experiments in weight compression (HMW), restoration checks (LLV) and context-dependent feedback (DLMF). A separate 48-question evaluation exposed the limits of each approach. Broad compression scored 0/48. In a narrower follow-up, both HMW and direct Q8_0 quantization scored 30/48. Feedback gained three answers and lost two relative to its baseline.

[Read the research notes](docs/research.md) · [Inspect the paired results](benchmark/research.csv)

## Repository scope

- [Two live solvers](src/quantities.mjs) extracted from the Hungarian runtime.
- [Frozen tasks](benchmark/tasks.mjs), [recorded outputs](benchmark/runs.json), [scoring](benchmark/score.mjs) and [checks](tests/replay.test.mjs).
- [Offline viewer generator](benchmark/report.mjs). Run `node benchmark/report.mjs` to rebuild it.

This is an evaluation and engineering portfolio. You can run the included solvers and audit the published scores. A fresh end-to-end inference run requires private weights, additional modules and the original runtime. No weights or training data are included.
