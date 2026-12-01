// PreToolUse: impede editar à mão os arquivos gerados pelo build.
import { readFileSync } from 'node:fs';

const entrada = JSON.parse(readFileSync(0, 'utf8') || '{}');
const caminho = entrada.tool_input?.file_path || entrada.tool_input?.notebook_path || '';
const GERADOS = ['rodbot-final.html'];

if (GERADOS.some((g) => caminho.endsWith('/' + g) || caminho === g)) {
  console.error(
    `${caminho} é gerado. Não edite à mão: edite src/js/ ou src/pagina/instalacao.html e rode "npm run build".`
  );
  process.exit(2);
}
