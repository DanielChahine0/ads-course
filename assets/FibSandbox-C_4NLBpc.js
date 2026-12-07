import{Gt as e,a as t,c as n,f as r,i,n as a,p as o,qt as s,s as c,u as l,x as u}from"./index-JnDsQRys.js";import{t as d}from"./pseudocode-BVZfy6pL.js";import{C as f,E as p,c as m,d as h,f as g,g as _,i as v,l as y,m as b,n as x,o as S,p as C,r as w,t as T,w as E,x as D}from"./examples-BPhKE7qh.js";import{t as ee}from"./CostChart-D8U2s3zC.js";import{n as O,t as k}from"./useStepPlayer-C23Zj0VT.js";import{i as A,n as j,r as M,t as N}from"./common-UpurWEsL.js";import{t as P}from"./Pseudocode.module-ClbIEMp8.js";import{n as F}from"./Pseudocode-C9jXII2V.js";var I=s(e(),1),L=u(),R={wrap:`_wrap_1bctn_2`,block:`_block_1bctn_6`,code:`_code_1bctn_10`,line:`_line_1bctn_14`,num:`_num_1bctn_18`},z=new Set([`end`,`end-while`,`end-for`,`end-if`,`while`,`do`,`for`,`each`,`if`,`then`,`else`,`return`,`and`,`nil`,`true`,`false`]),B=/^(\d+)\.(\s+)(.*)$/;function te(e){return e.split(/(\(\*[^*]*\*\)|[A-Za-z-]+)/g).map((e,t)=>e?e.startsWith(`(*`)?(0,L.jsx)(`span`,{className:P.comment,children:e},t):z.has(e)?(0,L.jsx)(`span`,{className:P.kw,children:e},t):(0,L.jsx)(I.Fragment,{children:e},t):null)}function ne(e){return(0,L.jsx)(`div`,{className:R.block,children:(0,L.jsx)(V,{...e})})}function V({code:e,active:t,title:n}){let r=new Set(typeof t==`string`?[t]:t??[]);return(0,L.jsxs)(`div`,{className:`${P.wrap} ${R.wrap}`,children:[n?(0,L.jsx)(`div`,{className:P.title,children:n}):null,(0,L.jsx)(`ol`,{className:`${P.code} ${R.code}`,children:e.map((e,t)=>{let n=e.text.match(B),i=n?n[1]:``,a=n?n[3]:e.text,o=n?Math.max(0,Math.floor((n[2].length-1)/2)):0,s=e.id!==void 0&&r.has(e.id);return(0,L.jsxs)(`li`,{className:`${P.line} ${R.line}`,"data-active":s,"aria-current":s?`step`:void 0,style:{paddingLeft:`calc(${e.indent+o} * 1.4em + var(--gutter) + ${F(a)}ch)`,textIndent:`-${F(a)}ch`},children:[(0,L.jsx)(`span`,{className:`${P.num} ${R.num}`,"aria-hidden":`true`,children:i?`${i}.`:``}),te(a)]},t)})})]})}var H=d(`
LINK(x, y, H)
  move y next to x on the root-list DLCL    @l-move
  if key[x] > key[y] then x ↔ y    @l-swap
  remove y from root-list DLCL    @l-remove
  insert y in child-list DLCL of x    @l-insert
  p[y] ← x    @l-p
  mark[y] ← false    @l-mark
  deg[x] ← deg[x] + 1    @l-deg
end
`),U=d(`
MakeHeap(e)
  n[H] ← 1    @mh-n
  min[H] ← pointer to a new node x containing key[e]    @mh-min
  deg[x] ← 0    @mh-deg
  mark[x] ← false    @mh-mark
  rsib[x] ← lsib[x] ← x ;  child[x] ← p[x] ← nil    @mh-ptr
  return H    @mh-ret
end
`),W=d(`
FindMin(H)
  if min[H] = nil then return nil    @fm-nil
  return key[min[H]]    @fm-ret
end
`),G=d(`
Union(H1, H2)
  if min[H1] = nil then return H2    @u-nil1
  if min[H2] = nil then return H1    @u-nil2
  concatenate DLCL root-lists of H1 and H2    @u-cat
  n[H2] ← n[H1] + n[H2]    @u-n
  if key[min[H1]] < key[min[H2]] then min[H2] ← min[H1]    @u-min
  return H2    @u-ret
end
`),K=d(`
Insert(e, H)
  H' ← MakeHeap(e)    @i-make
  H ← Union(H, H')    @i-union
end
`),q=d(`
DeleteMin(H)    (*assume H ≠ ∅*)
  1. z ← min[H];  MinKey ← key[z]    @dm-1
  2. remove z from the root-list of H and concatenate    @dm-2
    the child-list of z to it    (*now min[H] ≠ z*)    @dm-2
  3. n[H] ← n[H] − 1    @dm-3
  4. if n[H] = 0 then min[H] ← nil    @dm-4
  5.    else Consolidate(H)    @dm-5
  6. return MinKey    @dm-6
end
`),J=d(`
Consolidate(H)
  7. for d ← 0 .. D(n[H]) do A[d] ← nil    @c-7
  8. for each root x on the root-list of H do    @c-8
  9.   if key[x] < key[min[H]] then min[H] ← x    @c-9
  10.   p[x] ← nil;  mark[x] ← false    @c-10
  11.   d ← deg[x]    @c-11
  12.   while A[d] ≠ nil do    @c-12
  13.     LINK(x, A[d], H);  A[d] ← nil;  d ← d + 1    @c-13
  14.   end-while    @c-14
  15.   A[d] ← x    @c-15
  16. end-for    @c-16
end
`),re=d(`
CUT(x, H)    (*unlink x from its non-nil parent*)
  1. y ← p[x]    @cut-1
  2. remove x from child-list of y and add x to root-list of H    @cut-2
  3. p[x] ← nil;  mark[x] ← false    @cut-3
  4. deg[y] ← deg[y] − 1    @cut-4
end
`),ie=d(`
DecreaseKey(x, K, H)    (*K < key[x]*)
  1. key[x] ← K;  y ← p[x]    @dk-1
  2. if y ≠ nil & K < key[y] then do    @dk-2
  3.   CUT(x, H)    @dk-3
  4.   while p[y] ≠ nil and mark[y] do    @dk-4
  5.     z ← p[y];  CUT(y, H);  y ← z    @dk-5
  6.   end-while    @dk-6
  7.   mark[y] ← true    @dk-7
  8. end-if    @dk-8
  9. if K < key[min[H]] then min[H] ← x    @dk-9
end
`),ae=d(`
Delete(x, H)
  1. DecreaseKey(x, −∞, H)    @del-1
  2. DeleteMin(H)    @del-2
end
`);function oe(e){switch(e){case`MakeHeap`:return U;case`FindMin`:return W;case`Union`:return G;case`Insert`:return K;case`DeleteMin`:return q;case`Consolidate`:return J;case`DecreaseKey`:return ie;case`Delete`:return ae;case`LINK`:return H}}var se={MakeHeap:`MakeHeap · slide 61`,FindMin:`FindMin · slide 61`,Union:`Union · slide 62`,Insert:`Insert · slide 62`,DeleteMin:`DeleteMin · slide 63`,Consolidate:`Consolidate · slide 63`,DecreaseKey:`DecreaseKey · slide 65`,Delete:`Delete · slide 65`,LINK:`LINK · slide 60`},Y={wrap:`_wrap_836oz_1`,title:`_title_836oz_8`,grid:`_grid_836oz_18`,row:`_row_836oz_25`,q:`_q_836oz_29`,value:`_value_836oz_30`,check:`_check_836oz_31`};function ce({before:e,op:t,applied:n}){let i=de(e,t,n);return i.length?(0,L.jsxs)(`div`,{className:Y.wrap,children:[(0,L.jsx)(`div`,{className:Y.title,children:`Whole operation, as on the slide`}),(0,L.jsx)(`div`,{className:Y.grid,role:`list`,children:i.map(e=>(0,L.jsxs)(`div`,{className:Y.row,role:`listitem`,children:[(0,L.jsx)(`span`,{className:Y.q,children:(0,L.jsx)(r,{children:e.q})}),(0,L.jsx)(`span`,{className:Y.value,children:e.value}),(0,L.jsx)(`span`,{className:Y.check,"data-ok":e.ok,children:e.check?(0,L.jsx)(r,{children:e.check}):null})]},e.q))})]}):null}var X=e=>e?` ✓`:` ✗`;function le(e){let t=C(e),n=t.detail;if(n.z===null)return[];let r=n.nBefore,i=m(r),a=E(t.heap)-E(e);return[{q:`$n = n[H]$, $D(n)$`,value:`${r}, ${i}`},{q:`$\\deg[z]$`,value:n.degZ,check:`$\\le D(n) = ${i}$${X(n.degZ<=i)}`,ok:n.degZ<=i},{q:`$L$ (LINKs)`,value:n.L},{q:`$t(H), t(H'), t(H'')$`,value:`${n.tH}, ${n.tH1}, ${n.tH2}`,check:`$t(H'') = t(H') - L \\le 1 + D(n) = ${1+i}$${X(n.tH2<=1+i)}`,ok:n.tH2<=1+i},{q:`$c_1 + c_2 + c_3$`,value:`${n.c1} + ${n.c2} + ${n.c3}`,check:`$c_2 = L$, $c_3 = t(H')$`},{q:`$c$`,value:t.cost,check:`$\\le 2 + 2D(n) + 2L = ${2+2*i+2*n.L}$${X(t.cost<=2+2*i+2*n.L)}`,ok:t.cost<=2+2*i+2*n.L},{q:`$\\Delta\\Phi$`,value:a,check:`$\\le 2D(n) - 2 - 2L = ${2*i-2-2*n.L}$${X(a<=2*i-2-2*n.L)}`,ok:a<=2*i-2-2*n.L},{q:`$\\hat c = c + \\Delta\\Phi$`,value:t.cost+a,check:`$\\le 4D(n) = ${4*i}$${X(t.cost+a<=4*i)}`,ok:t.cost+a<=4*i}]}function ue(e,t,n){let r=g(t,n,e),{cuts:i,newlyMarked:a}=r.detail,o=i.filter(t=>f(e,t).mark).length,s=E(r.heap)-E(e),c=r.cost+s,l=i.length?7:1;return[{q:`CUTs (first, cascading)`,value:i.length?`1, ${i.length-1}`:`0`},{q:`marks cleared, set`,value:`${o}, ${+!!a}`},{q:`$c = 1 + \\#\\text{CUTs}$`,value:r.cost},{q:`$\\Delta\\Phi$`,value:s,check:`$= 2 \\cdot ${i.length} - 3 \\cdot ${o} + 3 \\cdot ${+!!a}$`},{q:`$\\hat c = c + \\Delta\\Phi$`,value:c,check:`$\\le ${l}$${X(c<=l)}`,ok:c<=l}]}function de(e,t,n){let r=E(n.heap);switch(t.kind){case`deleteMin`:return le(e);case`decreaseKey`:return ue(e,t.id,t.key);case`delete`:{let n=b(t.id,e),i=n.detail.deleteMin.nBefore,a=n.cost+r-E(e),o=7+4*m(i);return[{q:`line 1: $c$`,value:n.detail.costDecrease,check:`DecreaseKey$(x, -\\infty, H)$`},{q:`line 2: $c$`,value:n.detail.costDeleteMin,check:`DeleteMin, $n = ${i}$`},{q:`$\\Delta\\Phi$`,value:r-E(e)},{q:`$\\hat c = c + \\Delta\\Phi$`,value:a,check:`$\\le 7 + 4D(n) = ${o}$${X(a<=o)}`,ok:a<=o}]}case`insert`:return[{q:`$c$`,value:n.cost,check:`MakeHeap + Union`},{q:`$\\Delta\\Phi$`,value:r-n.phiBefore,check:`one more tree: $+2$`},{q:`$\\hat c$`,value:n.cost+r-n.phiBefore,check:`$= c + 2$ ✓`,ok:!0}];case`union`:return[{q:`$c$`,value:n.cost},{q:`$\\Delta\\Phi$`,value:r-n.phiBefore,check:`no tree or mark changes`},{q:`$\\hat c$`,value:n.cost+r-n.phiBefore,check:`$= c = O(1)$ ✓`,ok:!0}];case`findMin`:return[{q:`$c$`,value:n.cost},{q:`$\\hat c$`,value:n.cost,check:`$\\Delta\\Phi = 0$ ✓`,ok:!0}]}}var Z={sandbox:`_sandbox_1h0e1_1`,controls:`_controls_1h0e1_7`,inline:`_inline_1h0e1_13`,input:`_input_1h0e1_20`,small:`_small_1h0e1_31`,selection:`_selection_1h0e1_39`,selLabel:`_selLabel_1h0e1_54`,hintText:`_hintText_1h0e1_64`,msg:`_msg_1h0e1_69`,player:`_player_1h0e1_74`,stage:`_stage_1h0e1_81`,pictures:`_pictures_1h0e1_87`,other:`_other_1h0e1_98`,otherName:`_otherName_1h0e1_106`,grid:`_grid_1h0e1_113`,readout:`_readout_1h0e1_120`,opName:`_opName_1h0e1_127`,opLabel:`_opLabel_1h0e1_136`,bound:`_bound_1h0e1_141`},Q={consolidate:{label:`Messy root list`,start:T,ops:[{kind:`deleteMin`}]},slide57:{label:`Slide 57`,start:v,ops:[{kind:`deleteMin`}]},slide66:{label:`Slide 66`,start:S,ops:[{kind:`decreaseKey`,id:`k33`,key:3}]},lazy:{label:`Ten Inserts`,start:()=>y,ops:[23,7,3,17,24,18,52,38,30,26].map(e=>({kind:`insert`,key:e}))},empty:{label:`Empty`,start:()=>y,ops:[]}},fe=[`insert`,`deleteMin`,`findMin`,`union`,`decreaseKey`,`delete`,`random`];function pe({presets:e=[`consolidate`,`slide57`,`slide66`,`lazy`],initial:n=`consolidate`,allow:r=fe,meter:i=!0}){let[a,s]=(0,I.useState)(n),c=Q[a],u=(0,I.useMemo)(()=>c.start(),[c]),[d,p]=(0,I.useState)(()=>[...c.ops]),[m,h]=(0,I.useState)(null),[g,v]=(0,I.useState)(``),[y,b]=(0,I.useState)(``),[S,C]=(0,I.useState)(null),T=(0,I.useRef)(1),{heaps:E,applied:D}=(0,I.useMemo)(()=>w(d,u),[d,u]),O=E.at(-1),k=D.at(-1),A=D.flatMap(e=>e.records),j=m&&O.nodes[m]?m:null,M=e=>{p(t=>[...t,...e]),h(null),b(``),C(null)},N=e=>{let t=x(T.current++*7919),n=new Set(Object.values(O.nodes).map(e=>e.key)),r=[];for(;r.length<e;){let e=1+Math.floor(t()*98);n.has(e)&&n.size<90||(n.add(e),r.push(e))}return r},P=()=>{let e=g.split(/[\s,]+/).filter(Boolean).map(Number);!e.length||e.some(e=>!Number.isInteger(e)||e<0||e>999)?C(`Type one or more whole keys between 0 and 999.`):(v(``),M(e.map(e=>({kind:`insert`,key:e}))))},F=()=>{if(!j)return;let e=Number(y),t=f(O,j).key;y.trim()===``||!Number.isInteger(e)||e<-999?C(`Type a whole number K smaller than key[x] = ${_(t)}.`):e>=t?C(`DecreaseKey needs K < key[x] = ${_(t)}.`):M([{kind:`decreaseKey`,id:j,key:e}])},R=()=>{let e=x(T.current++*104729),t=O,n=[];for(let r=0;r<10;r++){let r=Object.keys(t.nodes),i=e(),a;if(i<.45||r.length<3)a={kind:`insert`,key:1+Math.floor(e()*98)};else if(i<.65)a={kind:`deleteMin`};else{let n=r[Math.floor(e()*r.length)],i=f(t,n).key;a={kind:`decreaseKey`,id:n,key:i-1-Math.floor(e()*Math.max(1,i))}}n.push(a),t=w([a],t).heaps.at(-1)}M(n)},z=e=>r.includes(e),B=c.ops.length;return(0,L.jsxs)(`div`,{className:Z.sandbox,children:[e.length>1?(0,L.jsxs)(l,{align:`between`,children:[(0,L.jsx)(t,{label:`Start from`,value:a,onChange:e=>{s(e),p([...Q[e].ops]),h(null),C(null)},options:e.map(e=>({value:e,label:Q[e].label}))}),(0,L.jsx)(o,{variant:`ghost`,size:`sm`,onClick:()=>{p([...c.ops]),h(null),C(null)},disabled:d.length===B,children:`Reset`})]}):null,(0,L.jsxs)(`div`,{className:Z.controls,children:[(0,L.jsxs)(l,{children:[z(`insert`)?(0,L.jsxs)(`form`,{className:Z.inline,onSubmit:e=>{e.preventDefault(),P()},children:[(0,L.jsx)(`input`,{className:Z.input,value:g,onChange:e=>v(e.target.value),placeholder:`keys, e.g. 5 12`,"aria-label":`Keys to insert`}),(0,L.jsx)(o,{type:`submit`,variant:`primary`,size:`sm`,disabled:!g.trim(),children:`Insert`})]}):null,z(`deleteMin`)?(0,L.jsx)(o,{size:`sm`,onClick:()=>M([{kind:`deleteMin`}]),disabled:O.n===0,children:`DeleteMin`}):null,z(`findMin`)?(0,L.jsx)(o,{size:`sm`,onClick:()=>M([{kind:`findMin`}]),children:`FindMin`}):null,z(`union`)?(0,L.jsx)(o,{size:`sm`,onClick:()=>M([{kind:`union`,keys:N(3)}]),title:`Build H₂ from three random keys with MakeHeap and Inserts, then Union(H, H₂)`,children:`Union with H₂`}):null,z(`random`)?(0,L.jsx)(o,{size:`sm`,variant:`ghost`,onClick:R,children:`10 random ops`}):null,e.length<=1?(0,L.jsx)(o,{size:`sm`,variant:`ghost`,onClick:()=>{p([...c.ops]),h(null),C(null)},disabled:d.length===B,children:`Reset`}):null]}),z(`decreaseKey`)||z(`delete`)?(0,L.jsx)(`div`,{className:Z.selection,"data-active":j!==null,children:j?(0,L.jsxs)(`form`,{className:Z.inline,onSubmit:e=>{e.preventDefault(),F()},children:[(0,L.jsxs)(`span`,{className:Z.selLabel,children:[`x = `,(0,L.jsx)(`b`,{children:_(f(O,j).key)})]}),z(`decreaseKey`)?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`input`,{className:`${Z.input} ${Z.small}`,value:y,onChange:e=>b(e.target.value),placeholder:`K < ${_(f(O,j).key)}`,"aria-label":`New key K`,inputMode:`numeric`}),(0,L.jsx)(o,{type:`submit`,size:`sm`,variant:`primary`,disabled:!y.trim(),children:`DecreaseKey`})]}):null,z(`delete`)?(0,L.jsx)(o,{size:`sm`,onClick:()=>M([{kind:`delete`,id:j}]),children:`Delete`}):null,(0,L.jsx)(o,{size:`sm`,variant:`ghost`,onClick:()=>h(null),children:`Cancel`})]}):(0,L.jsx)(`span`,{className:Z.hintText,children:`Click a node to DecreaseKey or Delete it.`})}):null,S?(0,L.jsx)(`div`,{className:Z.msg,role:`alert`,children:S}):null]}),(0,L.jsx)(me,{applied:k,op:d.at(-1),before:E.at(-2),heap:O,selected:j,autoPlay:d.length>B,onSelect:e=>{O.nodes[e]&&(z(`decreaseKey`)||z(`delete`))&&(h(t=>t===e?null:e),b(``),C(null))}},`${a}:${d.length}`),i?(0,L.jsx)(ee,{ops:A,current:A.length-1,title:`Cost meter · $\\Phi(H) = 2t(H) + 3m(H)$`,initialView:`per-op`}):null]})}function me({applied:e,op:t,before:o,heap:s,selected:l,autoPlay:u,onSelect:d}){let f=e?.trace??[],g=!u&&e?.label.startsWith(`Insert`)?Math.max(0,f.length-1):0,v=k(f.length,{interval:950,startAt:g}),y=(0,I.useRef)(!1);(0,I.useEffect)(()=>{y.current||!u||f.length<=1||(y.current=!0,v.toggle())},[u,f.length,v]);let b=f[v.index],x=v.atEnd,S=l!==null&&x,C=S?{proc:b?.state.proc??`FindMin`,heap:s,ptrs:[{node:l,name:`x`}],focus:[l]}:b?.state??{proc:`FindMin`,heap:s,ptrs:[]},w=E(C.heap)+(C.other?E(C.other):0),T=b?h(f,v.index):0,ee=e?T+w-e.phiBefore:0,P=e?.label??`No operation yet`,F=e?he(e):``,R=C.proc===`Insert`?`H′`:`H₂`;return(0,L.jsxs)(`div`,{className:Z.player,tabIndex:0,onKeyDown:v.onKeyDown,"aria-label":`Fibonacci heap stepper`,children:[(0,L.jsxs)(i,{className:Z.stage,children:[(0,L.jsxs)(`div`,{className:Z.pictures,"data-two":C.other!==void 0,children:[(0,L.jsx)(M,{source:C,label:`Fibonacci heap, ${P}`,minHeight:180,maxHeight:440,onNodeClick:e=>{x||v.last(),d(e)}}),C.other?(0,L.jsxs)(`div`,{className:Z.other,children:[(0,L.jsx)(`div`,{className:Z.otherName,children:R}),(0,L.jsx)(M,{source:{proc:C.proc,heap:C.other,ptrs:[],fresh:C.other.roots},label:R,options:{minName:`min[${R}]`},minHeight:120,rootListLabel:!1})]}):null]}),C.A?(0,L.jsx)(N,{A:C.A,heap:C.heap,active:C.aIndex}):null,(0,L.jsx)(A,{items:j})]}),(0,L.jsxs)(`div`,{className:Z.grid,children:[(0,L.jsx)(V,{code:oe(C.proc),active:b?.line,title:se[C.proc]}),(0,L.jsxs)(`div`,{className:Z.readout,children:[(0,L.jsxs)(`div`,{className:Z.opName,children:[(0,L.jsx)(`span`,{className:Z.opLabel,children:P}),F?(0,L.jsx)(`span`,{className:Z.bound,children:(0,L.jsx)(r,{children:F})}):null]}),(0,L.jsxs)(n,{children:[(0,L.jsx)(c,{label:`$n[H]$`,value:C.heap.n+(C.other?C.other.n:0)}),(0,L.jsx)(c,{label:`$t(H)$`,value:p(C.heap)+(C.other?p(C.other):0)}),(0,L.jsx)(c,{label:`$m(H)$`,value:D(C.heap)+(C.other?D(C.other):0)}),(0,L.jsx)(c,{label:`$\\Phi = 2t + 3m$`,value:w,tone:`potential`})]}),(0,L.jsxs)(n,{children:[(0,L.jsx)(c,{label:`actual $c$ so far`,value:e?T:`–`,tone:`actual`}),(0,L.jsx)(c,{label:`$\\hat c = c + \\Delta\\Phi$`,value:e?ee:`–`,tone:`amortized`,sub:e?`$\\Delta\\Phi = ${w-e.phiBefore}$`:void 0}),e&&(e.label===`DeleteMin`||e.label.startsWith(`Delete `))?(0,L.jsx)(c,{label:`$D(n)$`,value:m($(e)),sub:`$n$ before the call`}):null]}),e&&t&&o?(0,L.jsx)(ce,{before:o,op:t,applied:e}):null]})]}),(0,L.jsx)(a,{children:S?`Selected x = ${_(s.nodes[l].key)}. Type K < key[x] and press DecreaseKey, or Delete it.`:b?.note??`Run an operation to see its trace.`}),(0,L.jsx)(O,{player:v,label:P})]})}function $(e){let t=e.trace.find(e=>e.line===`dm-1`);return t?t.state.heap.n:0}function he(e){let t=e.label;if(t.startsWith(`Insert`))return`slide 62: $\\hat c = c + 2 = 4$`;if(t===`FindMin`)return`slide 61: $\\hat c = c = 1$`;if(t===`Union`)return`slide 62: $\\Delta\\Phi = 0$, $\\hat c = 1$`;if(t===`DeleteMin`){let t=$(e);return`slide 64: $\\hat c \\le 4D(n) = ${4*m(t)}$`}if(t.startsWith(`DecreaseKey`))return`slide 65: $\\hat c \\le 7$`;if(t.startsWith(`Delete`)){let t=$(e);return`slide 65: $\\hat c \\le 7 + 4D(n) = ${7+4*m(t)}$`}return``}export{q as a,K as c,G as d,ne as f,ie as i,H as l,J as n,ae as o,re as r,W as s,pe as t,U as u};