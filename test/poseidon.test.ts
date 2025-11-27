import { describe, it, expect } from 'vitest';
import { poseidonHash } from '../src/core/poseidon';

describe('Poseidon', () => {
  it('hashes inputs deterministically', async () => {
    const a = await poseidonHash([1, 2]);
    const b = await poseidonHash([1, 2]);
    expect(a).toBe(b);
  });
});
