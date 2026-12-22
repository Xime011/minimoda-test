const fs = require('node:fs');
const { relative, resolve } = require('node:path');

const repoRoot = resolve(__dirname, '..', '..');
const event = JSON.parse(fs.readFileSync(0, 'utf8'));
const command = event.tool_input?.command;
const patch = typeof command === 'string' ? command : '';

const protectedPath = /^clase-04\/tests\/.+\.[cm]?[jt]sx?$/;
const testDeclaration = /^\s*test(?:\.(?:only|skip|fixme|fail))?\s*\(/;
const skipOrFixme = /\btest\s*\.\s*(?:skip|fixme)\s*\(/;

let blocked = false;

function deny(reason) {
  blocked = true;

  console.log(JSON.stringify({
    systemMessage: `[Hook Pre] Bloqueado: ${reason}`,
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: reason,
    },
  }));
}

const changes = patch.split(/(?=^\*\*\* (?:Add|Update|Delete) File: )/m);

for (const change of changes) {
  const [header, ...lines] = change.split(/\r?\n/);
  const file = /^\*\*\* (Add|Update|Delete) File: (.+)$/.exec(header);

  if (!file) continue;

  const [, operation, filename] = file;
  const path = relative(repoRoot, resolve(event.cwd ?? repoRoot, filename))
    .replaceAll('\\', '/');

  if (!protectedPath.test(path)) continue;

  if (operation === 'Delete' || lines.some(line => line.startsWith('*** Move to: '))) {
    deny('No se permite borrar ni mover archivos de tests de la clase 4.');
    break;
  }

  const added = lines.filter(line => line.startsWith('+')).map(line => line.slice(1));
  const removed = lines.filter(line => line.startsWith('-')).map(line => line.slice(1));

  if (added.some(line => skipOrFixme.test(line))) {
    deny('No se permite agregar test.skip o test.fixme.');
    break;
  }

  const addedTests = added.filter(line => testDeclaration.test(line)).length;
  const removedTests = removed.filter(line => testDeclaration.test(line)).length;

  if (removedTests > addedTests) {
    deny('No se permite eliminar declaraciones de tests.');
    break;
  }
}

if (!blocked) {
  const tool = event.tool_name ?? 'una herramienta';
  const foundDemoFile = patch.includes('hook-pre-demo.spec.ts') ? 'sí' : 'no';

  console.log(JSON.stringify({
    systemMessage: `[Hook Pre] Recibí ${tool} | ` +
      `caracteres del parche: ${patch.length} | archivo de prueba: ${foundDemoFile}`,
  }));
}