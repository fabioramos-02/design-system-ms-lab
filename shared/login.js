// Login de sistema interno, montado com os componentes do DS oficial (ds-wc): ds-topbar, ds-input, ds-select,
// ds-divider, ds-button, ds-alert, ds-link e ds-info-system. Só o botão gov.br é do lab (o DS ainda não tem).
// Três casos (rede, gov.br, os dois), três layouts (em decisão) e os estados do login.

export const CASOS = { ambos: 'gov.br e login de rede', rede: 'Só login de rede', govbr: 'Só gov.br' };
export const LAYOUTS = { a: 'A. Cartão no centro', b: 'B. Tela dividida', c: 'C. Sistema ao lado' };
export const ESTADOS = {
  normal: 'Normal',
  carregando: 'Carregando os órgãos',
  erro: 'Usuário ou senha errados',
  semPermissao: 'Sem permissão no sistema',
  govbrFora: 'gov.br fora do ar',
};

// Domínios de rede no formato do GSI (exemplo; o sistema real lê GET /gsi-auth/v1/Dominios).
const ORGAOS = ['ADMINISTRACAO.MS', 'SEFAZ.MS', 'SEGOV.MS', 'SED.MS', 'SES.MS', 'SEJUSP.MS']
  .map((v) => ({ label: v, value: v }));

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const AVISOS = {
  erro: ['danger', 'Usuário ou senha incorretos', 'Confira o usuário, o órgão e a senha e tente de novo. Depois de 5 tentativas, o acesso fica bloqueado por alguns minutos.'],
  semPermissao: ['warning', 'Você ainda não tem acesso a este sistema', 'Seu login funcionou, mas falta a permissão. Peça ao gestor do seu órgão para liberar o acesso.'],
  govbrFora: ['info', 'O gov.br está fora do ar agora', 'Tente de novo em alguns minutos.'],
};
const aviso = (estado, caso) => {
  if (!AVISOS[estado]) return '';
  let [tom, titulo, texto] = AVISOS[estado];
  if (estado === 'govbrFora' && caso === 'ambos') texto = 'Use o login de rede ou tente de novo em alguns minutos.';
  return `<ds-alert class="lab-login-aviso" tone="${tom}" heading="${titulo}" tabindex="-1">${texto}</ds-alert>`;
};

const botaoGovbr = (desligado) => `
  <button type="button" class="lab-govbr" data-govbr${desligado ? ' disabled' : ''}>
    Entrar com <b>gov.br</b>
  </button>`;

function formulario({ sistema, caso, estado }) {
  const temRede = caso !== 'govbr';
  const temGov = caso !== 'rede';
  const sub = { ambos: 'Use sua conta gov.br ou o login de rede.', rede: 'Use o mesmo login e senha da rede do seu órgão.', govbr: 'Use sua conta gov.br.' }[caso];
  return `
  <form class="lab-login-form" novalidate aria-labelledby="login-titulo">
    <h1 id="login-titulo">Entrar no ${esc(sistema)}</h1>
    <p class="lab-login-sub">${sub}</p>
    <div data-aviso>${aviso(estado, caso)}</div>
    ${temGov ? botaoGovbr(estado === 'govbrFora') : ''}
    ${temGov && temRede ? '<ds-divider label="ou use o login de rede"></ds-divider>' : ''}
    ${temRede ? `
    <div class="lab-login-campos">
      <ds-input name="usuario" input-id="login-usuario" label="Usuário" autocomplete="username" required
        help="Seu login de rede, sem o domínio. Exemplo: aribeiro"></ds-input>
      <ds-select name="orgao" select-id="login-orgao" label="Órgão (domínio da rede)" placeholder="Selecione" full-width
        options='${JSON.stringify(ORGAOS)}'${estado === 'carregando' ? ' loading loading-text="Carregando os órgãos"' : ''}></ds-select>
      <ds-input name="senha" input-id="login-senha" type="password" label="Senha" autocomplete="current-password" required>
        <ds-button slot="action" size="sm" appearance="text" icon="eye" label="Mostrar senha" data-olho></ds-button>
      </ds-input>
      <ds-button type="submit" full-width shape="rounded" size="lg">Entrar</ds-button>
    </div>` : ''}
    <div class="lab-login-links">
      ${temRede ? '<ds-link href="#" size="sm" data-esqueci>Esqueci minha senha</ds-link>' : ''}
      <ds-link href="#" size="sm" data-ajuda>Precisa de ajuda?</ds-link>
    </div>
  </form>`;
}

// Página inteira: ds-topbar + conteúdo no layout escolhido + ds-info-system.
export function telaLogin({ sistema = 'SIGEP', descricao = 'Gestão de processos do Governo de MS', caso = 'ambos', layout = 'a', estado = 'normal', base = '' } = {}) {
  const form = formulario({ sistema, caso, estado });
  const corpo = {
    a: `<div class="lab-login-cartao">${form}</div>`,
    b: `<div class="lab-login-lado">${form}</div>
        <div class="lab-login-marca" aria-hidden="true"><img src="${base}shared/brasao-ms.svg" alt=""><strong>${esc(sistema)}</strong><span>${esc(descricao)}</span></div>`,
    c: `<div class="lab-login-sobre">
          <p class="lab-login-nome">${esc(sistema)}</p>
          <p>${esc(descricao)}.</p>
          <ul><li>Acompanhe os processos do seu órgão.</li><li>Aja em lote na fila do dia.</li><li>Veja o histórico de cada pedido.</li></ul>
        </div>
        <div class="lab-login-cartao">${form}</div>`,
  }[layout];
  return `
  <div class="lab-login lab-login--${layout}">
    <ds-topbar home-href="https://www.ms.gov.br" home-label="Portal ms.gov.br"
      links='${JSON.stringify([{ label: 'Ouvidoria', href: 'https://www.ouvidoria.ms.gov.br', external: true }, { label: 'Transparência', href: 'https://www.transparencia.ms.gov.br', external: true }])}'>
      <span slot="brand" class="lab-selo">ms.gov.br</span>
    </ds-topbar>
    <main class="lab-login-corpo" id="conteudo">${corpo}</main>
    <ds-info-system system="${esc(sistema)}" version="0.1.0" published="2026-11-30" environment="HOM"
      items='${JSON.stringify([{ value: 'dados fictícios' }])}'></ds-info-system>
  </div>`;
}

