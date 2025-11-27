import { Connection, PublicKey, Transaction, Keypair, sendAndConfirmTransaction, SystemProgram, TransactionInstruction } from '@solana/web3.js';
import bs58 from 'bs58';

export const DEFAULT_RPC = 'https://api.devnet.solana.com';

export function getConnection(url = DEFAULT_RPC) {
  return new Connection(url, 'confirmed');
}

export function loadKeypairFromSecretKeyBase58(base58: string): Keypair {
  const sk = bs58.decode(base58);
  return Keypair.fromSecretKey(sk);
}

export async function sendTx(connection: Connection, tx: Transaction, signer: Keypair) {
  tx.feePayer = signer.publicKey;
  tx.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
  const signed = await signer.signTransaction(tx);
  const sig = await connection.sendRawTransaction(signed.serialize());
  await connection.confirmTransaction(sig);
  return sig;
}

export async function postMemo(connection: Connection, signer: Keypair, memo: string) {
  const memoProgramId = new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr');
  const instruction = new TransactionInstruction({
    keys: [],
    programId: memoProgramId,
    data: Buffer.from(memo, 'utf8'),
  });
  const tx = new Transaction().add(instruction);
  return sendAndConfirmTransaction(connection, tx, [signer]);
}
