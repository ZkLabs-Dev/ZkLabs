pragma circom 2.0.0;
include "circomlib/poseidon.circom";

template TraitReveal(n) {
  signal input traits[n];
  signal input traitIndex;
  signal output commitment;

  component p = Poseidon(n);
  for (var i = 0; i < n; i++) {
    p.inputs[i] <== traits[i];
  }
  commitment <== p.out;
}

component main = TraitReveal(3);
