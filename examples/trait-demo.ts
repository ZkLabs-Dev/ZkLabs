import { zknft } from '../src';

async function main() {
  const traits = ['red', 'flying', 'rare'];
  const commit = await zknft.commitTraits(traits);
  console.log('commitment', commit);
  try {
    const proof = await zknft.generateTraitRevealProof(traits, 1);
    console.log('reveal proof', proof.publicSignals);
  } catch (e) {
    console.error('proof generation skipped or failed:', e.message);
  }
}

main().catch(console.error);
