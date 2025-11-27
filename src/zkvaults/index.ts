import { poseidonHash } from '../core/poseidon.js';
import snarkjs from 'snarkjs';
import path from 'node:path';
import fs from 'node:fs';
import { Keypair } from '@solana/web3.js';
import { postMemo, getConnection } from '../core/solana.js';
import { VaultRecord, ProofJSON } from '../types.js';

// Circuits artifacts are placed in the top-level `circuits` directory
const CIRCUIT_DIR = path.join(process.cwd(), 'circuits');

export async function openVault(owner: string): Promise<VaultRecord> {
  const vaultId = await poseidonHash([owner, Date.now()]);
  const rec: VaultRecord = { vaultId, owner: owner as any, balance: BigInt(0) };
  return rec;
}

export async function deposit(vaultId: string, amount: bigint) {
  // Off-chain bookkeeping assumed. For on-chain, write a memo record.
  return { vaultId, amount: amount.toString() };
}

export async function withdraw(vaultId: string, amount: bigint, proof: ProofJSON, signer: Keypair, rpc = undefined) {
  const conn = getConnection(rpc);
  const memo = JSON.stringify({ type: 'vault_withdraw', vaultId, amount: amount.toString(), proof });
  return postMemo(conn, signer, memo);
}

export async function generatePnlProof(vaultId: string): Promise<ProofJSON> {
  const wasm = path.join(CIRCUIT_DIR, 'vault.wasm');
  const zkey = path.join(CIRCUIT_DIR, 'vault_final.zkey');
  if (!fs.existsSync(wasm) || !fs.existsSync(zkey)) throw new Error('Vault artifacts missing');
  const input = { vaultId };
  const { proof, publicSignals } = await snarkjs.groth16.fullProve(input, wasm, zkey);
  return { proof, publicSignals };
}

export async function verifyPnlProof(proofJson: ProofJSON) {
  const vkeyPath = path.join(CIRCUIT_DIR, 'vault_verification_key.json');
  if (!fs.existsSync(vkeyPath)) throw new Error('vkey missing: expected ' + vkeyPath);
  const vkey = JSON.parse(fs.readFileSync(vkeyPath, 'utf8'));
  return snarkjs.groth16.verify(vkey, proofJson.publicSignals, proofJson.proof);
}

export default { openVault, deposit, withdraw, generatePnlProof, verifyPnlProof };
