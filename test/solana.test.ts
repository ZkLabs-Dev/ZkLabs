import { describe, it, expect } from 'vitest';
import { getConnection } from '../src/core/solana';

describe('Solana core', () => {
  it('returns a connection', () => {
    const c = getConnection('https://api.devnet.solana.com');
    expect(c).toBeDefined();
  });
});
