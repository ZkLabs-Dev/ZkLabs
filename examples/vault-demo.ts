import { zkvaults } from '../src';
import { loadKeypairFromSecretKeyBase58 } from '../src/core/solana';

async function main() {
  const owner = 'OwnerPubKeyExample';
  const vault = await zkvaults.openVault(owner);
  console.log('opened vault', vault);

  await zkvaults.deposit(vault.vaultId, BigInt(1000));
  console.log('deposited');

  try {
    const proof = await zkvaults.generatePnlProof(vault.vaultId);
    console.log('pnl proof', proof.publicSignals);
  } catch (e) {
    console.error('generate proof skipped or failed:', e.message);
  }
}

main().catch(console.error);
