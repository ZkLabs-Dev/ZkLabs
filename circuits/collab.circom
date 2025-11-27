pragma circom 2.0.0;

template Collab() {
  signal input user;
  signal input value;
  signal output out;
  out <== value * 2;
}

component main = Collab();
