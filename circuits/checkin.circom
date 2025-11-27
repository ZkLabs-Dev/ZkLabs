pragma circom 2.0.0;

template CheckIn() {
  signal input dayCounter;
  signal output out;
  out <== dayCounter * dayCounter + 1;
}

component main = CheckIn();