// Liga o comportamento. No lab não há servidor: a senha "errada" mostra o erro e o usuário "semacesso", a falta
// de permissão; qualquer outro login entra. No sistema real, o servidor chama o GSI (POST /Authenticate).
// Login pelo gov.br = página do SmartPass (Keycloak da plataforma, realm plataforma-gov), com OIDC + PKCE.
// ponytail: o lab usa o client do portal (dev) só para mostrar a página; a volta cai no portal, não no sistema.
// Sistema real: client próprio no SmartPass (pedir à X-VIA), redirect_uri do sistema e o verifier guardado no servidor.
export const SMARTPASS_DEV = {
  authorize: 'https://login.dev.pgd.ms.gov.br/realms/plataforma-gov/protocol/openid-connect/auth',
  clientId: 'plataformagov-auth-service',
  redirectUri: 'https://portal.dev.pgd.ms.gov.br/v1/auth/callback',
  scope: 'openid profile email groups',
};

const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const aleatorio = () => b64url(crypto.getRandomValues(new Uint8Array(32)));

// Monta a URL de autorização com state, nonce e PKCE (S256). Sem PKCE o SmartPass recusa.
export async function urlSmartPass(cfg = SMARTPASS_DEV) {
  const verifier = aleatorio();
  const challenge = b64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
  const q = new URLSearchParams({
    client_id: cfg.clientId, response_type: 'code', redirect_uri: cfg.redirectUri, scope: cfg.scope,
    state: aleatorio(), nonce: aleatorio(), code_challenge: challenge, code_challenge_method: 'S256',
  });
  return `${cfg.authorize}?${q}`;
}

// irGovbr: o que fazer com a URL do SmartPass (padrão: abrir na própria janela).
export function ligarLogin(raiz, { aoEntrar = () => {}, irGovbr = (url) => window.top.location.assign(url) } = {}) {
  const form = raiz.querySelector('.lab-login-form');
  if (!form) return;
  const caixa = form.querySelector('[data-aviso]');
  const mostrar = (estado, caso) => { caixa.innerHTML = aviso(estado, caso); caixa.firstElementChild?.focus(); };
  const campo = (nome) => form.querySelector(`[name="${nome}"]`);

  // Mostrar senha: o botão vai no slot "action" do ds-input (o DS não tem o "olho" pronto).
  form.querySelector('[data-olho]')?.addEventListener('click', (e) => {
    const senha = e.currentTarget.closest('ds-input');
    const aberta = senha.getAttribute('type') === 'text';
    senha.setAttribute('type', aberta ? 'password' : 'text');
    e.currentTarget.setAttribute('label', aberta ? 'Mostrar senha' : 'Esconder senha');
  });

  form.querySelector('[data-govbr]')?.addEventListener('click', async (e) => {
    const b = e.currentTarget;
    b.setAttribute('aria-busy', 'true');
    irGovbr(await urlSmartPass());
    b.removeAttribute('aria-busy');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(form));
    // Validação: erro em cada campo vazio e um resumo no topo, com link para o campo.
    const faltas = [['usuario', 'Informe o usuário.', 'login-usuario'], ['orgao', 'Escolha o órgão.', 'login-orgao'], ['senha', 'Informe a senha.', 'login-senha']]
      .filter(([n]) => !(dados[n] || '').trim());
    for (const n of ['usuario', 'senha']) {
      const el = form.querySelector(`ds-input[name="${n}"]`);
      const falta = faltas.find(([f]) => f === n);
      if (falta) { el.setAttribute('status', 'error'); el.setAttribute('help', falta[1]); }
      else { el.removeAttribute('status'); el.setAttribute('help', n === 'usuario' ? 'Seu login de rede, sem o domínio. Exemplo: aribeiro' : ''); }
    }
    if (faltas.length) {
      caixa.innerHTML = `<ds-alert class="lab-login-aviso" tone="danger" heading="Corrija ${faltas.length === 1 ? 'o campo' : `os ${faltas.length} campos`} para entrar" tabindex="-1">
        <ul>${faltas.map(([, msg, id]) => `<li><a href="#${id}">${msg}</a></li>`).join('')}</ul></ds-alert>`;
      caixa.querySelectorAll('a').forEach((a) => a.addEventListener('click', (ev) => { ev.preventDefault(); document.getElementById(a.hash.slice(1))?.focus(); }));
      caixa.firstElementChild.focus();
      return;
    }
    if (dados.senha === 'errada') { mostrar('erro'); campo('senha').value = ''; return; }
    if (dados.usuario.trim().toLowerCase() === 'semacesso') { mostrar('semPermissao'); return; }
    aoEntrar({ usuario: dados.usuario.trim(), orgao: dados.orgao, via: 'rede' });
  });
}
