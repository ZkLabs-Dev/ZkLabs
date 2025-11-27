declare module '@solana/web3.js' {
  export const Keypair: any;
  export const Connection: any;
  export const PublicKey: any;
  export const Transaction: any;
  export const sendAndConfirmTransaction: any;
  export const TransactionInstruction: any;
  export const SystemProgram: any;
  export type PublicKey = any;
  export type Connection = any;
  export type Keypair = any;
  export type Transaction = any;
}

declare module 'circomlibjs' {
  const buildPoseidon: any;
  export default { buildPoseidon };
}

declare module 'snarkjs' {
  const groth16: any;
  export default { groth16 };
}

declare module 'bs58' {
  const decode: (s: string) => Uint8Array;
  export default { decode };
}

declare module 'node:fs' {
  import fs = require('fs');
  export = fs;
}

declare module 'node:path' {
  import path = require('path');
  export = path;
}

// Minimal ambient `process` declaration for environments without `@types/node`.
declare const process: {
  env: { [key: string]: string | undefined };
  cwd: () => string;
  argv: string[];
};
