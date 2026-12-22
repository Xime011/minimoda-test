const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const event = JSON.parse(fs.readFileSync(0, 'utf8'));
const repoRoot = path.resolve(__dirname, '..', '..');
const checkoutDir = path.join(repoRoot, 'clase-04');
const command = event.tool_input?.command;
const patch = typeof command === 'string' ? command : '';

const changedFiles = [...patch.matchAll(/^\*\*\* (?:Add|Update) File: (.+)\r?$/gm)];
const touchedTest = changedFiles.some(([, filename]) => {
  const absolutePath = path.resolve(event.cwd ?? repoRoot, filename.trim());
  const relativePath = path.relative(repoRoot, absolutePath).replaceAll('\\', '/');

  return /^clase-04\/tests\/.+\.spec\.[cm]?[jt]sx?$/.test(relativePath)
    && fs.existsSync(absolutePath);
});

if (touchedTest) {
  const cli = path.join(checkoutDir, 'node_modules', '@playwright', 'test', 'cli.js');
  const result = spawnSync(process.execPath, [cli, 'test', '--reporter=list'], {
    cwd: checkoutDir,
    encoding: 'utf8',
    timeout: 170_000,
    env: { ...process.env, FORCE_COLOR: '0' },
  });

  const details = [result.stdout, result.stderr, result.error?.message]
    .filter(Boolean)
    .join('\n')
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)
    .slice(-16)
    .join('\n');

  const summary = result.status === 0
    ? 'Playwright terminó correctamente.'
    : 'Playwright devolvió un error. Revisá la salida.';

  console.log(JSON.stringify({
    systemMessage: ['[Hook Post] Ejecución automática de Playwright', summary, details]
      .filter(Boolean)
      .join('\n'),
  }));
}
