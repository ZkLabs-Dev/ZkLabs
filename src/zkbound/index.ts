import { poseidonHash } from '../core/poseidon.js';
import { ProofJSON } from '../types.js';
import snarkjs from 'snarkjs';
import path from 'path';
import fs from 'fs';
import { postMemo, getConnection } from '../core/solana.js';
import { Keypair, Connection } from '@solana/web3.js';

const CIRCUIT_DIR = path.join(process.cwd(), 'circuits', 'zkbound');

export async function generateCommitment(deviceId: string, walletPubkey: string) {
  const h = await poseidonHash([deviceId, walletPubkey]);
  return h;
}

export async function proveBinding(commitment: string) : Promise<ProofJSON> {
  const wasm = path.join(CIRCUIT_DIR, 'zkbound.wasm');
  const zkey = path.join(CIRCUIT_DIR, 'zkbound_final.zkey');
  if (!fs.existsSync(wasm) || !fs.existsSync(zkey)) {
    throw new Error('Circuit artifacts not found. Run `npm run compile:circuits`');
  }
  const input = { commitment };
  const { proof, publicSignals } = await snarkjs.groth16.fullProve(input, wasm, zkey);
  return { proof, publicSignals };
}

export async function verifyBindingProof(proofJson: ProofJSON) {
  const vkeyPath = path.join(CIRCUIT_DIR, 'verification_key.json');
  if (!fs.existsSync(vkeyPath)) throw new Error('vkey missing');
  const vkey = JSON.parse(fs.readFileSync(vkeyPath, 'utf8'));
  return snarkjs.groth16.verify(vkey, proofJson.publicSignals, proofJson.proof);
}

export async function bindOnChain(commitment: string, proofJson: ProofJSON, signer: Keypair, rpc = undefined) {
  const conn: Connection = getConnection(rpc);
  const memo = JSON.stringify({ type: 'zkbound_bind', commitment, proof: proofJson });
  return postMemo(conn, signer, memo);
}

export default { generateCommitment, proveBinding, verifyBindingProof, bindOnChain };
