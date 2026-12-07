import{S as e,g as t,h as n,u as r}from"./binary-y2iQe1sX.js";import{t as i}from"./pseudocode-BVZfy6pL.js";import{t as a,v as o}from"./leftist-CBjXotjZ.js";var s=i(`
Union (H1, H2)
  1.  First pass down: merge rightmost paths of H1 and H2.              @pass1
  2.  Second pass up: for each node x on the merged path upwards do:    @pass2
        2a. if needed, swap left/right child pointers of x              @swap
            {to restore the leftist property}                           @swap
        2b. update dist[x].                                             @dist
  3.  return a pointer to the head of the merged path.    @ret
end
`),c=i(`
Union (r1, r2)   {r1, r2 are heap roots}
  1.  if r1 = nil then return r2                               @l1
  2.  if r2 = nil then return r1                               @l2
  3.  if key[r1] > key[r2] then r1 ↔ r2                        @l3
  4.  right[r1] ← Union(right[r1], r2)                         @l4
  5.  if D(right[r1]) > D(left[r1]) then right[r1] ↔ left[r1]  @l5
  6.  dist[r1] ← D(right[r1]) + 1                              @l6
  7.  return r1                                                @l7
end
`),l=i(`
D(x)
  if x = nil then return 0
  return dist[x]
end
`),u={merge:i(`
Union (H1, H2)   {FIRST IDEA, slide 11}
  1.  Merge the rightmost paths of H1 and H2 as two sorted lists.   @pass1
  2.  return the head of the merged path.              @ret
end
`),"two-pass":s,recursive:c},d=e=>Math.log2(e),f=(e,t)=>d(e+1)+d(t+1),p=e=>Number.isInteger(e)?String(e):e.toFixed(2);function m(e,t){return e?{id:e.id,key:e.key,dist:e.dist,left:m(e.left,t),right:m(e.right,t),from:t}:null}function h(e){return r(e.id,e.key,e.left?h(e.left):null,e.right?h(e.right):null,{dist:e.dist})}var g=e=>e?e.dist:0;function _(e){let t=[];for(let n=e;n;n=n.right)t.push(n);return t}var v=e=>e.map(e=>e.key).join(` → `);function y(t,n,r={}){let i=r.algo??`recursive`,a=r.names??[`H1`,`H2`],o=e(t),s=e(n),c=[],l=[],u=[m(t,0),m(n,1)],d=0,y=0,b=0,x=0,S=0,C=`start`,w=i!==`merge`,T=(e,t,n={})=>{let r=[];l.length&&r.push(h(l[0]));for(let e of u)e&&r.push(h(e));let i=typeof e==`string`?e:e?.[e.length-1];c.push({state:{forest:r,merged:l.map(e=>e.id),pending:[..._(u[0]),..._(u[1])].map(e=>e.id),compare:(n.compare??[]).filter(e=>!!e).map(e=>e.id),current:n.current?.id??null,swapped:n.swapped?.id??null,removed:[],pointers:n.pointers??[],cost:d,swaps:b,calls:x,depth:S,phase:C,dists:w,...Array.isArray(e)&&e.length>1?{lines:e}:{}},...i?{line:i}:{},note:t})},E=()=>u.flatMap((e,t)=>e?[{node:e.id,name:a[t]}]:[]),D=e=>{let t=l[l.length-1];t&&(t.right=e);let n=e.right;return e.right=null,l.push(e),d++,n},O=e=>{let t=l[l.length-1];t&&(t.right=e);let n=_(e);return l.push(...n),d+=n.length,u[e.from]=null,n},k=()=>{let[e,t]=u;if(e&&t)T(`pass1`,`Merge the rightmost paths ${v(_(e))} of ${a[0]} and ${v(_(t))} of ${a[1]}, like two sorted lists. Compare the heads ${e.key} and ${t.key}.`,{compare:[e,t],pointers:E()});else if(e||t)T(`pass1`,`${e?a[1]:a[0]} is empty, so the merged path is just the rightmost path ${v(_(e??t))} of ${e?a[0]:a[1]}.`,{pointers:E()});else{T(`ret`,`Both heaps are empty: the union is the empty heap (nil).`);return}C=`down`;let n=0;for(;u[0]&&u[1];){let[e,t]=u;y++;let r=u[n],i=u[+(n===0)],o=r.key<=i.key?r:i,s=o===e?t:e,c=o.from;n=c,u[c]=D(o);let d=u[c];T(`pass1`,`${o.key} ${o.key===s.key?`=`:`<`} ${s.key}, so ${o.key} is node ${l.length} of the merged path`+(d?`, and ${a[c]} continues at its right child ${d.key}.`:`; its right child is nil.`),{current:o,compare:[u[0],u[1]],pointers:E()})}let r=u[0]??u[1];if(r){let e=a[+(r.from===0)],t=a[r.from],n=l.length===0,i=O(r);n||T(`pass1`,`${e}'s rightmost path is exhausted. The rest of ${t}'s rightmost path, ${v(i)}, joins the merged path as it is: ${l.length} nodes in all.`,{current:i[0]})}},A=()=>{C=`up`;for(let e=l.length-1;e>=0;e--){let t=l[e],n=g(t.left),r=g(t.right);if(r>n)[t.left,t.right]=[t.right,t.left],b++,T(`swap`,`x = ${t.key}: D(right) = ${r} > D(left) = ${n}, so swap the children of ${t.key} to restore the leftist property.`,{current:t,swapped:t,pointers:[{node:t.id,name:`x`}]}),t.dist=g(t.right)+1,T(`dist`,`Update dist[${t.key}] ← D(right[${t.key}]) + 1 = ${t.dist}.`,{current:t,pointers:[{node:t.id,name:`x`}]});else{let e=t.dist;t.dist=r+1,T([`swap`,`dist`],`x = ${t.key}: D(left) = ${n} ≥ D(right) = ${r}, so no swap. dist[${t.key}] ← ${r} + 1 = ${t.dist}${e===t.dist?` (unchanged)`:` (was ${e})`}.`,{current:t,pointers:[{node:t.id,name:`x`}]})}}},j=(e,t)=>[...e?[{node:e.id,name:`r1`}]:[],...t?[{node:t.id,name:`r2`}]:[]],M=(e,t)=>{if(x++,S++,C=`down`,!e||!t){let n=e??t,r=e?`l2`:`l1`,i=l.length===0;if(!n)T(r,`r1 = nil and r2 = nil: return nil.`);else{let t=O(n);T(r,e?`r2 = nil: return r1 = ${n.key}.`+(i?``:` Its rightmost path ${v(t)} joins the merged path without being visited.`):`r1 = nil: return r2 = ${n.key}.`+(i?``:` Its rightmost path ${v(t)} joins the merged path without being visited.`),{current:n})}return S--,n}y++;let n=e,r=t;n.key>r.key?([n,r]=[r,n],T(`l3`,`Union(${e.key}, ${t.key}): key[r1] = ${e.key} > key[r2] = ${t.key}, so swap the names: now r1 = ${n.key} and r2 = ${r.key}.`,{compare:[n,r],pointers:j(n,r)})):T(`l3`,`Union(${e.key}, ${t.key}): neither is nil, and key[r1] = ${n.key} ≤ key[r2] = ${r.key}, so no swap.`,{compare:[n,r],pointers:j(n,r)});let i=D(n);u[n.from]=i,u[r.from]=r,T(`l4`,`r1 = ${n.key} joins the merged path (node ${l.length}). Recurse: right[${n.key}] ← Union(right[${n.key}], r2) = Union(${i?i.key:`nil`}, ${r.key}).`,{current:n,pointers:j(i,r)});let a=M(i,r);n.right=a,C=`up`;let o=g(n.left),s=g(n.right);s>o?([n.left,n.right]=[n.right,n.left],b++,T(`l5`,`Back in the call with r1 = ${n.key}: D(right[r1]) = ${s} > D(left[r1]) = ${o}, so swap the children of ${n.key}.`,{current:n,swapped:n,pointers:j(n,null)})):T(`l5`,`Back in the call with r1 = ${n.key}: D(right[r1]) = ${s} ≤ D(left[r1]) = ${o}, so no swap.`,{current:n,pointers:j(n,null)});let c=n.dist;return n.dist=g(n.right)+1,T([`l6`,`l7`],`dist[${n.key}] ← D(right[${n.key}]) + 1 = ${n.dist}${c===n.dist?` (unchanged)`:` (was ${c})`}, and return r1 = ${n.key}.`,{current:n,pointers:j(n,null)}),S--,n},N;i===`recursive`?N=M(u[0],u[1]):(k(),N=l[0]??null,i===`two-pass`&&N&&A()),C=`done`;let P=N?h(N):null,F=l.map(e=>e.id),I=f(o,s);return P&&c.push({state:{forest:[P],merged:F,pending:[],compare:[],current:null,swapped:null,removed:[],pointers:[],cost:d,swaps:b,calls:x,depth:0,phase:C,dists:w},line:i===`recursive`?`l7`:`ret`,note:i===`merge`?`Return ${P.key}, the head of the merged path. Its ${d} nodes are the actual cost. Nothing keeps rightmost paths short, so in the worst case the merged path holds all n1 + n2 nodes.`:`UNION returns ${P.key}: a leftist heap with ${o+s} nodes. The merged path had ${d} nodes, within the bound log(${o}+1) + log(${s}+1) = ${p(I)}.`}),{steps:c,root:P,cost:d,comparisons:y,swaps:b,calls:x,n1:o,n2:s}}var b=i(`
MakeHeap(e)
  1.  r ← new node()                                          @mh1
  2.  key[r] ← key[e]   {also store any secondary fields of e in r}   @mh2
  3.  dist[r] ← 1;  p[r] ← left[r] ← right[r] ← nil           @mh3
  4.  return r                                                @mh4
end
`),x=i(`
Insert(e, r)   {r = root of a heap}
  1.  r′ ← MakeHeap(e)          @ins1
  2.  r ← UNION(r, r′)          @ins2
end
`),S=i(`
DeleteMin(r)
  1.  if r = nil then return error       @dm1
  2.  MinKey ← key[r]                    @dm2
  3.  r ← UNION(left[r], right[r])       @dm3
  4.  return MinKey                      @dm4
end
`),C=i(`
FindMin(r)
  1.  if r = nil then return error       @fm1
  2.  return key[r]                      @fm2
end
`),w=i(`
DecreaseKey(x, K, r)   {key[x] > K}
  1.  key[x] ← K                                            @dk1
  2.  if x = r or K ≥ key[p[x]] then return                 @dk2
  3.  cut the subtree of x from its parent p[x]             @dk3
  4.  walk up from p[x]: swap children if needed and        @dk4
        update dist, until a dist is unchanged              @dk4
  5.  r ← UNION(r, x)                                       @dk5
end
`),T=i(`
Delete(x, r)
  1.  if x = r then return DeleteMin(r)                     @de1
  2.  cut the subtree of x from its parent p[x]             @de2
  3.  walk up from p[x] as in DecreaseKey                   @de3
  4.  r ← UNION(r, UNION(left[x], right[x]))                @de4
end
`),E=i(`
Insert(e, H)
  H′ ← MakeHeap(e)
  H ← Union(H, H′)
end
`),D=i(`
DeleteMin(H)
  r ← root[H]
  if r = nil then return error
  MinKey ← Key[r]
  root[H] ← Union(left[r], right[r])
  return MinKey
end
`),O={MakeHeap:b,Insert:x,FindMin:C,DeleteMin:S,DecreaseKey:w,Delete:T};function k(e,t={}){return{forest:e.filter(e=>!!e),merged:[],pending:[],compare:[],current:null,swapped:null,removed:[],pointers:[],cost:0,swaps:0,calls:0,depth:0,phase:`done`,dists:!0,...t}}function A(e,t,n,r={}){let i=(r.before??[]).filter(e=>!!e),a=(r.after??[]).filter(e=>!!e);return e.steps.map(e=>({...e,state:{...e.state,forest:[...i,...e.state.forest,...a],cost:e.state.cost+n,opLine:t}}))}var j=e=>e?{id:e.id,key:e.key}:null;function M(e,t,i){let o=n(e,t);if(!o||o.length<2)throw Error(`cut: ${t} is not a proper descendant of the root`);let s=o[o.length-1],c=o[o.length-2],l=[],u=null,d=s,f=!0,p=0,m=[];for(let e=o.length-2;e>=0;e--){let t=o[e],n=t.left===d?u:t.left,c=t.right===d?u:t.right,h=t.dist,g=!1;f&&(p++,a(c)>a(n)&&([n,c]=[c,n],g=!0),h=a(c)+1);let _=r(t.id,t.key,n,c,{dist:h});f&&m.push({node:_,old:t});let v=f&&h===t.dist;if(f){let n=_,a=t;for(let t=e-1;t>=0;t--){let e=o[t];n=r(e.id,e.key,e.left===a?n:e.left,e.right===a?n:e.right,{dist:e.dist}),a=e}l.push({line:i,note:`At ${t.key}: `+(g?`D(right) > D(left), so swap its children; `:`no swap needed; `)+`dist[${t.key}] ← ${h}`+(v?` (unchanged), so the walk stops: no ancestor above can change.`:t===o[0]?` (was ${t.dist}). This is the root, so the walk ends.`:` (was ${t.dist}), so continue to its parent.`),state:k([n,s],{current:t.id,swapped:g?t.id:null,pointers:[{node:t.id,name:`p`},{node:s.id,name:`x`}],cost:0,opLine:i})})}v&&(f=!1),u=_,d=t}return{rest:u,sub:s,parent:c,cost:p,steps:l}}function N(e,n){return t(e).find(e=>e.id===n)??null}function P(e){let t=o(e.id,e.key);return{op:`MakeHeap`,heap:t,cost:1,bound:1,comparisons:0,trace:[{line:`mh3`,note:`MakeHeap(${e.key}): a new node with key ${e.key}, dist 1 and nil pointers. Cost 1.`,state:k([t],{current:t.id,opLine:`mh3`,cost:1})}]}}function F(e,t,n=`recursive`){let r=y(e,t,{algo:n}),i=r.steps.length?r.steps:[{line:`l1`,note:`Both heaps are empty: the union is nil.`,state:k([])}];return{op:`Union`,heap:r.root,cost:r.cost,bound:f(r.n1,r.n2),comparisons:r.comparisons,trace:i}}function I(t,n,r=`recursive`){let i=o(t.id,t.key),a=e(n),s={line:void 0,note:`Insert(${t.key}): r′ ← MakeHeap(${t.key}), a one-node heap (cost 1).`,state:k([n,i],{current:i.id,opLine:`ins1`,cost:1,pointers:[...n?[{node:n.id,name:`r`}]:[],{node:i.id,name:`r′`}]})},c=y(n,i,{algo:r,names:[`r`,`r′`]});return{op:`Insert`,heap:c.root,cost:1+c.cost,bound:1+f(a,1),comparisons:c.comparisons,trace:[s,...A(c,`ins2`,1)]}}function L(e){return{op:`FindMin`,heap:e,cost:1,bound:1,min:j(e),comparisons:0,trace:[{line:void 0,note:e?`FindMin: the minimum of a heap-ordered tree is at its root, key ${e.key}. Cost 1.`:`FindMin on an empty heap: return error.`,state:k([e],{current:e?.id??null,opLine:e?`fm2`:`fm1`,cost:1})}]}}function R(t,n=`recursive`){if(!t)return{op:`DeleteMin`,heap:null,cost:1,bound:1,min:null,comparisons:0,trace:[{line:void 0,note:`DeleteMin on an empty heap: r = nil, so return error.`,state:k([],{opLine:`dm1`,cost:1})}]};let r=t.left,i=t.right,a=y(r,i,{algo:n,names:[`L`,`R`]}),o=[{line:void 0,note:`DeleteMin: MinKey ← key[r] = ${t.key}. The root goes; its subtrees L and R are leftist heaps.`,state:k([t],{removed:[t.id],current:t.id,opLine:`dm2`,cost:1,pointers:[{node:t.id,name:`r`}]})},...A(a,`dm3`,1)];return a.steps.length||o.push({line:void 0,note:`r had no children: the heap is now empty.`,state:k([],{opLine:`dm3`,cost:1})}),o.push({line:void 0,note:`return MinKey = ${t.key}. Total cost 1 + ${a.cost} = ${1+a.cost}.`,state:k([a.root],{opLine:`dm4`,cost:1+a.cost,merged:o.at(-1).state.merged})}),{op:`DeleteMin`,heap:a.root,cost:1+a.cost,bound:1+f(e(r),e(i)),min:j(t),comparisons:a.comparisons,trace:o}}function z(t,i,a,o=`recursive`){let s=N(a,t);if(!a||!s)throw Error(`DecreaseKey: no node ${t}`);if(!(i<s.key))throw Error(`DecreaseKey: K = ${i} is not below key[x] = ${s.key}`);let c=e(a),l=n(a,t),u=l.length>1?l[l.length-2]:null,p=e=>e&&(e.id===t?r(e.id,i,e.left,e.right,{dist:e.dist}):B(e,t,i));if(!u||i>=u.key){let e=p(a);return{op:`DecreaseKey`,heap:e,cost:1,bound:1,comparisons:1,trace:[{line:void 0,note:u?`DecreaseKey(${s.key} → ${i}): K ≥ key[p[x]] = ${u.key}, so heap order still holds. Cost 1.`:`DecreaseKey(${s.key} → ${i}) at the root: heap order still holds. Cost 1.`,state:k([e],{current:t,opLine:`dk2`,cost:1,pointers:[{node:t,name:`x`}]})}]}}let m=M(a,t,`dk4`),h=r(m.sub.id,i,m.sub.left,m.sub.right,{dist:m.sub.dist}),g=[{line:void 0,note:`DecreaseKey: key[x] ← ${i}, below key[p[x]] = ${u.key}, so heap order breaks at x.`,state:k([p(a)],{current:t,opLine:`dk1`,cost:1,pointers:[{node:t,name:`x`},{node:u.id,name:`p`}]})},{line:void 0,note:`Cut the subtree of x from ${u.key}. It is a leftist heap by itself, and so is what is left once the walk up repairs it.`,state:k([V(a,t),h],{opLine:`dk3`,cost:1,current:u.id})},...m.steps.map(e=>({...e,state:{...e.state,forest:[e.state.forest[0],h],cost:1}}))],_=y(m.rest,h,{algo:o,names:[`r`,`x`]}),v=1+m.cost;return g.push(...A(_,`dk5`,v)),{op:`DecreaseKey`,heap:_.root,cost:v+_.cost,bound:1+(d(c+1)+1)+f(c-e(h),e(h)),comparisons:1+_.comparisons,trace:g}}function B(e,t,n){let i=e.left,a=e.right,o=i&&(i.id===t?r(i.id,n,i.left,i.right,{dist:i.dist}):B(i,t,n)),s=a&&(a.id===t?r(a.id,n,a.left,a.right,{dist:a.dist}):B(a,t,n));return o===i&&s===a?e:r(e.id,e.key,o,s,{dist:e.dist})}function V(e,t){if(!e||e.id===t)return null;let n=V(e.left,t),i=V(e.right,t);return n===e.left&&i===e.right?e:r(e.id,e.key,n,i,{dist:e.dist})}function H(t,r,i=`recursive`){let a=N(r,t);if(!r||!a)throw Error(`Delete: no node ${t}`);if(r.id===t){let e=R(r,i);return{...e,op:`Delete`,min:void 0,trace:e.trace.map((e,t)=>t===0?{...e,note:`Delete(${r.key}): x is the root, so this is DeleteMin. `+e.note.replace(/^DeleteMin: /,``)}:e)}}let o=e(r),s=n(r,t),c=s[s.length-2],l=M(r,t,`de3`),u=a.left,p=a.right,m=[{line:void 0,note:`Delete(${a.key}): cut the subtree of x from its parent ${c.key} (cost 1).`,state:k([V(r,t),a],{opLine:`de2`,cost:1,removed:[t],current:c.id,pointers:[{node:t,name:`x`}]})},...l.steps.map(e=>({...e,state:{...e.state,forest:[e.state.forest[0],a],cost:1,removed:[t]}}))],h=1+l.cost,g=y(u,p,{algo:i,names:[`L`,`R`]});(u||p)&&(m.push({line:void 0,note:`Remove x = ${a.key}; its subtrees L and R are leftist heaps. First T ← UNION(L, R).`,state:k([l.rest,u,p],{opLine:`de4`,cost:h})}),m.push(...A(g,`de4`,h,{before:[l.rest]}))),h+=g.cost;let _=y(l.rest,g.root,{algo:i,names:[`r`,`T`]});return m.push(...A(_,`de4`,h)),h+=_.cost,{op:`Delete`,heap:_.root,cost:h,bound:1+(d(o+1)+1)+f(e(u),e(p))+f(o-e(a),e(a)-1),comparisons:g.comparisons+_.comparisons,trace:m}}function U(e,t=`h`){let n=null;return e.forEach((e,r)=>n=I({id:`${t}${r}`,key:e},n).heap),n}function W(e,t,n={}){let r=e=>{let i=e.left?r(e.left):null,a=e.right?r(e.right):null;return{...t?.(e)??{},id:e.id,keys:[e.key],...n.dists===!1?{}:{badges:[`dist ${e.dist}`]},children:i||a?[i,a]:[]}};return e?r(e):null}export{y as S,l as _,D as a,p as b,z as c,N as d,I as f,F as g,W as h,O as i,R as l,H as m,x as n,E as o,P as p,b as r,U as s,S as t,L as u,c as v,f as x,u as y};