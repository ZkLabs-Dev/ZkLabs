import circomlibjs from 'circomlibjs';

let _poseidon: any = null;

export async function initPoseidon() {
  if (_poseidon) return _poseidon;
  _poseidon = await circomlibjs.buildPoseidon();
  return _poseidon;
}

export async function poseidonHash(inputs: (bigint | number | string)[]) {
  const poseidon = await initPoseidon();
  const converted = inputs.map((x) => BigInt(x));
  const res = poseidon.F.toString(poseidon(converted));
  return res; // decimal string of field element
}

export function poseidonHashHex(inputs: (bigint | number | string)[]) {
  return poseidonHash(inputs).then((dec) => {
    const hex = BigInt(dec).toString(16);
    return '0x' + hex;
  });
}
