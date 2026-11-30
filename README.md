# Design System MS — laboratório para sistemas internos e painéis de BI

Proposta da **SETDIG** (Superintendência de Governo Digital) para evoluir o
[Design System MS](https://designsystem.digital.ms.gov.br) a três contextos de uso: portal do cidadão, sistemas
internos e painéis de BI. **Não é um Design System novo:** usa a mesma identidade, os mesmos tokens e as mesmas regras de
acessibilidade. O que for validado aqui vai para a X-VIA incorporar ao oficial.

## O que tem

- **Comece aqui:** os três contextos, o mapa do que já existe no DS oficial × o que falta, a densidade
  (confortável, padrão, compacta) e as referências (Carbon, PatternFly, gov.br, USWDS, MOJ, W3C).
- **Login de sistema interno:** o padrão único de login (gov.br, login de rede do GSI ou os dois), feito com os
  componentes do DS oficial (`@plataforma-xvia/ds-wc`). Três layouts em decisão. O SIGEP abre por ele
  (`?layout=a|b|c`).
- **Padrões:** toolbar e filtros, ações em lote, master-detail, barra de filtros, contêiner de gráfico com metadados e
  paleta de dados. Cada um responde às 5 perguntas: o que é, quando usar, quando não usar, como implementar e
  acessibilidade.
- **POCs** (`public/pocs/`): o sistema SIGEP (menu lateral, listagem, CRUD) e um painel de BI, abertos a partir do Storybook.
- **Apresentação** (`public/apresentacao/`): reveal.js sobre o lab e o processo.
- **Telas:** uma fila de processos de sistema interno e um painel de BI, montados com os padrões.

Os dados dos exemplos são fictícios.

## Como rodar

O lab usa o DS oficial (`@plataforma-xvia/ds-wc`, versão fixa), que vem do registry do GitLab do Estado. Precisa
da **rede do governo ou VPN** e do token `GITLAB_MS_NPM_TOKEN` no `~/.npmrc` do usuário
(`//gitlabs.ms.gov.br/:_authToken=${GITLAB_MS_NPM_TOKEN}`). O `.npmrc` do repositório só aponta o registry.

```bash
npm install
npm run storybook        # http://localhost:6007 (copia o ds-wc para public/ds antes)
npm run build-storybook  # gera storybook-static/
npm run publicar         # build + publica na branch gh-pages (GitHub Pages)
```

**Publicação é local, sem CI:** o GitHub Actions não alcança o registry do Estado. Rode `npm run publicar` numa
máquina na VPN. O pacote do DS não entra no Git (`public/ds/` é gerado); ele só vai no site publicado.

## Tokens

`tokens/ds-tokens.css` é cópia dos tokens públicos do Storybook oficial, com a data no cabeçalho. Não edite à mão:
copie de novo quando o oficial mudar. O que é novo leva o prefixo `--lab-` / `.lab-`, para ficar claro que ainda é
proposta.

## Relação com outros projetos

- **DS oficial** (`@plataforma-xvia/ds-*`, X-VIA): a fonte. O lab só propõe variações e o que falta.
- `storybook-ds-ms` e `DS-MS-Design-System`: Storybooks anteriores do DS para sites. Este lab não os substitui.
