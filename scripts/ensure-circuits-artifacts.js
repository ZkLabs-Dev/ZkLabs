const fs = require('fs');
const path = require('path');

// This script checks for a pot file and offers instructions.
const potPath = path.join(process.cwd(), 'circuits', 'artifacts', 'pot12_final.ptau');
if (!fs.existsSync(potPath)) {
  console.warn('Missing pot12_final.ptau. You must download or generate a powers of tau file.');
  console.warn('To generate locally: `snarkjs powersoftau new bn128 12 pot12_0000.ptau && snarkjs powersoftau contribute pot12_0000.ptau pot12_0001.ptau --name="init" -v` then `snarkjs powersoftau prepare phase2 pot12_0001.ptau pot12_final.ptau`.');
  process.exit(0);
}
console.log('pot file exists.');
