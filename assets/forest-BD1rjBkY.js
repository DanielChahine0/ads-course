import{t as e}from"./pseudocode-BVZfy6pL.js";var t=e(`
MakeSet (x)                  {O(1) time}
  p[x] ← x
end
Union (A,B)                  {O(1) time}
  {p[A] = A ≠ p[B] = B; link B under A}
  p[B] ← A
end
Find (x)                     {O(depth(x)) time}
  if x = p[x] then return x
  return Find(p[x])
end
`),n=e(`
MakeSet (x)
  p[x] ← x
  size[x] ← 1
end
Union (A,B)
  {p[A] = A ≠ p[B] = B}
  {link smaller under larger size tree}
  if size[A] > size[B]
    then size[A] ← size[A] + size[B]
         p[B] ← A
    else size[B] ← size[A] + size[B]
         p[A] ← B
end
`),r=e(`
MakeSet (x)
  p[x] ← x
  rank[x] ← 0
end
Union (A,B)
  {p[A] = A ≠ p[B] = B}
  {link lower under higher rank tree}
  if rank[A] > rank[B]
    then p[B] ← A
    else p[A] ← B
      if rank[A] = rank[B]
        then rank[B] ← rank[B] + 1
    end-else
end
`),i=e(`
Find (x)
  if x = p[x] then return x            @root
  return Find(p[x])                    @up
end
`),a=e(`
Find (x)
  if x ≠ p[x] then p[x] ← Find(p[x])   @rec
  return p[x]                          @ret
end
`),o=e(`
Find (x)
  while x ≠ p[x] do                    @loop
    p[x] ← p[p[x]]                     @halve
    x ← p[x]                           @advance
  end-while
  return x                             @ret
end
`);function s(e){let t=Array.from({length:e+1},(e,t)=>t);return{p:t,size:t.map(e=>e===0?0:1),rank:t.map(()=>0)}}function c(e,t){return e.p[t]===t}function l(e){let t=[];for(let n=1;n<e.p.length;n++)e.p[n]===n&&t.push(n);return t}function u(e,t){let n=[t],r=t;for(;e.p[r]!==r;)if(r=e.p[r],n.push(r),n.length>e.p.length)throw Error(`pathToRoot: cycle in parent array`);return n}function d(e,t){let n=u(e,t);return n[n.length-1]}function f(e){let t=e.p.map(()=>[]);for(let n=1;n<e.p.length;n++)e.p[n]!==n&&t[e.p[n]].push(n);return t}function p(e){let t=f(e),n=e.p.map(()=>0),r=e=>{let i=0;for(let n of t[e])i=Math.max(i,1+r(n));return n[e]=i,i};for(let t of l(e))r(t);return n}function m(e){let t=f(e),n=e.p.map(()=>0),r=e=>{let i=1;for(let n of t[e])i+=r(n);return n[e]=i,i};for(let t of l(e))r(t);return n}function h(e,t,n,r){if(e.p[t]!==t||e.p[n]!==n||t===n)throw Error(`Union(${t},${n}): arguments must be two distinct roots`);let i=[...e.p],a=[...e.size],o=[...e.rank],s=a[t]+a[n];if(r===`plain`)return i[n]=t,a[t]=s,{uf:{p:i,size:a,rank:o},root:t,child:n,lines:[`link`],rankUp:!1};if(r===`size`)return a[t]>a[n]?(a[t]=s,i[n]=t,{uf:{p:i,size:a,rank:o},root:t,child:n,lines:[`test`,`sizeA`,`linkB`],rankUp:!1}):(a[n]=s,i[t]=n,{uf:{p:i,size:a,rank:o},root:n,child:t,lines:[`test`,`sizeB`,`linkA`],rankUp:!1});if(o[t]>o[n])return i[n]=t,a[t]=s,{uf:{p:i,size:a,rank:o},root:t,child:n,lines:[`test`,`linkB`],rankUp:!1};i[t]=n,a[n]=s;let c=o[t]===o[n];return c&&(o[n]=o[n]+1),{uf:{p:i,size:a,rank:o},root:n,child:t,lines:c?[`test`,`linkA`,`eq`,`inc`]:[`test`,`linkA`,`eq`],rankUp:c}}function g(e,t,n){let r=u(e,t),i=r[r.length-1],a=[...e.p],o=[];if(n===`compress`)for(let e=r.length-2;e>=0;e--){let t=r[e];a[t]!==i&&(o.push([t,a[t],i]),a[t]=i)}else if(n===`halving`){let e=t;for(;a[e]!==e;){let t=a[a[e]];t!==a[e]&&(o.push([e,a[e],t]),a[e]=t),e=a[e]}}return{uf:{...e,p:a},root:i,path:r,cost:r.length,changes:o}}function _(e,t,n,r){let i=s(e),a=[];for(let e of t){let t=i;if(e.kind===`union`){let r=d(i,e.a),o=d(i,e.b);if(r===o){a.push({op:e,A:r,B:o,result:r,cost:0,skipped:!0,before:t,after:i});continue}let s=h(i,r,o,n);i=s.uf,a.push({op:e,A:r,B:o,result:s.root,cost:1,before:t,after:i})}else{let n=g(i,e.x,r);i=n.uf,a.push({op:e,result:n.root,cost:n.cost,path:n.path,changes:n.changes,before:t,after:i})}}return a}function v(e,t,n){let r=[],i=u(e,t),a=i.length,o=i[a-1],s=e=>`x_{${e+1}}`;if(n===`halving`){let n=[...e.p],i=t,s=[t],c=[];for(r.push({state:{uf:e,at:t,stack:[],climbed:[...s],rehung:[],done:!1},note:`Find(${t}) with path halving: one pass up the path, no recursion.`});n[i]!==i;){r.push({state:{uf:{...e,p:[...n]},at:i,stack:[],climbed:[...s],rehung:[...c],done:!1},line:`loop`,note:`${i} ≠ p[${i}] = ${n[i]}, so ${i} is not the root yet.`});let t=n[i],a=n[t];a!==t&&(n[i]=a,c.push(i)),r.push({state:{uf:{...e,p:[...n]},at:i,stack:[],climbed:[...s],rehung:[...c],...a===t?{}:{moved:i},done:!1},line:`halve`,note:a===t?`p[p[${i}]] = ${t} is the root itself, so p[${i}] stays ${t}.`:`p[${i}] ← p[p[${i}]] = ${a}: ${i} now points to its old grandparent, skipping ${t}.`}),i=n[i],s.push(i),r.push({state:{uf:{...e,p:[...n]},at:i,stack:[],climbed:[...s],rehung:[...c],done:!1},line:`advance`,note:`x ← p[x] = ${i}: the walk jumps two levels, so the node it skipped keeps its parent.`})}return r.push({state:{uf:{...e,p:[...n]},at:i,stack:[],climbed:[...s],rehung:[...c],root:o,done:!0},line:`ret`,note:`Return ${o}. ${c.length} of the ${a-1} non-root nodes on the path now point to their old grandparents.`}),r}for(let t=0;t<a;t++){let o=i[t],c=i.slice(0,t+1),l=t===a-1;r.push({state:{uf:e,at:o,stack:c,climbed:i.slice(0,t+1),rehung:[],done:!1},line:n===`plain`?l?`root`:`up`:`rec`,note:l?`Find(${o}): ${o} = p[${o}], so ${o} is the root; this call returns ${o}.`:n===`plain`?`Find(${o}): ${o} ≠ p[${o}], so return Find(p[${o}]) = Find(${i[t+1]}).`:`Find(${o}): ${o} ≠ p[${o}], so call Find(p[${o}]) = Find(${i[t+1]}) and wait for its answer ($${s(t)} = ${o}$).`})}if(n===`plain`)return r.push({state:{uf:e,at:t,stack:[],climbed:i,rehung:[],root:o,done:!0},line:`up`,note:`Each pending call passes ${o} straight back: Find(${t}) = ${o}, after visiting all ${a} nodes of the path and changing nothing.`}),r;let c=[...e.p],l=[];for(let t=a-2;t>=0;t--){let n=i[t],a=c[n],s=a!==o;s&&(c[n]=o,l.push(n)),r.push({state:{uf:{...e,p:[...c]},at:n,stack:i.slice(0,t+1),climbed:i,rehung:[...l],...s?{moved:n}:{},root:o,done:!1},line:`rec`,note:s?`Back in Find(${n}): p[${n}] ← ${o}, so ${n} leaves ${a} and hangs directly from the root.`:`Back in Find(${n}): p[${n}] ← ${o}, which it already was.`})}return r.push({state:{uf:{...e,p:c},at:t,stack:[],climbed:i,rehung:l,root:o,done:!0},line:`ret`,note:`Find(${t}) returns ${o}. All ${a-1} non-root nodes on the path now point straight at the root.`}),r}function y(e,t){let n=Array.from({length:e+1},(e,n)=>t[n]??n),r={p:n,size:n.map(()=>0),rank:n.map(()=>0)};return{p:n,size:m(r),rank:p(r)}}function b(){return y(20,{13:1,5:1,8:1,20:13,14:13,10:5,19:10,2:4,18:4,6:4,15:2,9:18,11:18,17:9,12:7,3:12,16:12})}function x(){return y(15,{13:3,15:3,10:3,12:13,14:13,11:15,4:15,1:11,2:11,6:4,5:4,7:2,8:2,9:5})}var S=[1,13,5,8,20,14,10,19,4,2,18,6,15,9,11,17,7,12,3,16],C=[3,13,11,1,2,15,10,12,14,7,8,4,6,5,9];export{_,r as a,m as b,C as c,p as d,c as f,l as g,d as h,i,g as l,u as m,t as n,n as o,s as p,o as r,S as s,a as t,v as u,b as v,h as x,x as y};