import fs from 'fs';
import path from 'path';
import JavaScriptObfuscator from 'javascript-obfuscator';

const dir = 'dist/frontend/browser';

const mainFile = fs.readdirSync(dir)
  .find(file => file.startsWith('main') && file.endsWith('.js'));

if (!mainFile) {
  throw new Error(`Nenhum main*.js encontrado em ${dir}`);
}

const file = path.join(dir, mainFile);

console.log(`Obfuscando ${file}`);

const code = fs.readFileSync(file, 'utf8');

const obfuscated = JavaScriptObfuscator.obfuscate(code, {
  compact: true,
  controlFlowFlattening: true,
});

fs.writeFileSync(file, obfuscated.getObfuscatedCode());

console.log('Finalizado');
