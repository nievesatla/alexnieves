---
title: "Private AI for Small Teams: Maximum Security, Minimum Footprint"
description: A plan for a local, zero-egress AI setup on a Mac mini for small teams that handle sensitive data.
pubDate: 2026-08-19
---

## The problem with cloud AI

Every token you send to a cloud AI provider leaves your network. For most use cases, that's an acceptable tradeoff. For a small team handling sensitive client data, legal documents, financial records, or proprietary strategy, it isn't.

The enterprise security market has spent decades building walls around data at rest and in transit. Private AI breaks that model: now the risk is *inference*. The moment you paste a contract, a client name, or an internal memo into a cloud model, you've moved sensitive data outside your perimeter, regardless of the provider's data retention policies.

Small teams are especially exposed. They don't have legal review processes for every AI prompt. They move fast. And they're often handling the most sensitive work in an organization.

There's a better path.

## The vision: air-gapped intelligence

In October, I'm setting up a private AI system anchored by a Mac mini: a single, local machine that runs capable open-weight models entirely on-device. No data leaves the room. No API calls. No logs on someone else's server.

The goal isn't to match GPT-4 on benchmarks. The goal is:

- **Zero data egress:** inference happens on metal you own
- **Team-accessible:** runs as a local server; any team member on the same network can use it
- **Workload-appropriate:** tuned for the specific sensitive tasks the team actually does
- **Auditable:** every prompt and response can be logged locally, under your control

For small teams of 2 to 20 people, this is achievable today at a cost that would have been unthinkable two years ago.

## Hardware

A Mac mini with Apple Silicon is currently the most practical private AI node for a small team. The unified memory architecture means a 32GB or 64GB machine can run quantized 30B to 70B parameter models at useful speeds. The M-series chips handle mixed-precision inference efficiently without a discrete GPU.

**Planned build (October):**

| Component | Spec | Est. Cost |
|-----------|------|-----------|
| Mac mini | M4 Pro, 64GB RAM | ~$1,399 |
| External SSD | 2TB NVMe (model storage) | ~$120 |
| Network | Existing LAN, no change needed | n/a |
| **Total** | | **~$1,520** |

Running cost: about $5 to $8 a month in electricity. No API fees. No per-seat licensing.

## Model selection

For highly sensitive workloads, the model needs to be capable enough to be genuinely useful, small enough to run locally, and available under a license that allows private deployment.

Current shortlist:

- **Llama 3.1 70B (Q4_K_M quantized):** strong general reasoning, fits in 48GB
- **Mistral 7B / Mixtral 8x7B:** faster, lower memory, good for summarization and extraction
- **Phi-4:** Microsoft's small model, strong on structured tasks, 14B params

The right model depends on the team's primary use case. A legal team doing contract review needs different strengths than a finance team running scenario analysis.

## Odysseus: open source, privately deployed

Odysseus is an open-source project designed around private, self-hosted AI workflows. I've been contributing updates to extend it specifically for small-team, high-security environments.

### What Odysseus does

Odysseus provides a self-hosted interface layer over local LLMs. It handles prompt routing, context management, and team-level access control without any external dependencies.

### My contributions

**1. Encrypted context store.** The default Odysseus build stores conversation context in plaintext SQLite. I've updated this to AES-256 encrypted storage with per-user keys, so sensitive conversations can't be read even with direct filesystem access.

**2. Audit logging.** Added a structured audit log: every prompt, model used, user session, and timestamp is written to a local append-only log. Designed for teams that need to demonstrate compliance or review AI-assisted decisions.

**3. Air-gap mode.** Removed all telemetry and optional cloud fallback paths. The updated build makes zero outbound connections, confirmed via network monitoring. Suitable for environments where even metadata leakage is unacceptable.

**4. Team workspace isolation.** Added the concept of workspaces: isolated context environments per project or client. A team member working on Client A can't accidentally surface Client B's documents in a shared session.

### What's left

- Role-based access control (RBAC), in progress
- Document ingestion pipeline (RAG over private file stores)
- Web UI refresh for non-technical team members

## Cost to expand

### If the team grows

The Mac mini setup handles 2 to 5 concurrent users comfortably. Beyond that, you start seeing queuing delays as requests serialize.

| Scale | Recommended Path | Est. Cost |
|-------|-----------------|-----------|
| 1 to 5 users | Single Mac mini M4 Pro 64GB | ~$1,520 |
| 5 to 15 users | Add second node, load balance | +$1,520 |
| 15 to 50 users | Dedicated inference server (e.g. Lambda Labs workstation or used A100) | $8,000 to $15,000 |
| 50+ users | Private cloud or on-prem GPU cluster | Scoped separately |

For most small teams, the single-node setup runs for 3 to 5 years before hitting meaningful capacity limits.

### Ongoing costs

| Item | Monthly |
|------|---------|
| Electricity (Mac mini at ~30W avg) | ~$6 |
| Model updates (open-weight, free) | $0 |
| Odysseus hosting (self-hosted) | $0 |
| **Total** | **~$6/month** |

Compare that to $20 to $60 per user per month for cloud AI tools with data policies you don't fully control.

## Who this is for

This setup is particularly well-suited for:

- **Legal teams** handling privileged client communications
- **Financial advisors** running analysis on non-public client data
- **Healthcare practices** managing patient-adjacent workflows under HIPAA constraints
- **Consulting firms** where client confidentiality is the core product
- **Executive offices** where strategic planning can't be in a cloud provider's training pipeline

## What this isn't

This isn't a replacement for every AI use case. For general research, drafting public-facing content, or tasks with no data sensitivity, cloud models are faster, cheaper, and more capable at the frontier. Private AI is for the workloads where the alternative is not using AI at all.

## Next steps

- [ ] Mac mini arrives in October: stand up base Ollama + Odysseus stack
- [ ] Test Llama 3.1 70B inference speed for target workloads
- [ ] Merge encrypted context store PR into Odysseus main
- [ ] Document team onboarding flow
- [ ] Publish updated Odysseus fork with air-gap mode

*This is an evolving thought piece. Updates as the build progresses.*
