// Login de sistema interno: padrão único para os sistemas do Estado, feito com os componentes do DS oficial (ds-wc).
import { cinco } from '../cinco.js';
import { CASOS, LAYOUTS, ESTADOS, telaLogin, ligarLogin } from '../../shared/login.js';

const opcoes = (o) => ({ control: { type: 'select', labels: o }, options: Object.keys(o) });

export default {
  title: 'Padrões/Login de sistema interno',
  tags: ['autodocs'],
  argTypes: { caso: opcoes(CASOS), layout: opcoes(LAYOUTS), estado: opcoes(ESTADOS) },
  args: { caso: 'ambos', layout: 'a', estado: 'normal' },
  render: (args) => {
    const raiz = document.createElement('div');
    raiz.innerHTML = telaLogin(args);
    ligarLogin(raiz, { aoEntrar: ({ usuario, via }) => {
      raiz.querySelector('[data-aviso]').innerHTML = `<ds-alert tone="success" heading="Entrou como ${usuario}">Via ${via}. No sistema, aqui abre a página inicial.</ds-alert>`;
    }, irGovbr: (url) => window.open(url, '_blank', 'noopener') }); // no Storybook, o SmartPass abre em outra aba
    return raiz;
  },
  parameters: { layout: 'fullscreen', densidadeFixa: 'default', docs: { story: { inline: false, height: '760px' }, description: { component: `
Hoje cada sistema interno do Estado tem um login diferente: o GSI, o Monitor de Acessibilidade e o Responde MS pedem o mesmo login de rede com rótulos, ordem e links diferentes. Este padrão é o jeito único, montado com os componentes do DS oficial (\`ds-topbar\`, \`ds-input\`, \`ds-select\`, \`ds-divider\`, \`ds-button\`, \`ds-alert\`, \`ds-link\`, \`ds-info-system\`). Troque **caso**, **layout** e **estado** nos controles.

${cinco({
    oque: 'A página de entrada de um sistema interno: entrar com a conta gov.br, com o login de rede (GSI) ou com os dois.',
    quando: 'Em todo sistema interno que pede login. **Os dois juntos** quando o sistema aceita gov.br e login de rede; **só login de rede** quando ainda não tem gov.br (como o Responde MS); **só gov.br** quando o login é pelo SmartPass ou direto pelo gov.br.',
    naoQuando: 'No portal do cidadão: ali o login é a página do SmartPass (só gov.br, com a contingência por CPF e código no e-mail). Não crie uma tela própria para o cidadão.',
    como: `
- **Ordem fixa:** gov.br em cima (o caminho preferido), o separador "ou use o login de rede", depois **Usuário → Órgão → Senha** e o botão **Entrar**. O órgão completa o usuário; a senha fica junto do Entrar.
- **Rótulo sempre acima do campo**, nunca só dentro dele. O campo Órgão mostra os domínios do GSI (\`GET /gsi-auth/v1/Dominios\`); o rótulo diz "Órgão (domínio da rede)" porque os valores são técnicos (SEGOV.MS).
- **Formulário de verdade:** \`<form>\` com \`ds-button type="submit"\`. O Enter envia.
- **O servidor chama o GSI**, nunca o navegador: \`POST /Authenticate\` com \`{ dominio, loginAD, password }\` e depois \`/Usuario/Permissoes\`.
- **"Entrar com gov.br" leva à página do SmartPass** (\`login.dev.pgd.ms.gov.br\`, realm \`plataforma-gov\`), que mostra o botão do gov.br e cuida da contingência. O pedido de autorização é OIDC com PKCE (\`code_challenge_method=S256\`), \`state\` e \`nonce\`; sem PKCE o SmartPass recusa. Na volta, o sistema troca o \`code\` pelo token e busca o CPF em \`/Usuario/{CPF}\` no GSI.
- **Cada sistema tem o próprio client no SmartPass**, com o \`redirect_uri\` dele. Pedir à X-VIA antes de configurar. **No lab**, o botão usa o client do portal (dev) só para mostrar a página: depois do gov.br, a volta cai no portal, não no SIGEP.
- **Sem captcha na tela.** A proteção contra tentativas repetidas fica no servidor (bloqueio temporário depois de 5 erros, como no SmartPass).
- **Erro de senha não diz qual campo errou** ("Usuário ou senha incorretos"), para não ajudar quem tenta adivinhar.
- **Links:** "Esqueci minha senha" (só com login de rede) e "Precisa de ajuda?". O destino do "Esqueci minha senha" ainda está em aberto: hoje é o Autoatendimento, que vai sair do ar.
- **Moldura:** \`ds-topbar\` com o selo ms.gov.br em cima e \`ds-info-system\` embaixo, sem menu nem barra do sistema (ninguém entrou ainda).
- **Só gov.br:** quando o sistema entra todo pelo SmartPass, a tela própria pode nem existir: o sistema manda direto para a página do SmartPass.`,
    a11y: 'Um só `h1` ("Entrar no SIGEP"). Campos com rótulo visível, `autocomplete` (`username`, `current-password`) e erro ligado por `aria-describedby` (o `ds-input` já faz). Com campo vazio, um resumo no topo (`ds-alert` com papel `alert`) recebe o foco e cada item leva ao campo. "Mostrar senha" é um botão com nome que muda ("Esconder senha"). Funciona só com teclado.',
    fontes: 'Telas atuais do [GSI](https://gsi.ms.gov.br), do Monitor de Acessibilidade e do Responde MS; [gov.br DS: botão Entrar com gov.br](https://www.gov.br/ds/components/sign-in); [GOV.UK: Sign in](https://design-system.service.gov.uk/patterns/create-accounts/); doc do SmartPass (contingência do gov.br).',
  })}

### Layout: em decisão

Os três layouts usam o mesmo formulário. A escolha ainda está em aberto; troque em **layout** para comparar.

| Layout | Como é | A favor | Contra |
|---|---|---|---|
| **A. Cartão no centro** | Cartão no meio da página (como o GSI) | Igual em todo sistema; funciona no celular sem adaptação | A identidade do sistema fica só no título |
| **B. Tela dividida** | Formulário à esquerda, marca do sistema à direita (como o Responde MS) | Cada sistema ganha cara própria | Metade da tela é decoração; o painel some no celular |
| **C. Sistema ao lado** | O que o sistema faz à esquerda, cartão à direita (como o Monitor) | Ajuda quem chega pela primeira vez | Para quem entra todo dia, o texto é ruído |

### O que falta no DS oficial

- **Botão "Entrar com gov.br"**: feito aqui no padrão do gov.br (\`.lab-govbr\`).
- **"Mostrar senha" no \`ds-input\`**: feito com um \`ds-button\` no slot \`action\`. Vale virar opção do próprio componente.
- **Ajuda no \`ds-select\`**: o componente não tem \`help\`; por isso a explicação foi para o rótulo.

**No lab:** a senha \`errada\` mostra o erro, o usuário \`semacesso\` mostra a falta de permissão e qualquer outro login entra.` } } },
};

export const Padrao = { name: 'gov.br e login de rede' };
export const SoRede = { name: 'Só login de rede', args: { caso: 'rede' } };
export const SoGovbr = { name: 'Só gov.br', args: { caso: 'govbr' } };
export const LayoutB = { name: 'Layout B: tela dividida', args: { layout: 'b' } };
export const LayoutC = { name: 'Layout C: sistema ao lado', args: { layout: 'c' } };
export const Erro = { name: 'Estado: usuário ou senha errados', args: { estado: 'erro' } };
export const SemPermissao = { name: 'Estado: sem permissão', args: { estado: 'semPermissao' } };
export const GovbrFora = { name: 'Estado: gov.br fora do ar', args: { estado: 'govbrFora' } };
export const Carregando = { name: 'Estado: carregando os órgãos', args: { estado: 'carregando' } };
