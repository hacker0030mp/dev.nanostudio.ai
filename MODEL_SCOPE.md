# Nano model scope and source audit

Original uploaded model source is preserved in `model/reference/`.
The source set contains Model.cs, model.c, model.cpp, model.lua, model.luau, model.py and data.txt. The implementations use character-context transition probabilities (a small Markov chain). This is useful as a toy text generator, but not semantic reasoning or an advanced coding model.

Nano AI Advanced v2.0 uses deterministic rules/templates plus a searchable lesson library. File attachments are saved and common text/code formats are indexed. This is retrieval/storage, not neural model training.

A genuine private coding model requires a model architecture, tokenizer, substantial licensed training corpus, training pipeline, model weights, inference runtime, evaluation/benchmark suite, hardware planning, and security review. Until those exist and pass tests, do not claim a private LLM exists.
