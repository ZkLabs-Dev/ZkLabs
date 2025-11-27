import { PublicKey } from '@solana/web3.js';

export type Commitment = string; // hex

// Owner can be a PublicKey or a string (for off-chain/demo usage)
export interface VaultRecord {
  vaultId: string;
  owner: PublicKey | string;
  balance: bigint;
}

export interface ProofJSON {
  proof: any;
  publicSignals: any;
}
