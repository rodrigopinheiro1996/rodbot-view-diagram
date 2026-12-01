// PostToolUse: depois de editar src/, regera o HTML e roda os testes de unidade (segundos).
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { relative } from 'node:path';

const entrada = JSON.parse(readFileSync(0, 'utf8') || '{}');
const raiz = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const caminho = entrada.tool_input?.file_path || '';
const rel = relative(raiz, caminho);

if (!rel.startsWith('src/')) process.exit(0);

function rodar(script) {
  const r = spawnSync('npm', ['run', '--silent', script], { cwd: raiz, encoding: 'utf8' });
  return { ok: r.status === 0, saida: (r.stdout || '') + (r.stderr || '') };
}

const build = rodar('build');
if (!build.ok) {
  console.error(`npm run build falhou depois de editar ${rel}:\n${build.saida.slice(-3000)}`);
  process.exit(2);
}

const testes = rodar('test');
if (!testes.ok) {
  const falhas = testes.saida.split('\n').filter((l) => /^not ok|# fail|Error|expected|actual/.test(l));
  console.error(`npm test falhou depois de editar ${rel}:\n${falhas.slice(0, 60).join('\n')}`);
  process.exit(2);
}
