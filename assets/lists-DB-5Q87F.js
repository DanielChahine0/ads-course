import{t as e}from"./pseudocode-BVZfy6pL.js";var t=e(`
Union1 (A,B)
  {Set[A] = A ≠ Set[B] = B}
  {move all items of B into A}
  Set[B] ← A                 @setB
  x ← next[B]                @first
  while x ≠ B do             @loop
    Set[x] ← A  {rename B to A}  @rename
    x ← next[x]              @advance
  end-while
  x ← next[B]  {splice lists A & B}  @splice1
  next[B] ← next[A]          @splice2
  next[A] ← x                @splice3
end
`),n=e(`
MakeSet (x)
  Set[x] ← x
  next[x] ← x
  size[x] ← 1      {weighted lists only}
end
Find (x)
  return Set[x]
end
`),r=e(`
Union (A,B)
  {merge smaller set into larger set}
  if size[A] > size[B]                         @test
    then do size[A] ← size[A] + size[B]; Union1(A,B)   @intoA
    else do size[B] ← size[A] + size[B]; Union1(B,A)   @intoB
end
`);function i(e){let t=Array.from({length:e+1},(e,t)=>t);return{set:t,next:t,size:t.map(e=>e===0?0:1)}}function a(e,t){let n=[t],r=e.next[t];for(;r!==t;)if(n.push(r),r=e.next[r],n.length>e.set.length)throw Error(`members: next[] is not circular`);return n}function o(e){let t=[];for(let n=1;n<e.set.length;n++)e.set[n]===n&&t.push(n);return t}function s(e,t,n){if(e.set[t]!==t||e.set[n]!==n||t===n)throw Error(`Union1(${t},${n}): arguments must be two distinct set names`);let r=[...e.set],i=[...e.next],o=[...e.size],s=a(e,n);for(let e of s)r[e]=t;let c=i[n];return i[n]=i[t],i[t]=c,o[t]=o[t]+o[n],{lists:{set:r,next:i,size:o},name:t,moved:s}}function c(e,t,n){return e.size[t]>e.size[n]?s(e,t,n):s(e,n,t)}function l(e,t,n){if(e.set[t]!==t||e.set[n]!==n||t===n)throw Error(`Union1(${t},${n}): arguments must be two distinct set names`);let r=[...e.set],i=[...e.next],a=[...e.size],o=()=>({set:[...r],next:[...i],size:[...a]}),s=[],c=[];s.push({state:{lists:o(),A:t,B:n,renamed:[],done:!1},note:`Union1(${t}, ${n}) moves all ${e.size[n]} items of set ${n} into set ${t}: cost $O(|B|)$.`}),r[n]=t,c.push(n),s.push({state:{lists:o(),A:t,B:n,renamed:[...c],done:!1},line:`setB`,note:`Set[${n}] ← ${t}: the old name ${n} is renamed first, which is what stops the loop below.`});let l=i[n];for(s.push({state:{lists:o(),A:t,B:n,x:l,renamed:[...c],done:!1},line:`first`,note:`x ← next[${n}] = ${l}.`});l!==n;)s.push({state:{lists:o(),A:t,B:n,x:l,renamed:[...c],done:!1},line:`loop`,note:`x = ${l} ≠ ${n}: still inside list ${n}.`}),r[l]=t,c.push(l),s.push({state:{lists:o(),A:t,B:n,x:l,renamed:[...c],done:!1},line:`rename`,note:`Set[${l}] ← ${t}.`}),l=i[l],s.push({state:{lists:o(),A:t,B:n,x:l,renamed:[...c],done:!1},line:`advance`,note:`x ← next[x] = ${l}.`});s.push({state:{lists:o(),A:t,B:n,x:l,renamed:[...c],done:!1},line:`loop`,note:`x = ${n}: back at the start of list ${n}, so every one of its items now says ${t}.`}),l=i[n],s.push({state:{lists:o(),A:t,B:n,x:l,renamed:[...c],done:!1},line:`splice1`,note:`x ← next[${n}] = ${l}, the first item after ${n} on its list.`});let u=i[t];return i[n]=u,s.push({state:{lists:o(),A:t,B:n,x:l,renamed:[...c],done:!1},line:`splice2`,note:`next[${n}] ← next[${t}] = ${u}: list ${n} now ends by flowing into the rest of list ${t}.`}),i[t]=l,a[t]=a[t]+a[n],s.push({state:{lists:o(),A:t,B:n,renamed:[...c],done:!0},line:`splice3`,note:`next[${t}] ← ${l}: one circular list again. ${c.length} items were renamed, so the cost was $|B| = ${c.length}$.`}),s}function u(){let e=Array.from({length:17},()=>0),t=Array.from({length:17},()=>0),n=Array.from({length:17},()=>0);for(let r of[[1,2,8,9],[4,3,10,13,14,15,16],[7,6,5,12,11]])r.forEach((n,i)=>{e[n]=r[0],t[n]=r[(i+1)%r.length]}),n[r[0]]=r.length;return{set:e,next:t,size:n}}function d(e){return Array.from({length:e-1},(e,t)=>[t+2,t+1])}function f(e){let t=Array.from({length:e},(e,t)=>t+1),n=[];for(;t.length>1;){let e=[];for(let r=0;r+1<t.length;r+=2)n.push([t[r],t[r+1]]),e.push(t[r+1]);t.length%2&&e.push(t[t.length-1]),t=e}return n}function p(e){let t=e.set.length-1;return o(e).reduce((n,r)=>n+e.size[r]*Math.log2(t/e.size[r]),0)}function m(e,t,n){let r=i(e),a=Array.from({length:e+1},()=>0),o=0,l=[{state:{lists:r,moves:[...a],moved:[],spent:0},note:`MakeSet(x) for x = 1..${e}: every item starts in a singleton.`}];for(let[e,i]of t){let t=r.set[e],u=r.set[i];if(t===u)continue;let d=r.size[t],f=r.size[u],p=n===`union1`?s(r,t,u):c(r,t,u);r=p.lists;for(let e of p.moved)a[e]++;o+=p.moved.length;let m=p.name===t?u:t;l.push({state:{lists:r,moves:[...a],moved:p.moved,last:{A:t,B:u,name:p.name},spent:o},note:n===`union1`?`Union1(${t}, ${u}) moves all ${f} item${f===1?``:`s`} of set ${u} into set ${t}: cost ${p.moved.length}.`:`Union(${t}, ${u}): sizes ${d} and ${f}, so ${d===f?`the tie sends set ${m}`:`the smaller set ${m} goes`} into set ${p.name}: cost ${p.moved.length}.`})}return l}function h(e,t){let n=t>>>0||1,r=e=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0,Math.floor(n/4294967296*e)),i=Array.from({length:e+1},(e,t)=>t),a=[];for(;a.length<e-1;){let t=1+r(e),n=1+r(e);if(i[t]===i[n])continue;a.push([t,n]);let o=i[t],s=i[n];for(let t=1;t<=e;t++)i[t]===s&&(i[t]=o)}return a}export{p as a,a as c,f as d,u as f,c as h,d as i,o as l,l as m,t as n,m as o,s as p,r,i as s,n as t,h as u};