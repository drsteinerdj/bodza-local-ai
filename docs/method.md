# How to read the evaluation

**Built with Qwen** · 21 December 2026 · [Back to project](../README.md)

## System under test

The Bodza build pipeline uses Qwen2.5 3B Instruct and donor weights from Dolphin and Qwen2.5 Coder. The calibrated v6 file uses the Qwen2 architecture with 36 transformer blocks, 435 tensors and 3,397,103,616 parameters. The GGUF uses mixed precision (Q4_K_M with two FP16 replacements).

The calibration objective was to reduce unjustified unknown answers. The training split contained 342 examples and the development split contained 108. The selected checkpoint was step 28. The update ranks were 8 for `blk.35.attn_output.weight` and 4 for `blk.35.ffn_down.weight`. The other 433 tensors were preserved at this step. Both Bodza runs used the same calibrated file, so these results do not isolate the effect of training.

## Paired evaluation

The [task file](../benchmark/tasks.mjs) was fixed before comparison. The tests verify its SHA-256 digest. Each run used the same ordered set of 30 Hungarian questions, 30 English questions and 3 coding prompts. Each new task reset conversation state. The two-turn recall prompts kept context within the task. Automatic model switching was disabled.

The host used an Intel Core i7-6820HQ, four CPU threads, no GPU offload, Node.js 24.14.0 and node-llama-cpp 3.22.4. Context size was 2,048 tokens, temperature zero, memory mapping disabled. Output caps were 80 tokens for language tasks and 240 for code. [Run metadata](../benchmark/results-hu.csv) includes hashes and UTC start times. [Reference revisions](../benchmark/references.json) identify both Q4_K_M downloads.

## Audit without inference

1. Run `node --test`. The tests recompute language scores from the stored, formatted answers. String matching ignores case but accepts no synonyms. JSON must parse and match the expected structure and types.
2. The original Deno grader checked each function against four inputs and rejected input mutation. The replay counts recorded Boolean verdicts. It never evaluates model-generated source code.
3. Two extracted routines run directly against six routed time and sorting examples. Those routines expect normalized lowercase Hungarian. They cover a limited grammar and can miss or misinterpret unusual phrasing.
4. Run `node benchmark/report.mjs` and open [the report](index.html). The change filter compares points between the first two runs only.

## Reading the differences

The nine improved Hungarian answers comprised three sorting tasks, two time calculations, two percentage problems, one inflection and one ordering question. Nine direct solutions and nine improvements are different sets. One time question was already correct without modules. One improvement used morphology. The third percentage prompt went through generation and failed.

The one-point English difference occurred on recall. The two extra JS cases came from collapsing adjacent duplicates. Neither difference demonstrates general superiority. Each language category has only three examples. A larger independent holdout would be needed for general claims.

Speed is the median of three 64-token generation samples, excluding time to first token. Peak memory is the process high-water mark. Background load varied and run order was fixed. No speed gain is attributed to the modules.
