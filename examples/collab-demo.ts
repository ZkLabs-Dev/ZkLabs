import { zkcollab } from '../src';

async function main() {
  const rec = await zkcollab.addContribution('user1', 10);
  console.log('contribution', rec);
  try {
    const proof = await zkcollab.generateScoreProof('user1');
    console.log('score proof', proof.publicSignals);
  } catch (e) {
    console.error('proof generation skipped or failed:', e.message);
  }
}

main().catch(console.error);
