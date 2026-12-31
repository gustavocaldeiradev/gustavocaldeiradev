![GCDEV Compute Cluster — a coordinator connected to three PCs on a local network](./cluster.svg)

**[Português](./README.md) | English**

# GCDEV Compute Cluster

## Multiple PCs. One dashboard.

**In development for Windows 10 and 11 x64** · **Alpha 0.3.0** · Updated December 31, 2026

Your PC is busy analysing code. The PC in your living room is idle. What if you could put the second machine to work without leaving your desk?

I am developing **GCDEV Compute Cluster**, an application that connects computers on a local network and coordinates computing and artificial intelligence tasks from a single dashboard. The goal is to make better use of the hardware we already own, including older computers.

## Project evolution

| Version | Key milestones |
| --- | --- |
| Alpha 0.1 | Initial distributed computing foundation, with a coordinator, local network agents and temporary computer pairing. |
| Alpha 0.2 | Improvements to node communication, persistent authorisations, automatic reconnection, task distribution and local Ollama integration. |
| **Alpha 0.3.0** | AI teamwork, with multiple models contributing to an integrated answer; improved memory management, monitoring and connection recovery after IP address changes. |

## What Alpha 0.3.0 can already do

- Connect computers on a local network, with discovery, authorised pairing and automatic reconnection.
- Distribute CPU calculations across machines and compare the performance of the main PC with the cluster using prime-number and fractal-generation benchmarks.
- Monitor CPU, RAM and, where sensors and counters are available, GPU, VRAM and temperatures.
- Discover and select local Ollama models on each computer.
- Run independent AI requests in parallel, selecting up to 16 computers per batch.
- Create an AI team with a coordinator and up to five selected agents, assigning different profiles to each model.
- Control how long models remain in memory and receive warnings when available RAM is low.
- Use a local API as the foundation for future GCdev AI integration.

## One request, three computers

Alpha 0.3.0 introduces a collaborative workflow between AI models:

| Stage | Task |
| --- | --- |
| 1. Initial solution | The coordinator's AI model proposes a solution. |
| 2. Parallel review | Other models analyse the proposal, look for problems or suggest tests. |
| 3. Integrated answer | The coordinator gathers the contributions and asks its model for a final response. |

A machine without a dedicated graphics card can also participate in tasks suited to its resources. The models and hardware used can differ from one computer to another.

## First real-world milestone: three computers connected

On December 31, 2026, I successfully connected three computers to GCDEV Compute Cluster in my test environment, with the cluster operational. This is an important step: the concept of coordinating multiple machines from a central point is moving beyond the idea stage.

The next goal is to carry out more extensive performance, stability and model collaboration tests on real hardware.

## What it does not do yet

The cluster distributes tasks and coordinates independent models; it does not physically combine RAM or VRAM from multiple computers into a single memory pool. It does not yet split a single AI model across machines or perform distributed training. Code and tests suggested by the models are not executed automatically and should be reviewed.

## Next steps

- Improve stability and task recovery after failures.
- Enhance scheduling and management of available resources.
- Measure performance across different CPU and GPU combinations.
- Integrate GCdev AI with the cluster to support software development projects.
- Investigate distributed inference and training possibilities in the long term.

## Project status

GCDEV Compute Cluster is in **Alpha and active development**. This page is for information only: it is not a public release of the application, source code or installers.

**What task would you give your second PC?** [Follow the project's development on my GitHub profile](https://github.com/gustavocaldeiradev).

— Gustavo Caldeira
