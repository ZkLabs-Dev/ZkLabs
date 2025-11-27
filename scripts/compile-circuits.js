const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function run(cmd) {
  console.log(cmd);
  execSync(cmd, { stdio: 'inherit' });
}

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

const circuitsRoot = path.join(process.cwd(), 'circuits');
const outRoot = path.join(process.cwd(), 'circuits', 'artifacts');
ensureDir(outRoot);

const circuits = fs.readdirSync(circuitsRoot).filter((f) => f.endsWith('.circom'));
for (const c of circuits) {
  const name = path.basename(c, '.circom');
  const cirPath = path.join(circuitsRoot, c);
  const outDir = path.join(outRoot, name);
  ensureDir(outDir);

  // Compile wasm and r1cs
  run(`circom ${cirPath} --r1cs --wasm --sym -o ${outDir}`);

  // Setup zkey ceremony
  const r1cs = path.join(outDir, `${name}.r1cs`);
  const zkey = path.join(outDir, `${name}_final.zkey`);
  const vkey = path.join(outDir, `${name}_verification_key.json`);

  run(`snarkjs groth16 setup ${r1cs} ${path.join(outDir, 'pot12_final.ptau')} ${zkey} || true`);
  run(`snarkjs zkey export verificationkey ${zkey} ${vkey}`);

  // Move wasm and zkey to top-level circuit dir for each
  fs.copyFileSync(path.join(outDir, `${name}.wasm`), path.join(process.cwd(), 'circuits', name + '.wasm'));
  fs.copyFileSync(zkey, path.join(process.cwd(), 'circuits', name + '_final.zkey'));
  fs.copyFileSync(vkey, path.join(process.cwd(), 'circuits', name + '_verification_key.json'));
}

console.log('Compilation done.');
