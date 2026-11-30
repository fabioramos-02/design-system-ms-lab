import{d as l,f as i,m as r,g as t,h as u,k as g,e as x,o as v,a as f,b as A,t as E,i as P,l as $,c as h,j as D,n as d}from"./ui-CLwR_nP4.js";const S={title:"Telas/Exemplos",parameters:{layout:"fullscreen",densidadeFixa:"compact"}},s={name:"Sistema interno — fila de processos",render:()=>{const e=x(v({sistema:"Gestão de Processos",menu:[["Fila de processos","#",!0],["Meus despachos","#"],["Relatórios","#"],["Configurações","#"]],conteudo:`<h1>Fila de processos</h1>${f()}${A()}
        <div class="lab-md"><div>${E({select:!0,caption:"Processos em aberto na SEGOV"})}</div>${P()}</div>`}));return $(e),h(e),D(e),e}},o=(e,a,c,m,p,b)=>`
  <div class="lab-kpi"><span class="label">${e}</span><span class="value">${a}</span>
  <span class="delta--${p?"up":"down"}">${m?"▲":"▼"} ${c} <span class="muted">vs. outubro</span></span><span class="meta">${b}</span></div>`,n={name:"Painel de BI — atendimentos",render:()=>`
    <div style="display:grid;gap:16px;max-width:1280px;margin:0 auto">
      <div><h1>Atendimentos ao cidadão</h1><p class="muted" style="margin:4px 0 0">Todos os órgãos · últimos 6 meses</p></div>
      <form class="lab-filterbar" aria-label="Filtros do painel" onsubmit="return false">
        <label class="lab-field">Período<select class="lab-select"><option>Últimos 6 meses</option></select></label>
        <label class="lab-field">Órgão<select class="lab-select"><option>Todos os órgãos</option></select></label>
        <label class="lab-field">Canal<select class="lab-select"><option>Digital e presencial</option></select></label>
        <button class="lab-btn lab-btn--primary">Aplicar</button>
      </form>
      <section class="lab-grid lab-grid--kpis" aria-label="Indicadores">
        ${o("Atendimentos em nov.","18.600","4,5%",!0,!0,"Fonte: Painel de Atendimento")}
        ${o("Feitos no digital","75,8%","3,3 p.p.",!0,!0,"Meta 2026: 70%")}
        ${o("Tempo médio","2,4 dias","0,6 dia",!1,!0,"Do pedido à conclusão")}
        ${o("Avaliação média","4,3 de 5","0,1",!1,!1,"2.310 avaliações")}
      </section>
      <section class="lab-grid lab-grid--2">
        ${l({titulo:"O atendimento digital cresceu 72% em seis meses",sub:"Atendimentos por mês e canal, jun. a nov. de 2026",svg:u(t,r),tabela:i(["Mês","Digital","Presencial"],r.map((e,a)=>[e,t.Digital[a],t.Presencial[a]]),"Atendimentos por mês"),fonte:"Painel de Atendimento",atualizado:"25/11/2026, 08:30",metodo:"atendimentos concluídos"})}
        ${l({titulo:"DETRAN concentra 35% dos atendimentos",sub:"Atendimentos em novembro por órgão",svg:g(d),tabela:i(["Órgão","Atendimentos"],d,"Atendimentos por órgão"),fonte:"Painel de Atendimento",atualizado:"25/11/2026, 08:30"})}
      </section>
    </div>`},M=["SistemaInterno","PainelBI"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Sistema interno — fila de processos',
  render: () => {
    const r = el(moldura({
      sistema: 'Gestão de Processos',
      menu: [['Fila de processos', '#', true], ['Meus despachos', '#'], ['Relatórios', '#'], ['Configurações', '#']],
      conteudo: \`<h1>Fila de processos</h1>\${toolbar()}\${barraLote()}
        <div class="lab-md"><div>\${tabelaProcessos({
        select: true,
        caption: 'Processos em aberto na SEGOV'
      })}</div>\${painelDetalhe()}</div>\`
    }));
    ligarOrdenacao(r);
    ligarSelecao(r);
    ligarDetalhe(r);
    return r;
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Painel de BI — atendimentos',
  render: () => \`
    <div style="display:grid;gap:16px;max-width:1280px;margin:0 auto">
      <div><h1>Atendimentos ao cidadão</h1><p class="muted" style="margin:4px 0 0">Todos os órgãos · últimos 6 meses</p></div>
      <form class="lab-filterbar" aria-label="Filtros do painel" onsubmit="return false">
        <label class="lab-field">Período<select class="lab-select"><option>Últimos 6 meses</option></select></label>
        <label class="lab-field">Órgão<select class="lab-select"><option>Todos os órgãos</option></select></label>
        <label class="lab-field">Canal<select class="lab-select"><option>Digital e presencial</option></select></label>
        <button class="lab-btn lab-btn--primary">Aplicar</button>
      </form>
      <section class="lab-grid lab-grid--kpis" aria-label="Indicadores">
        \${kpi('Atendimentos em nov.', '18.600', '4,5%', true, true, 'Fonte: Painel de Atendimento')}
        \${kpi('Feitos no digital', '75,8%', '3,3 p.p.', true, true, 'Meta 2026: 70%')}
        \${kpi('Tempo médio', '2,4 dias', '0,6 dia', false, true, 'Do pedido à conclusão')}
        \${kpi('Avaliação média', '4,3 de 5', '0,1', false, false, '2.310 avaliações')}
      </section>
      <section class="lab-grid lab-grid--2">
        \${conteiner({
    titulo: 'O atendimento digital cresceu 72% em seis meses',
    sub: 'Atendimentos por mês e canal, jun. a nov. de 2026',
    svg: linhas(atendimentosPorMes, meses),
    tabela: tabelaSimples(['Mês', 'Digital', 'Presencial'], meses.map((m, i) => [m, atendimentosPorMes.Digital[i], atendimentosPorMes.Presencial[i]]), 'Atendimentos por mês'),
    fonte: 'Painel de Atendimento',
    atualizado: '25/11/2026, 08:30',
    metodo: 'atendimentos concluídos'
  })}
        \${conteiner({
    titulo: 'DETRAN concentra 35% dos atendimentos',
    sub: 'Atendimentos em novembro por órgão',
    svg: barrasH(porOrgao),
    tabela: tabelaSimples(['Órgão', 'Atendimentos'], porOrgao, 'Atendimentos por órgão'),
    fonte: 'Painel de Atendimento',
    atualizado: '25/11/2026, 08:30'
  })}
      </section>
    </div>\`
}`,...n.parameters?.docs?.source}}};export{n as PainelBI,s as SistemaInterno,M as __namedExportsOrder,S as default};
