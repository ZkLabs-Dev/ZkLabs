# ZkLabs SDK
![ZkLabs banner](public/banner.jpg)

# Overview
--------

ZkLabs SDK is a TypeScript monorepo providing building blocks for server-side, zk-enabled applications on Solana. It bundles cryptographic primitives (Poseidon), Solana helpers, circuit-ready utilities for zk-bound proofs, NFT tooling, and vault primitives. The repository includes Circom circuits, helper scripts for compilation, and example integrations.

This README is written for backend/web3 engineers who will integrate the SDK into production services, run CI builds, and operate circuit compilation pipelines. Note: references to `zkcheckin` and `zkcollab` have been removed from the public documentation as requested.

# Repository layout
-----------------

- `src/core/` — low-level primitives and helpers (e.g., `poseidon.ts`, `solana.ts`).
- `src/zkbound/` — helpers to construct inputs, witnesses, and verification flows for zk-bound proofs.
- `src/zknft/` — utilities for zk-friendly NFT metadata, commitments, and serialization.
- `src/zkvaults/` — vault primitives and server-side helpers for deposit/withdraw flows secured by zk proofs.
- `circuits/` — Circom sources (`*.circom`) and generated artifacts (`*.wasm`, `*_final.zkey`, `*_verification_key.json`).
- `examples/` — minimal runnable examples demonstrating `zkbound` and `vault` usage.
- `scripts/` — automation scripts: `compile-circuits.js`, `ensure-circuits-artifacts.js`.

# Design & intended usage
-----------------------

- Server-first: SDK is optimized for backend services that prepare witnesses, issue proofs, and verify proofs off-chain and/or on-chain.
- Deterministic builds: Circuits, wasm, zkeys, and verification keys are treated as build artifacts; a reproducible pipeline (CI) is recommended.
- Minimal on-chain footprint: verification keys are exported as JSON to be consumed by on-chain programs or external verifiers.

Key modules and responsibilities
--------------------------------

- `core/poseidon.ts` — fast Poseidon hash wrapper (used for commitments). Use for deterministic hashing in witness generation.
- `core/solana.ts` — wrappers over `@solana/web3.js` for serialization, transaction construction, and borsh helpers.
- `zkbound/` — helpers to map domain objects to circuit inputs, construct witnesses, and run local verification using `snarkjs` verification keys.
- `zknft/` — utilities for NFT commitments and on-chain-friendly encodings.
- `zkvaults/` — helpers to manage vault state transitions and generate appropriate proof inputs for deposit/withdraw flows.

# Circuits & build artifacts
--------------------------

Circuits live in `circuits/`. The repository includes scripts to compile circuits and to ensure a powers-of-tau (`pot12_final.ptau`) is present. The build process produces:

- `*.wasm` — circuit wasm used for witness generation.
- `*_final.zkey` — proving key.
- `*_verification_key.json` — verification key for use with `snarkjs` or on-chain verifiers.

The `scripts/compile-circuits.js` script invokes `circom` and `snarkjs` and copies expected artifacts to the top-level `circuits/` directory for convenience.

# Requirements
------------

- Node.js >= 16 (CI images: use official Node 18/20 images for production builds).
- `circom` (for circuit compilation). Install from upstream: https://docs.circom.io/
- `snarkjs` (used by scripts; run via `npx snarkjs` or install globally).
- Recommended: containerized build environment to isolate `circom` and `snarkjs` versions.

# Quickstart (developer)
----------------------

Install dependencies and run the standard build pipeline locally:

```powershell
npm install
npm run prepare:circuits    # checks for pot file and prints instructions if missing
npm run compile:circuits    # requires circom + snarkjs on PATH
npm run build               # ts build via tsup
npm run test                # run unit tests
```

If `snarkjs` is not installed globally, either install it (`npm i -g snarkjs`) or update `scripts/compile-circuits.js` to call `npx snarkjs`.

# Examples
--------

- Run zk-bound example (server-side witness generation demo):

```powershell
npm run example:zkbound
```

- Run vault demo:

```powershell
npm run example:vault
```

# CI & reproducible builds (recommended)
------------------------------------

- Use a pinned container (Docker) that contains the required `circom` and `snarkjs` versions. This avoids 'works-on-my-machine' problems.
- Cache `node_modules` in CI but treat `circuits/artifacts` as build artifacts to be versioned or uploaded to artifact storage (e.g., S3, GitHub Actions artifacts).
- Steps for a CI job:
	1. Checkout
	2. Install Node
	3. Install `circom` and `snarkjs` (or use a prebuilt container)
	4. `npm ci`
	5. `npm run compile:circuits`
	6. `npm run build`
	7. Run tests and publish artifacts

# Security considerations and operational notes
-------------------------------------------

- Secret handling: proving keys (`*_final.zkey`) are sensitive. Do not store final proving keys in public artifact caches unless intentionally public. Treat them as build secrets when necessary.
- Verification keys (`*_verification_key.json`) can be public and are safe to include with client/verifier code.
- Powers of Tau: follow best-practices for generating or obtaining a trustworthy pot file. If you perform a local ceremony, document it and keep the transcript.
- Determinism: Ensure consistent versions of `circom`, `snarkjs`, and any wasm toolchain across CI and dev environments to prevent mismatched artifacts.

# API surface & integration notes
------------------------------

This SDK is primarily a collection of helper functions rather than a heavy runtime. Typical server flow:

1. Map your domain object to circuit inputs with helpers in `src/zkbound`.
2. Generate witness with the supplied `.wasm` and input JSON (use `snarkjs` or a JS witness generator).
3. Produce a proof using the proving key (`*_final.zkey`).
4. Verify locally with `snarkjs` and/or send proof + public signals on-chain or to verifier services.

# Example (high-level pseudo):

```ts
import { buildInputs } from './src/zkbound';
import { generateWitness, prove } from './scripts/witness-utils';

const inputs = buildInputs(myDomainObject);
const witness = await generateWitness('circuits/zkbound.wasm', inputs);
const proof = await prove('circuits/zkbound_final.zkey', witness);
// verify with snarkjs and/or submit proof to on-chain program
```

Note: concrete helper functions for witness generation/proof in the repo are illustrative; adapt to your pipeline (native `snarkjs` calls, dedicated WASM-based witness runner, or a containerized helper).

 
# Contributing
------------

- Use feature branches and open PRs. Include unit tests for behavior and integration tests for proof generation where applicable.
- When changing circuits, include the compiled artifacts or update CI to regenerate them. Document circuit version bumps in the changelog.

# License
-------

See `LICENSE` in the repository root.

# Support
-------

Open issues for bugs, feature requests, or help with integration. For operational questions about running circuits in CI, include your CI config and exact `circom`/`snarkjs` versions.

# -- ZkLabs SDK Team

