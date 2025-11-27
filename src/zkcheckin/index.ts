import snarkjs from 'snarkjs';
import path from 'path';
import fs from 'fs';
import { ProofJSON } from '../types.js';
const CIRCUIT_DIR = path.join(process.cwd(), 'circuits', 'checkin');

export async function generateCheckInProof(dayCounter: number): Promise<ProofJSON> {
  const wasm = path.join(CIRCUIT_DIR, 'checkin.wasm');
  const zkey = path.join(CIRCUIT_DIR, 'checkin_final.zkey');
  if (!fs.existsSync(wasm) || !fs.existsSync(zkey)) throw new Error('Artifacts missing');
  const input = { dayCounter };
  const { proof, publicSignals } = await snarkjs.groth16.fullProve(input, wasm, zkey);
  return { proof, publicSignals };
}

export async function verifyCheckInProof(proofJson: ProofJSON) {
  const vkeyPath = path.join(CIRCUIT_DIR, 'verification_key.json');
  if (!fs.existsSync(vkeyPath)) throw new Error('vkey missing');
  const vkey = JSON.parse(fs.readFileSync(vkeyPath, 'utf8'));
  return snarkjs.groth16.verify(vkey, proofJson.publicSignals, proofJson.proof);
}

export async function rewardUser(wallet: string) {
  // reward handled off-chain or via a program; here we return a mock action
  return { wallet, rewarded: true };
}

export default { generateCheckInProof, verifyCheckInProof, rewardUser };
