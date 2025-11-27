pragma circom 2.0.0;
include "circomlib/poseidon.circom";

template Vault() {
  signal input vaultId; // as number
  signal output out;
  component p = Poseidon(1);
  p.inputs[0] <== vaultId;
  out <== p.out;
}

component main = Vault();
