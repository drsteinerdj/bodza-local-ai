# Scope, provenance and redistribution

**Built with Qwen** · Reviewed 21 December 2026

This portfolio documents a local research evaluation. No general reuse license has been granted for the original project code, benchmark or documentation. Contact the author before redistributing these materials. Third-party rights and any applicable platform permissions remain in effect. Model responses are recorded evaluation evidence, with no separate claim of ownership.

## External components

| Component | Evidence and scope |
|---|---|
| Qwen2.5 3B Instruct | [Qwen Research License](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/blob/main/LICENSE) and [reference GGUF](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF). Research or evaluation only under the published grant. |
| Qwen2.5 Coder 3B Instruct | [Model card](https://huggingface.co/Qwen/Qwen2.5-Coder-3B-Instruct) and [reference GGUF](https://huggingface.co/Qwen/Qwen2.5-Coder-3B-Instruct-GGUF) identify the Qwen research license. |
| Dolphin 3.0 Qwen2.5 3B | The [model card](https://huggingface.co/dphn/Dolphin3.0-Qwen2.5-3b) lists [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). The [underlying Qwen family member](https://huggingface.co/Qwen/Qwen2.5-3B) has research terms. The card alone cannot resolve the licensing chain for a derivative checkpoint. |
| Hungarian morphology resources | The wider project references [UniMorph Hungarian](https://github.com/unimorph/hun/tree/20d5e04211bbab3dd689c99637356a8eab7c5fd7), derived from English Wiktionary, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The corpus is excluded. It is separate from the calibration split described in the evaluation. |

## Boundaries

This repository excludes all model files, weight updates, tokenizer assets, training corpora and third-party runtime binaries. Its Node scripts use built-in modules only. The original checkpoint is kept private. The reference download hashes in the benchmark identify comparison models, not the entire ancestry of the Bodza build.

Before any checkpoint release, verify exact donor revisions, source permissions, dataset obligations and intended use. The Qwen research terms require separate commercial licensing for commercial use. For permitted redistribution, consult the agreement for license copies, prominent modification notices, NOTICE text and documentation credit. The applicable Apache and dataset obligations must also be assessed. No clearance for commercial deployment or checkpoint redistribution is claimed here.
