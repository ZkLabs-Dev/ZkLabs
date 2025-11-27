import { zkbound } from '../src';
import { loadKeypairFromSecretKeyBase58, getConnection } from '../src/core/solana';
import fs from 'fs';

async function main() {
  const deviceId = 'device-1234';
  const wallet = 'wallet-pubkey-hex';
  const commitment = await zkbound.generateCommitment(deviceId, wallet);
  console.log('commitment:', commitment);

  // proof generation requires compiled circuit artifacts in ./circuits/zkbound.wasm and _final.zkey
  try {
    const proof = await zkbound.proveBinding(commitment);
    console.log('proof publicSignals:', proof.publicSignals);

    const keyBase58 = process.env.SOL_KEY_BASE58;
    if (!keyBase58) {
      console.log('Set SOL_KEY_BASE58 to your keypair secret in base58 to run on-chain demo.');
      return;
    }
    const signer = loadKeypairFromSecretKeyBase58(keyBase58);
    const sig = await zkbound.bindOnChain(commitment, proof, signer);
    console.log('on-chain tx:', sig);
  } catch (e) {
    console.error('Proof step skipped or failed:', e.message);
  }
}

main().catch(console.error);
