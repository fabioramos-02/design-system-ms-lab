// Copia o DS oficial (ds-wc) de node_modules para public/ds, onde o Storybook e as POCs (HTML estático) o carregam.
// public/ds fica fora do Git: o pacote vem do registry do GitLab do Estado (VPN + GITLAB_MS_NPM_TOKEN).
import { cpSync, mkdirSync } from 'node:fs';

const de = 'node_modules/@plataforma-xvia/ds-wc/dist/';
mkdirSync('public/ds', { recursive: true });
for (const f of ['ds-wc.js', 'ds-fallback.css']) cpSync(de + f, 'public/ds/' + f);
console.log('ds-wc copiado para public/ds');
