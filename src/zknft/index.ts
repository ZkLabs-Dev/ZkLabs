import snarkjs from 'snarkjs';
import path from 'path';
import fs from 'fs';
import { ProofJSON } from '../types.js';

const CIRCUIT_DIR = path.join(process.cwd(), 'circuits', 'trait');

export async function commitTraits(traits: string[]): Promise<string> {
  // commit is poseidon of trait strings
  const poseidon = (await import('../core/poseidon.js')).poseidonHash;
  const commit = await poseidon(traits);
  return commit;
}

export async function generateTraitRevealProof(traits: string[], traitIndex: number): Promise<ProofJSON> {
  const wasm = path.join(CIRCUIT_DIR, 'trait.wasm');
  const zkey = path.join(CIRCUIT_DIR, 'trait_final.zkey');
  if (!fs.existsSync(wasm) || !fs.existsSync(zkey)) throw new Error('Artifacts missing');
  const input = { traits, traitIndex } as any;
  const { proof, publicSignals } = await snarkjs.groth16.fullProve(input, wasm, zkey);
  return { proof, publicSignals };
}

export async function verifyTraitRevealProof(proofJson: ProofJSON) {
  const vkeyPath = path.join(CIRCUIT_DIR, 'verification_key.json');
  if (!fs.existsSync(vkeyPath)) throw new Error('vkey missing');
  const vkey = JSON.parse(fs.readFileSync(vkeyPath, 'utf8'));
  return snarkjs.groth16.verify(vkey, proofJson.publicSignals, proofJson.proof);
}

export default { commitTraits, generateTraitRevealProof, verifyTraitRevealProof };
