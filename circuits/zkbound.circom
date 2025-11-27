pragma circom 2.0.0;
include "circomlib/poseidon.circom";

template ZKBound() {
    signal input deviceId;
    signal input wallet;
    signal output commitment;

    component p = Poseidon(2);
    p.inputs[0] <== deviceId;
    p.inputs[1] <== wallet;
    commitment <== p.out;
}

component main = ZKBound();
