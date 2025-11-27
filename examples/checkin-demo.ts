import { zkcheckin } from '../src';

async function main() {
  try {
    const proof = await zkcheckin.generateCheckInProof(42);
    console.log('checkin proof', proof.publicSignals);
  } catch (e) {
    console.error('proof generation skipped or failed:', e.message);
  }
}

main().catch(console.error);
