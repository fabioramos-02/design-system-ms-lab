import{u as s,j as e,M as t,C as i}from"./blocks-e_I-HRbh.js";import{D as a,T as r}from"./Densidade.stories-WW_FzNmA.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-DBYbRu7y.js";import"./ui-CLwR_nP4.js";function d(o){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{of:a}),`
`,e.jsx(n.h1,{id:"densidade-o-mesmo-componente-três-medidas",children:"Densidade: o mesmo componente, três medidas"}),`
`,e.jsxs(n.p,{children:[`O portal do cidadão precisa de respiro. O sistema interno precisa de mais informação por tela. A resposta não
é outro componente: é o `,e.jsx(n.strong,{children:"mesmo componente"})," com outra medida. As cores, a fonte e o foco continuam iguais."]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Densidade"}),e.jsx(n.th,{children:"Linha da tabela"}),e.jsx(n.th,{children:"Controle (campo, botão)"}),e.jsx(n.th,{children:"Para quem"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Confortável"}),e.jsx(n.td,{children:"48 px"}),e.jsxs(n.td,{children:["44 px (",e.jsx(n.code,{children:"--ds-size-control-md"}),")"]}),e.jsx(n.td,{children:"Portal do cidadão"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Padrão"}),e.jsx(n.td,{children:"40 px"}),e.jsxs(n.td,{children:["36 px (",e.jsx(n.code,{children:"--ds-size-control-sm"}),")"]}),e.jsx(n.td,{children:"Uso geral"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Compacta"}),e.jsx(n.td,{children:"32 px"}),e.jsx(n.td,{children:"32 px"}),e.jsx(n.td,{children:"Sistemas internos e BI"})]})]})]}),`
`,e.jsx(n.p,{children:"As medidas seguem o Carbon (32 / 40 / 48) e a ideia de densidade alta, média e baixa do gov.br DS."}),`
`,e.jsx(i,{of:r}),`
`,e.jsx(n.h2,{id:"como-implementar",children:"Como implementar"}),`
`,e.jsx(n.p,{children:"A densidade é um atributo no contêiner, e todo componente dentro dele herda:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<main class="lab" data-density="compact">
  <!-- tabela, toolbar, campos: todos ficam compactos -->
</main>
`})}),`
`,e.jsxs(n.p,{children:["No DS oficial, a proposta é um token ",e.jsx(n.code,{children:"--ds-density"})," (ou o atributo) lido pelos componentes ",e.jsx(n.code,{children:"ds-table"}),", ",e.jsx(n.code,{children:"ds-input"}),`
e afins.`]}),`
`,e.jsx(n.h2,{id:"cuidados",children:"Cuidados"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"O alvo de clique não fica menor que 24 × 24 px (WCAG 2.5.8), mesmo na compacta."}),`
`,e.jsx(n.li,{children:"A fonte não diminui abaixo de 14 px na compacta."}),`
`,e.jsxs(n.li,{children:["O portal do cidadão ",e.jsx(n.strong,{children:"não"})," usa a compacta."]}),`
`]})]})}function p(o={}){const{wrapper:n}={...s(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(d,{...o})}):d(o)}export{p as default};
