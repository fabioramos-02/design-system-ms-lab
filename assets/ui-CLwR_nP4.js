const S=[{id:"2026/01482",assunto:"Concessão de diárias",orgao:"SEGOV",responsavel:"Ana Ribeiro",entrada:"18/11/2026",dias:7,status:["Em análise","info"]},{id:"2026/01477",assunto:"Licença para capacitação",orgao:"SAD",responsavel:"Bruno Costa",entrada:"17/11/2026",dias:8,status:["Pendente de documento","warning"]},{id:"2026/01470",assunto:"Ressarcimento de despesa",orgao:"SEFAZ",responsavel:"Carla Mendes",entrada:"14/11/2026",dias:11,status:["Atrasado","error"]},{id:"2026/01466",assunto:"Progressão funcional",orgao:"SED",responsavel:"Diego Alves",entrada:"13/11/2026",dias:12,status:["Em análise","info"]},{id:"2026/01459",assunto:"Cessão de servidor",orgao:"SES",responsavel:"Elisa Prado",entrada:"11/11/2026",dias:14,status:["Concluído","success"]},{id:"2026/01451",assunto:"Auxílio-transporte",orgao:"SEJUSP",responsavel:"Fábio Nunes",entrada:"10/11/2026",dias:15,status:["Concluído","success"]},{id:"2026/01448",assunto:"Férias — alteração de período",orgao:"DETRAN",responsavel:"Gisele Rocha",entrada:"07/11/2026",dias:18,status:["Pendente de documento","warning"]},{id:"2026/01440",assunto:"Concessão de diárias",orgao:"IAGRO",responsavel:"Hugo Lima",entrada:"05/11/2026",dias:20,status:["Arquivado","neutral"]}],A=["jun","jul","ago","set","out","nov"],C={Digital:[8200,9100,10400,11800,12900,14100],Presencial:[6100,5900,5600,5200,4900,4500]},q=[["DETRAN",6510],["SEFAZ",4020],["SED",2870],["SES",2560],["SEJUSP",1790],["IAGRO",850]],j=a=>{const s=document.createElement("div");return s.innerHTML=a.trim(),s.firstElementChild},w=([a,s])=>`<span class="lab-status lab-status--${s}">${a}</span>`,f=a=>a.toLocaleString("pt-BR");function L({select:a=!1,caption:s="Processos da unidade",linhas:n=S}={}){return`
  <div class="lab-table-wrap" tabindex="0" aria-label="${s}">
    <table class="lab-table">
      <caption>${s} <span class="muted">(${n.length})</span></caption>
      <thead><tr>
        ${a?'<th class="col-check" scope="col"><input type="checkbox" data-all aria-label="Selecionar todos os processos da página"></th>':""}
        <th scope="col" aria-sort="none"><button class="sort" data-key="assunto">Assunto</button></th>
        <th scope="col">Processo</th>
        <th scope="col" aria-sort="none"><button class="sort" data-key="orgao">Órgão</button></th>
        <th scope="col">Responsável</th>
        <th scope="col" class="num" aria-sort="none"><button class="sort" data-key="dias">Dias</button></th>
        <th scope="col">Situação</th>
      </tr></thead>
      <tbody>
        ${n.map(t=>`
        <tr data-id="${t.id}" data-assunto="${t.assunto}" data-orgao="${t.orgao}" data-dias="${t.dias}">
          ${a?`<td><input type="checkbox" data-row aria-label="Selecionar ${t.assunto}, processo ${t.id}"></td>`:""}
          <td><button class="link-row" data-abrir="${t.id}">${t.assunto}</button></td>
          <td>${t.id}</td><td>${t.orgao}</td><td>${t.responsavel}</td>
          <td class="num">${t.dias}</td><td>${w(t.status)}</td>
        </tr>`).join("")}
      </tbody>
    </table>
  </div>
  <p class="sr-only" aria-live="polite" data-anuncio></p>`}function M(a){a.querySelectorAll(".sort").forEach(s=>s.addEventListener("click",()=>{const n=s.closest("th"),t=s.dataset.key,e=n.getAttribute("aria-sort")!=="ascending";a.querySelectorAll("th[aria-sort]").forEach(i=>i.setAttribute("aria-sort","none")),n.setAttribute("aria-sort",e?"ascending":"descending");const l=a.querySelector("tbody");[...l.rows].sort((i,b)=>{const c=i.dataset[t],h=b.dataset[t],p=isNaN(c)?c.localeCompare(h,"pt-BR"):c-h;return e?p:-p}).forEach(i=>l.appendChild(i));const r=a.querySelector("[data-anuncio]");r&&(r.textContent=`Ordenado por ${s.textContent}, ${e?"crescente":"decrescente"}.`)}))}function O(a){const s=a.querySelector("[data-all]"),n=[...a.querySelectorAll("[data-row]")],t=a.querySelector(".lab-batch"),e=a.querySelector(".lab-batch .count"),l=()=>{const o=n.filter(r=>r.checked).length;n.forEach(r=>r.closest("tr").setAttribute("aria-selected",r.checked)),s.checked=o===n.length,s.indeterminate=o>0&&o<n.length,t&&(t.classList.toggle("is-on",o>0),e.textContent=`${o} selecionado${o>1?"s":""}`),a.querySelectorAll("[data-abrir]").forEach(r=>{r.tabIndex=o?-1:0,r.style.pointerEvents=o?"none":""})};s.addEventListener("change",()=>{n.forEach(o=>{o.checked=s.checked}),l()}),n.forEach(o=>o.addEventListener("change",l)),a.querySelector("[data-cancelar]")?.addEventListener("click",()=>{s.checked=!1,s.dispatchEvent(new Event("change"))})}const P=()=>`
  <div class="lab-batch" role="region" aria-label="Ações em lote">
    <span class="count">0 selecionados</span>
    <button class="lab-btn">Encaminhar</button>
    <button class="lab-btn">Atribuir responsável</button>
    <button class="lab-btn">Arquivar</button>
    <span class="spacer" style="flex:1"></span>
    <button class="lab-btn lab-btn--ghost" data-cancelar>Cancelar</button>
  </div>`,R=({chips:a=!0}={})=>`
  <div class="lab-toolbar" role="toolbar" aria-label="Ferramentas da lista de processos">
    <label class="sr-only" for="busca">Buscar processo</label>
    <input id="busca" class="lab-input" type="search" placeholder="Buscar por assunto ou número">
    <label class="sr-only" for="f-org">Órgão</label>
    <select id="f-org" class="lab-select"><option>Órgão: todos</option><option>SEGOV</option><option>SEFAZ</option></select>
    <label class="sr-only" for="f-sit">Situação</label>
    <select id="f-sit" class="lab-select"><option>Situação: em aberto</option><option>Todas</option></select>
    <span class="spacer"></span>
    <button class="lab-btn">Exportar</button>
    <button class="lab-btn lab-btn--primary">Novo processo</button>
  </div>
  ${a?`<div class="lab-chips" aria-label="Filtros aplicados">
    <span class="muted" style="font-size:12px">Filtros:</span>
    <span class="lab-chip">Situação: em aberto <button aria-label="Remover filtro Situação: em aberto">×</button></span>
    <span class="lab-chip">Entrada: últimos 30 dias <button aria-label="Remover filtro Entrada: últimos 30 dias">×</button></span>
    <button class="lab-btn lab-btn--ghost lab-btn--sm">Limpar filtros</button>
  </div>`:""}`;function B(a){const s=a.querySelector(".lab-md"),n=a.querySelector(".lab-panel"),t=e=>{const l=S.find(o=>o.id===e);a.querySelectorAll("tbody tr").forEach(o=>o.setAttribute("aria-current",o.dataset.id===e?"true":"false")),a.querySelectorAll("tbody tr").forEach(o=>{o.style.background=o.dataset.id===e?"var(--ds-color-accent-soft)":""}),n.querySelector("h2").textContent=l.assunto,n.querySelector(".body").innerHTML=`
      <dl><dt>Processo</dt><dd>${l.id}</dd><dt>Órgão</dt><dd>${l.orgao}</dd><dt>Responsável</dt><dd>${l.responsavel}</dd>
      <dt>Entrada</dt><dd>${l.entrada}</dd><dt>Situação</dt><dd>${w(l.status)}</dd></dl>
      <label class="lab-field">Despacho<textarea class="lab-input" rows="3" style="height:auto;padding:8px 12px"></textarea></label>
      <div style="display:flex;gap:8px"><button class="lab-btn lab-btn--primary">Salvar despacho</button><button class="lab-btn">Encaminhar</button></div>`,s.classList.add("is-open"),n.querySelector("h2").focus()};return a.querySelectorAll("[data-abrir]").forEach(e=>e.addEventListener("click",()=>t(e.dataset.abrir))),n.querySelector("[data-fechar]").addEventListener("click",()=>{s.classList.remove("is-open")}),t}const D=()=>`
  <aside class="lab-panel" aria-label="Detalhe do processo">
    <header><h2 tabindex="-1">Processo</h2><button class="lab-btn lab-btn--ghost lab-btn--sm" data-fechar aria-label="Fechar detalhe">✕</button></header>
    <div class="body"></div>
  </aside>`,v=a=>`var(--lab-data-${a+1})`;function F(a,{max:s=Math.max(...a.map(n=>n[1]))}={}){const n=a.length*34+10,t=520,e=80;return`<svg viewBox="0 0 ${t} ${n}" role="img" aria-hidden="true">
    ${a.map(([l,o],r)=>{const i=6+r*34,b=(t-e-60)*o/s;return`<text x="${e-8}" y="${i+17}" text-anchor="end">${l}</text>
        <rect x="${e}" y="${i+4}" width="${b}" height="20" rx="3" fill="${v(0)}"></rect>
        <text x="${e+b+6}" y="${i+18}">${f(o)}</text>`}).join("")}
  </svg>`}function G(a,s){const r=Object.values(a).flat(),i=Math.ceil(Math.max(...r)/4e3)*4e3,b=d=>48+d*402/(s.length-1),c=d=>190-174*d/i,h=[0,i/2,i].map(d=>`<line x1="48" x2="450" y1="${c(d)}" y2="${c(d)}" stroke="var(--ds-color-border)"></line><text x="42" y="${c(d)+4}" text-anchor="end">${f(d/1e3)} mil</text>`).join(""),p=s.map((d,u)=>`<text x="${b(u)}" y="208" text-anchor="middle">${d}</text>`).join(""),E=Object.entries(a).map(([d,u],$)=>{const k=u.map((m,g)=>`${g?"L":"M"}${b(g)},${c(m)}`).join(" "),x=u.length-1;return`<path d="${k}" fill="none" stroke="${v($)}" stroke-width="3" ${$?'stroke-dasharray="6 4"':""}></path>
      ${u.map((m,g)=>`<circle cx="${b(g)}" cy="${c(m)}" r="3.5" fill="${v($)}"></circle>`).join("")}
      <text x="${b(x)+8}" y="${c(u[x])+4}" style="fill:${v($)};font-weight:600">${d}</text>`}).join("");return`<svg viewBox="0 0 520 230" role="img" aria-hidden="true">${h}${p}${E}</svg>`}const N=({titulo:a,sub:s,svg:n,legenda:t="",tabela:e,fonte:l,atualizado:o,metodo:r})=>`
  <figure class="lab-chart" style="margin:0">
    <header><div><h3>${a}</h3><p>${s}</p></div>
      <button class="lab-btn lab-btn--ghost lab-btn--sm">Baixar CSV</button></header>
    <div class="body">${n}</div>
    ${t}
    <details><summary>Ver como tabela</summary>${e}</details>
    <footer><span><b>Fonte:</b> ${l}</span><span><b>Atualizado em:</b> ${o}</span>${r?`<span><b>Método:</b> ${r}</span>`:""}</footer>
  </figure>`,H=(a,s,n)=>`
  <table class="lab-table" style="margin-top:8px"><caption class="sr-only">${n}</caption>
    <thead><tr>${a.map((t,e)=>`<th scope="col"${e?' class="num"':""}>${t}</th>`).join("")}</tr></thead>
    <tbody>${s.map(t=>`<tr>${t.map((e,l)=>l?`<td class="num">${typeof e=="number"?f(e):e}</td>`:`<th scope="row">${e}</th>`).join("")}</tr>`).join("")}</tbody>
  </table>`,y={sino:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',apps:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',ajuda:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>'};function T({base:a="",sistema:s,orgao:n="SEGOV",usuario:t="Ana Ribeiro",menu:e=null,conteudo:l="",versao:o="0.1.0"}){const r=t.split(" ").map(i=>i[0]).slice(0,2).join("");return`
  <div class="lab-shell${e?"":" lab-shell--sem-menu"}">
    <div class="lab-govbar">
      <a class="lab-selo" href="https://www.ms.gov.br" target="_blank" rel="noopener">ms.gov.br</a>
      <span class="spacer"></span>
      <a href="https://www.ouvidoria.ms.gov.br" target="_blank" rel="noopener">Ouvidoria</a>
      <a href="https://www.transparencia.ms.gov.br" target="_blank" rel="noopener">Transparência</a>
    </div>
    <header class="lab-appbar">
      ${e?`<button class="lab-icone lab-menu-btn" aria-label="Abrir o menu" aria-expanded="false" onclick="const sh=this.closest('.lab-shell');const ab=sh.classList.toggle('menu-aberto');this.setAttribute('aria-expanded',ab)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>`:""}
      <a class="marca" href="#/"><img src="${a}shared/brasao-ms.svg" alt=""><span>${s}<small>Governo de Mato Grosso do Sul · ${n}</small></span></a>
      <div class="busca"><label class="sr-only" for="busca-global">Buscar no sistema</label><input id="busca-global" class="lab-input" type="search" placeholder="Buscar no sistema"></div>
      <div class="icones">
        <button class="lab-icone" aria-label="Notificações, 3 novas">${y.sino}<span class="bolha" aria-hidden="true">3</span></button>
        <button class="lab-icone" aria-label="Outros sistemas">${y.apps}</button>
        <button class="lab-icone" aria-label="Ajuda">${y.ajuda}</button>
      </div>
      <div class="lab-conta"><span class="lab-avatar" aria-hidden="true">${r}</span><span>${t}</span></div>
    </header>
    ${e?`<div class="lab-veu" onclick="this.closest('.lab-shell').classList.remove('menu-aberto')"></div>
    <nav class="lab-side" aria-label="Menu do sistema" onclick="if(event.target.closest('a'))this.closest('.lab-shell').classList.remove('menu-aberto')"><div class="titulo">Menu</div>${e.map(([i,b,c])=>`<a href="${b}"${c?' aria-current="page"':""}>${i}</a>`).join("")}</nav>`:""}
    <main class="lab-main" id="conteudo">${l}</main>
    <footer class="lab-infosys">IP: 10.5.6.172 &nbsp;|&nbsp; ${s} versão ${o} &nbsp;|&nbsp; Publicado em 25/11/2026 &nbsp;|&nbsp; HOM · dados fictícios</footer>
  </div>`}export{R as a,P as b,O as c,N as d,j as e,H as f,C as g,G as h,D as i,B as j,F as k,M as l,A as m,q as n,T as o,S as p,L as t};
