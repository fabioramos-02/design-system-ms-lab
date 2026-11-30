import{e as x}from"./ui-CLwR_nP4.js";const F={title:"Telas/SGDE Frequência",parameters:{layout:"fullscreen",densidadeFixa:"compact"}},f=["Ana Clara","Bruno","Camila","Davi","Eduarda","Felipe","Gabriela","Heitor","Isadora","João Pedro","Kauane","Lucas","Manuela","Nicolas","Olívia","Pedro Henrique","Rafaela","Samuel","Talita","Vinícius","Yasmin","Arthur","Beatriz","Caio","Débora","Enzo","Fernanda","Gustavo","Helena","Igor"],r=["02/10","09/10","23/10","30/10","06/11","13/11","27/11","04/12","11/12"],h={3:[1,4,6],7:[1],18:[1,2,3,4,5],21:[3],26:[6]},v=f.map((e,a)=>{const s=(h[a]||[]).length,o=Math.round(100-s/r.length*100),l={n:a+1,nome:e,faltas:s,presenca:{status:o<75?"danger":s?"warning":"success",text:`${o}%`}};return r.forEach((p,i)=>{l[`a${i}`]=(h[a]||[]).includes(i)?"F":"·"}),{id:String(a+1),cells:l}}),E=Object.values(h).flat().length,m=100-E/(f.length*r.length)*100,$=v.filter(e=>parseInt(e.cells.presenca.text,10)<75).length,_=e=>`${e.toFixed(1).replace(".",",")}%`,d=e=>JSON.stringify(e).replace(/'/g,"&#39;"),n=e=>{const a=String(e).padStart(2,"0");return`<a class="lab-marca" href="?path=/docs/comece-aqui-da-heurística-ao-ds--docs#achado-${e}" target="_top" title="Achado ${a} do Gilson">${a}</a>`},D=[{label:"Início",href:"#",icon:"home"},{label:"Portal do professor",icon:"book",children:[{label:"Diário de classe",href:"#",current:!0},{label:"Planejamento",href:"#"},{label:"Avaliações",href:"#"}]},{label:"Central de matrículas",href:"#",icon:"users"},{label:"Cadastros básicos",icon:"file-text",children:[{label:"Escolas",href:"#"},{label:"Turmas",href:"#"}]},{label:"Relatórios",href:"#",icon:"chart-line"},{label:"Administrativo",icon:"settings",children:[{label:"Usuários",href:"#"},{label:"Educacenso",href:"#"}]}],k=[{label:"Início",href:"#"},{label:"Portal do professor",href:"#"},{label:"Diário de classe",href:"#"},{label:"Frequência"}],S=[{key:"n",label:"Nº",sortable:!0},{key:"nome",label:"Aluno",sortable:!0},...r.map((e,a)=>({key:`a${a}`,label:e,align:"center"})),{key:"faltas",label:"Faltas",align:"end",sortable:!0},{key:"presenca",label:"Presença",sortable:!0}],u={name:"Antes e depois",render:()=>{const e=x(`
    <div class="lab-ad">
      <div class="lab-ad__topo">
        <h1>SGDE · Frequência: antes e depois</h1>
        <p class="muted">A tela do Diário de classe que o Gilson avaliou tem 6 achados (09 a 14). Antes, o print do estudo
        dele, com os nomes tarjados. Depois, a mesma tela só com componentes do DS oficial. Cada número leva ao achado.</p>
      </div>
      <div class="lab-ad__lados">
        <figure class="lab-ad__antes">
          <figcaption><b>Antes</b> · print do estudo do Gilson</figcaption>
          <a href="heuristica/achado-09.webp" target="_blank" rel="noopener"><img src="heuristica/achado-09.webp" alt="Print da Frequência do SGDE com os problemas marcados em vermelho e os nomes dos alunos tarjados"></a>
        </figure>
        <section class="lab-ad__depois" aria-label="Depois: a tela com o DS oficial">
          <p class="lab-ad__rotulo"><b>Depois</b> · com o DS oficial (dados fictícios)</p>
          <div class="lab-ad__tela">
            <div class="lab-ad__menu">${n(11)}
              <ds-drawer collapsed workspace="SGDE" user-name="Ana Ribeiro" home-href="#" logout-href="#" help-href="#" items='${d(D)}'></ds-drawer>
            </div>
            <div class="lab-ad__conteudo">
              <div class="lab-ad__linha">${n(10)}<ds-breadcrumb back-href="#" items='${d(k)}'></ds-breadcrumb></div>
              <ds-page-header heading="Frequência" size="md" description="1º ano A · Arte · 4º bimestre de 2024"></ds-page-header>
              <div class="lab-ad__linha">${n(14)}
                <form class="lab-ad__filtros" aria-label="Período da frequência" onsubmit="return false">
                  <ds-select label="Bimestre" value="4" select-id="f-bim" options='${d([1,2,3,4].map(a=>({label:`${a}º bimestre`,value:String(a)})))}'></ds-select>
                  <ds-select label="Disciplina" value="arte" select-id="f-disc" options='${d([{label:"Arte",value:"arte"},{label:"Matemática",value:"mat"}])}'></ds-select>
                  <ds-button type="submit" icon="filter">Listar</ds-button>
                </form>
              </div>
              <div class="lab-ad__linha">${n(9)}
                <div class="lab-ad__kpis">
                  <ds-kpi label="Alunos" value="${f.length}" icon="users" appearance="outline" size="sm"></ds-kpi>
                  <ds-kpi label="Aulas no período" value="${r.length}" icon="calendar" appearance="outline" size="sm"></ds-kpi>
                  <ds-kpi label="Presença da turma" value="${_(m)}" icon="check-circle" tone="success" appearance="outline" size="sm"
                    progress="${Math.round(m)}" progress-text="Presença de ${_(m)}"></ds-kpi>
                  <ds-kpi label="Abaixo de 75% de presença" value="${$}" icon="alert-triangle" tone="danger" appearance="outline" size="sm"
                    help="Aluno com mais de 25% de faltas no período"></ds-kpi>
                </div>
              </div>
              <div class="lab-ad__linha">${n(12)}
                <ds-accordion variant="joined">
                  <ds-accordion-item heading="Dados da turma">
                    <dl class="lab-ad__dados"><dt>Ano</dt><dd>2024</dd><dt>Unidade escolar</dt><dd>EE Exemplo</dd><dt>Curso</dt><dd>Ensino Médio</dd>
                    <dt>Turma</dt><dd>1º ano A</dd><dt>Disciplina</dt><dd>Arte</dd><dt>Período</dt><dd>02/10 a 11/12/2024</dd></dl>
                  </ds-accordion-item>
                </ds-accordion>
              </div>
              <div class="lab-ad__linha">${n(13)}
                <ds-table caption="Frequência por aula (F = falta)" zebra sort="n" columns='${d(S)}' rows='${d(v)}'></ds-table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>`);return e.addEventListener("dsSort",a=>{const s=e.querySelector("ds-table"),{key:o}=a.detail,l=s.getAttribute("sort")===o&&s.getAttribute("sort-dir")!=="desc"?"desc":"asc",p=t=>t&&typeof t=="object"?parseInt(t.text,10):t,i=[...v].sort((t,g)=>{const b=p(t.cells[o]),A=p(g.cells[o]);return(typeof b=="string"?b.localeCompare(A,"pt-BR"):b-A)*(l==="desc"?-1:1)}),c=s.cloneNode(!1);c.setAttribute("rows",JSON.stringify(i)),c.setAttribute("sort",o),c.setAttribute("sort-dir",l),s.replaceWith(c)}),e}},q=["AntesEDepois"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Antes e depois',
  render: () => {
    const r = el(\`
    <div class="lab-ad">
      <div class="lab-ad__topo">
        <h1>SGDE · Frequência: antes e depois</h1>
        <p class="muted">A tela do Diário de classe que o Gilson avaliou tem 6 achados (09 a 14). Antes, o print do estudo
        dele, com os nomes tarjados. Depois, a mesma tela só com componentes do DS oficial. Cada número leva ao achado.</p>
      </div>
      <div class="lab-ad__lados">
        <figure class="lab-ad__antes">
          <figcaption><b>Antes</b> · print do estudo do Gilson</figcaption>
          <a href="heuristica/achado-09.webp" target="_blank" rel="noopener"><img src="heuristica/achado-09.webp" alt="Print da Frequência do SGDE com os problemas marcados em vermelho e os nomes dos alunos tarjados"></a>
        </figure>
        <section class="lab-ad__depois" aria-label="Depois: a tela com o DS oficial">
          <p class="lab-ad__rotulo"><b>Depois</b> · com o DS oficial (dados fictícios)</p>
          <div class="lab-ad__tela">
            <div class="lab-ad__menu">\${marca(11)}
              <ds-drawer collapsed workspace="SGDE" user-name="Ana Ribeiro" home-href="#" logout-href="#" help-href="#" items='\${json(MENU)}'></ds-drawer>
            </div>
            <div class="lab-ad__conteudo">
              <div class="lab-ad__linha">\${marca(10)}<ds-breadcrumb back-href="#" items='\${json(TRILHA)}'></ds-breadcrumb></div>
              <ds-page-header heading="Frequência" size="md" description="1º ano A · Arte · 4º bimestre de 2024"></ds-page-header>
              <div class="lab-ad__linha">\${marca(14)}
                <form class="lab-ad__filtros" aria-label="Período da frequência" onsubmit="return false">
                  <ds-select label="Bimestre" value="4" select-id="f-bim" options='\${json([1, 2, 3, 4].map(b => ({
      label: \`\${b}º bimestre\`,
      value: String(b)
    })))}'></ds-select>
                  <ds-select label="Disciplina" value="arte" select-id="f-disc" options='\${json([{
      label: 'Arte',
      value: 'arte'
    }, {
      label: 'Matemática',
      value: 'mat'
    }])}'></ds-select>
                  <ds-button type="submit" icon="filter">Listar</ds-button>
                </form>
              </div>
              <div class="lab-ad__linha">\${marca(9)}
                <div class="lab-ad__kpis">
                  <ds-kpi label="Alunos" value="\${ALUNOS.length}" icon="users" appearance="outline" size="sm"></ds-kpi>
                  <ds-kpi label="Aulas no período" value="\${AULAS.length}" icon="calendar" appearance="outline" size="sm"></ds-kpi>
                  <ds-kpi label="Presença da turma" value="\${pct(presencaTurma)}" icon="check-circle" tone="success" appearance="outline" size="sm"
                    progress="\${Math.round(presencaTurma)}" progress-text="Presença de \${pct(presencaTurma)}"></ds-kpi>
                  <ds-kpi label="Abaixo de 75% de presença" value="\${abaixo75}" icon="alert-triangle" tone="danger" appearance="outline" size="sm"
                    help="Aluno com mais de 25% de faltas no período"></ds-kpi>
                </div>
              </div>
              <div class="lab-ad__linha">\${marca(12)}
                <ds-accordion variant="joined">
                  <ds-accordion-item heading="Dados da turma">
                    <dl class="lab-ad__dados"><dt>Ano</dt><dd>2024</dd><dt>Unidade escolar</dt><dd>EE Exemplo</dd><dt>Curso</dt><dd>Ensino Médio</dd>
                    <dt>Turma</dt><dd>1º ano A</dd><dt>Disciplina</dt><dd>Arte</dd><dt>Período</dt><dd>02/10 a 11/12/2024</dd></dl>
                  </ds-accordion-item>
                </ds-accordion>
              </div>
              <div class="lab-ad__linha">\${marca(13)}
                <ds-table caption="Frequência por aula (F = falta)" zebra sort="n" columns='\${json(COLUNAS)}' rows='\${json(linhas)}'></ds-table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>\`);
    // Ordenação: o ds-table emite dsSort; a tela reordena as linhas e devolve a coluna e a direção.
    // ponytail: o ds-table 0.17.2 emite sempre "asc" e não redesenha quando \`rows\` muda; a tela alterna a direção
    // e troca o elemento. Quando o DS corrigir, basta mudar os atributos.
    r.addEventListener('dsSort', e => {
      const t = r.querySelector('ds-table');
      const {
        key
      } = e.detail;
      const dir = t.getAttribute('sort') === key && t.getAttribute('sort-dir') !== 'desc' ? 'desc' : 'asc';
      const v = x => x && typeof x === 'object' ? parseInt(x.text, 10) : x;
      const ord = [...linhas].sort((a, b) => {
        const x = v(a.cells[key]);
        const y = v(b.cells[key]);
        return (typeof x === 'string' ? x.localeCompare(y, 'pt-BR') : x - y) * (dir === 'desc' ? -1 : 1);
      });
      const novo = t.cloneNode(false);
      novo.setAttribute('rows', JSON.stringify(ord));
      novo.setAttribute('sort', key);
      novo.setAttribute('sort-dir', dir);
      t.replaceWith(novo);
    });
    return r;
  }
}`,...u.parameters?.docs?.source}}};export{u as AntesEDepois,q as __namedExportsOrder,F as default};
