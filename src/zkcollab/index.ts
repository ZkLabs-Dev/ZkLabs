import snarkjs from 'snarkjs';
import path from 'path';
import fs from 'fs';
import { ProofJSON } from '../types.js';

const CIRCUIT_DIR = path.join(process.cwd(), 'circuits', 'collab');

export async function addContribution(user: string, value: number) {
  // For demo, just return a record
  return { user, value, timestamp: Date.now() };
}

export async function generateScoreProof(user: string): Promise<ProofJSON> {
  const wasm = path.join(CIRCUIT_DIR, 'collab.wasm');
  const zkey = path.join(CIRCUIT_DIR, 'collab_final.zkey');
  if (!fs.existsSync(wasm) || !fs.existsSync(zkey)) throw new Error('Artifacts missing');
  const input = { user };
  const { proof, publicSignals } = await snarkjs.groth16.fullProve(input, wasm, zkey);
  return { proof, publicSignals };
}

export async function verifyScoreProof(proofJson: ProofJSON) {
  const vkeyPath = path.join(CIRCUIT_DIR, 'verification_key.json');
  if (!fs.existsSync(vkeyPath)) throw new Error('vkey missing');
  const vkey = JSON.parse(fs.readFileSync(vkeyPath, 'utf8'));
  return snarkjs.groth16.verify(vkey, proofJson.publicSignals, proofJson.proof);
}

export default { addContribution, generateScoreProof, verifyScoreProof };
