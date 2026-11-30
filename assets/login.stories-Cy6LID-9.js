import{c as x}from"./cinco-CvV0SyB5.js";const M={ambos:"gov.br e login de rede",rede:"Só login de rede",govbr:"Só gov.br"},L={a:"A. Cartão no centro",b:"B. Tela dividida",c:"C. Sistema ao lado"},G={normal:"Normal",carregando:"Carregando os órgãos",erro:"Usuário ou senha errados",semPermissao:"Sem permissão no sistema",govbrFora:"gov.br fora do ar"},I=["ADMINISTRACAO.MS","SEFAZ.MS","SEGOV.MS","SED.MS","SES.MS","SEJUSP.MS"].map(o=>({label:o,value:o})),m=o=>String(o).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),$={erro:["danger","Usuário ou senha incorretos","Confira o usuário, o órgão e a senha e tente de novo. Depois de 5 tentativas, o acesso fica bloqueado por alguns minutos."],semPermissao:["warning","Você ainda não tem acesso a este sistema","Seu login funcionou, mas falta a permissão. Peça ao gestor do seu órgão para liberar o acesso."],govbrFora:["info","O gov.br está fora do ar agora","Tente de novo em alguns minutos."]},C=(o,a)=>{if(!$[o])return"";let[r,e,s]=$[o];return o==="govbrFora"&&a==="ambos"&&(s="Use o login de rede ou tente de novo em alguns minutos."),`<ds-alert class="lab-login-aviso" tone="${r}" heading="${e}" tabindex="-1">${s}</ds-alert>`},T=o=>`
  <button type="button" class="lab-govbr" data-govbr${o?" disabled":""}>
    Entrar com <b>gov.br</b>
  </button>`;function F({sistema:o,caso:a,estado:r}){const e=a!=="govbr",s=a!=="rede",l={ambos:"Use sua conta gov.br ou o login de rede.",rede:"Use o mesmo login e senha da rede do seu órgão.",govbr:"Use sua conta gov.br."}[a];return`
  <form class="lab-login-form" novalidate aria-labelledby="login-titulo">
    <h1 id="login-titulo">Entrar no ${m(o)}</h1>
    <p class="lab-login-sub">${l}</p>
    <div data-aviso>${C(r,a)}</div>
    ${s?T(r==="govbrFora"):""}
    ${s&&e?'<ds-divider label="ou use o login de rede"></ds-divider>':""}
    ${e?`
    <div class="lab-login-campos">
      <ds-input name="usuario" input-id="login-usuario" label="Usuário" autocomplete="username" required
        help="Seu login de rede, sem o domínio. Exemplo: aribeiro"></ds-input>
      <ds-select name="orgao" select-id="login-orgao" label="Órgão (domínio da rede)" placeholder="Selecione" full-width
        options='${JSON.stringify(I)}'${r==="carregando"?' loading loading-text="Carregando os órgãos"':""}></ds-select>
      <ds-input name="senha" input-id="login-senha" type="password" label="Senha" autocomplete="current-password" required>
        <ds-button slot="action" size="sm" appearance="text" icon="eye" label="Mostrar senha" data-olho></ds-button>
      </ds-input>
      <ds-button type="submit" full-width shape="rounded" size="lg">Entrar</ds-button>
    </div>`:""}
    <div class="lab-login-links">
      ${e?'<ds-link href="#" size="sm" data-esqueci>Esqueci minha senha</ds-link>':""}
      <ds-link href="#" size="sm" data-ajuda>Precisa de ajuda?</ds-link>
    </div>
  </form>`}function U({sistema:o="SIGEP",descricao:a="Gestão de processos do Governo de MS",caso:r="ambos",layout:e="a",estado:s="normal",base:l=""}={}){const u=F({sistema:o,caso:r,estado:s}),n={a:`<div class="lab-login-cartao">${u}</div>`,b:`<div class="lab-login-lado">${u}</div>
        <div class="lab-login-marca" aria-hidden="true"><img src="${l}shared/brasao-ms.svg" alt=""><strong>${m(o)}</strong><span>${m(a)}</span></div>`,c:`<div class="lab-login-sobre">
          <p class="lab-login-nome">${m(o)}</p>
          <p>${m(a)}.</p>
          <ul><li>Acompanhe os processos do seu órgão.</li><li>Aja em lote na fila do dia.</li><li>Veja o histórico de cada pedido.</li></ul>
        </div>
        <div class="lab-login-cartao">${u}</div>`}[e];return`
  <div class="lab-login lab-login--${e}">
    <ds-topbar home-href="https://www.ms.gov.br" home-label="Portal ms.gov.br"
      links='${JSON.stringify([{label:"Ouvidoria",href:"https://www.ouvidoria.ms.gov.br",external:!0},{label:"Transparência",href:"https://www.transparencia.ms.gov.br",external:!0}])}'>
      <span slot="brand" class="lab-selo">ms.gov.br</span>
    </ds-topbar>
    <main class="lab-login-corpo" id="conteudo">${n}</main>
    <ds-info-system system="${m(o)}" version="0.1.0" published="2026-11-30" environment="HOM"
      items='${JSON.stringify([{value:"dados fictícios"}])}'></ds-info-system>
  </div>`}const j={authorize:"https://login.dev.pgd.ms.gov.br/realms/plataforma-gov/protocol/openid-connect/auth",clientId:"plataformagov-auth-service",redirectUri:"https://portal.dev.pgd.ms.gov.br/v1/auth/callback",scope:"openid profile email groups"},w=o=>btoa(String.fromCharCode(...o)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),q=()=>w(crypto.getRandomValues(new Uint8Array(32)));async function k(o=j){const a=q(),r=w(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(a)))),e=new URLSearchParams({client_id:o.clientId,response_type:"code",redirect_uri:o.redirectUri,scope:o.scope,state:q(),nonce:q(),code_challenge:r,code_challenge_method:"S256"});return`${o.authorize}?${e}`}function _(o,{aoEntrar:a=()=>{},irGovbr:r=e=>window.top.location.assign(e)}={}){const e=o.querySelector(".lab-login-form");if(!e)return;const s=e.querySelector("[data-aviso]"),l=(n,t)=>{s.innerHTML=C(n,t),s.firstElementChild?.focus()},u=n=>e.querySelector(`[name="${n}"]`);e.querySelector("[data-olho]")?.addEventListener("click",n=>{const t=n.currentTarget.closest("ds-input"),d=t.getAttribute("type")==="text";t.setAttribute("type",d?"password":"text"),n.currentTarget.setAttribute("label",d?"Mostrar senha":"Esconder senha")}),e.querySelector("[data-govbr]")?.addEventListener("click",async n=>{const t=n.currentTarget;t.setAttribute("aria-busy","true"),r(await k()),t.removeAttribute("aria-busy")}),e.addEventListener("submit",n=>{n.preventDefault();const t=Object.fromEntries(new FormData(e)),d=[["usuario","Informe o usuário.","login-usuario"],["orgao","Escolha o órgão.","login-orgao"],["senha","Informe a senha.","login-senha"]].filter(([i])=>!(t[i]||"").trim());for(const i of["usuario","senha"]){const c=e.querySelector(`ds-input[name="${i}"]`),P=d.find(([O])=>O===i);P?(c.setAttribute("status","error"),c.setAttribute("help",P[1])):(c.removeAttribute("status"),c.setAttribute("help",i==="usuario"?"Seu login de rede, sem o domínio. Exemplo: aribeiro":""))}if(d.length){s.innerHTML=`<ds-alert class="lab-login-aviso" tone="danger" heading="Corrija ${d.length===1?"o campo":`os ${d.length} campos`} para entrar" tabindex="-1">
        <ul>${d.map(([,i,c])=>`<li><a href="#${c}">${i}</a></li>`).join("")}</ul></ds-alert>`,s.querySelectorAll("a").forEach(i=>i.addEventListener("click",c=>{c.preventDefault(),document.getElementById(i.hash.slice(1))?.focus()})),s.firstElementChild.focus();return}if(t.senha==="errada"){l("erro"),u("senha").value="";return}if(t.usuario.trim().toLowerCase()==="semacesso"){l("semPermissao");return}a({usuario:t.usuario.trim(),orgao:t.orgao,via:"rede"})})}const A=o=>({control:{type:"select",labels:o},options:Object.keys(o)}),D={title:"Padrões/Login de sistema interno",tags:["autodocs"],argTypes:{caso:A(M),layout:A(L),estado:A(G)},args:{caso:"ambos",layout:"a",estado:"normal"},render:o=>{const a=document.createElement("div");return a.innerHTML=U(o),_(a,{aoEntrar:({usuario:r,via:e})=>{a.querySelector("[data-aviso]").innerHTML=`<ds-alert tone="success" heading="Entrou como ${r}">Via ${e}. No sistema, aqui abre a página inicial.</ds-alert>`},irGovbr:r=>window.open(r,"_blank","noopener")}),a},parameters:{layout:"fullscreen",densidadeFixa:"default",docs:{story:{inline:!1,height:"760px"},description:{component:`
Hoje cada sistema interno do Estado tem um login diferente: o GSI, o Monitor de Acessibilidade e o Responde MS pedem o mesmo login de rede com rótulos, ordem e links diferentes. Este padrão é o jeito único, montado com os componentes do DS oficial (\`ds-topbar\`, \`ds-input\`, \`ds-select\`, \`ds-divider\`, \`ds-button\`, \`ds-alert\`, \`ds-link\`, \`ds-info-system\`). Troque **caso**, **layout** e **estado** nos controles.

${x({oque:"A página de entrada de um sistema interno: entrar com a conta gov.br, com o login de rede (GSI) ou com os dois.",quando:"Em todo sistema interno que pede login. **Os dois juntos** quando o sistema aceita gov.br e login de rede; **só login de rede** quando ainda não tem gov.br (como o Responde MS); **só gov.br** quando o login é pelo SmartPass ou direto pelo gov.br.",naoQuando:"No portal do cidadão: ali o login é a página do SmartPass (só gov.br, com a contingência por CPF e código no e-mail). Não crie uma tela própria para o cidadão.",como:'\n- **Ordem fixa:** gov.br em cima (o caminho preferido), o separador "ou use o login de rede", depois **Usuário → Órgão → Senha** e o botão **Entrar**. O órgão completa o usuário; a senha fica junto do Entrar.\n- **Rótulo sempre acima do campo**, nunca só dentro dele. O campo Órgão mostra os domínios do GSI (`GET /gsi-auth/v1/Dominios`); o rótulo diz "Órgão (domínio da rede)" porque os valores são técnicos (SEGOV.MS).\n- **Formulário de verdade:** `<form>` com `ds-button type="submit"`. O Enter envia.\n- **O servidor chama o GSI**, nunca o navegador: `POST /Authenticate` com `{ dominio, loginAD, password }` e depois `/Usuario/Permissoes`.\n- **"Entrar com gov.br" leva à página do SmartPass** (`login.dev.pgd.ms.gov.br`, realm `plataforma-gov`), que mostra o botão do gov.br e cuida da contingência. O pedido de autorização é OIDC com PKCE (`code_challenge_method=S256`), `state` e `nonce`; sem PKCE o SmartPass recusa. Na volta, o sistema troca o `code` pelo token e busca o CPF em `/Usuario/{CPF}` no GSI.\n- **Cada sistema tem o próprio client no SmartPass**, com o `redirect_uri` dele. Pedir à X-VIA antes de configurar. **No lab**, o botão usa o client do portal (dev) só para mostrar a página: depois do gov.br, a volta cai no portal, não no SIGEP.\n- **Sem captcha na tela.** A proteção contra tentativas repetidas fica no servidor (bloqueio temporário depois de 5 erros, como no SmartPass).\n- **Erro de senha não diz qual campo errou** ("Usuário ou senha incorretos"), para não ajudar quem tenta adivinhar.\n- **Links:** "Esqueci minha senha" (só com login de rede) e "Precisa de ajuda?". O destino do "Esqueci minha senha" ainda está em aberto: hoje é o Autoatendimento, que vai sair do ar.\n- **Moldura:** `ds-topbar` com o selo ms.gov.br em cima e `ds-info-system` embaixo, sem menu nem barra do sistema (ninguém entrou ainda).\n- **Só gov.br:** quando o sistema entra todo pelo SmartPass, a tela própria pode nem existir: o sistema manda direto para a página do SmartPass.',a11y:'Um só `h1` ("Entrar no SIGEP"). Campos com rótulo visível, `autocomplete` (`username`, `current-password`) e erro ligado por `aria-describedby` (o `ds-input` já faz). Com campo vazio, um resumo no topo (`ds-alert` com papel `alert`) recebe o foco e cada item leva ao campo. "Mostrar senha" é um botão com nome que muda ("Esconder senha"). Funciona só com teclado.',fontes:"Telas atuais do [GSI](https://gsi.ms.gov.br), do Monitor de Acessibilidade e do Responde MS; [gov.br DS: botão Entrar com gov.br](https://www.gov.br/ds/components/sign-in); [GOV.UK: Sign in](https://design-system.service.gov.uk/patterns/create-accounts/); doc do SmartPass (contingência do gov.br)."})}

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

**No lab:** a senha \`errada\` mostra o erro, o usuário \`semacesso\` mostra a falta de permissão e qualquer outro login entra.`}}}},g={name:"gov.br e login de rede"},p={name:"Só login de rede",args:{caso:"rede"}},b={name:"Só gov.br",args:{caso:"govbr"}},v={name:"Layout B: tela dividida",args:{layout:"b"}},S={name:"Layout C: sistema ao lado",args:{layout:"c"}},h={name:"Estado: usuário ou senha errados",args:{estado:"erro"}},f={name:"Estado: sem permissão",args:{estado:"semPermissao"}},E={name:"Estado: gov.br fora do ar",args:{estado:"govbrFora"}},y={name:"Estado: carregando os órgãos",args:{estado:"carregando"}},R=["Padrao","SoRede","SoGovbr","LayoutB","LayoutC","Erro","SemPermissao","GovbrFora","Carregando"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'gov.br e login de rede'
}`,...g.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Só login de rede',
  args: {
    caso: 'rede'
  }
}`,...p.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Só gov.br',
  args: {
    caso: 'govbr'
  }
}`,...b.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Layout B: tela dividida',
  args: {
    layout: 'b'
  }
}`,...v.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Layout C: sistema ao lado',
  args: {
    layout: 'c'
  }
}`,...S.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Estado: usuário ou senha errados',
  args: {
    estado: 'erro'
  }
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Estado: sem permissão',
  args: {
    estado: 'semPermissao'
  }
}`,...f.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Estado: gov.br fora do ar',
  args: {
    estado: 'govbrFora'
  }
}`,...E.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Estado: carregando os órgãos',
  args: {
    estado: 'carregando'
  }
}`,...y.parameters?.docs?.source}}};export{y as Carregando,h as Erro,E as GovbrFora,v as LayoutB,S as LayoutC,g as Padrao,f as SemPermissao,b as SoGovbr,p as SoRede,R as __namedExportsOrder,D as default};
