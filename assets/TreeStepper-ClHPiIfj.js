import{Gt as e,i as t,n,qt as r,x as i}from"./index-JnDsQRys.js";import{t as a}from"./pseudocode-BVZfy6pL.js";import{t as o}from"./Pseudocode.module-ClbIEMp8.js";import{n as s,t as c}from"./useStepPlayer-C23Zj0VT.js";import{t as l}from"./view-BPb1eqXc.js";import{t as u}from"./TreeView-CHD_PMZ1.js";import"./tree-zRs8iLzw.js";import{t as d}from"./TreeStepper.module-kWQ0OdfV.js";var f=a(`
procedure Inorder(x)
  1. if x = nil then return            @nil
  2. Inorder(left[x])                  @left
  3. visit(x)                          @visit
  4. Inorder(right[x])                 @right
end
`),p=a(`
procedure Preorder(x)
  1. if x = nil then return            @nil
  2. visit(x)                          @visit
  3. Preorder(left[x])                 @left
  4. Preorder(right[x])                @right
end
`),m=a(`
procedure Postorder(x)
  1. if x = nil then return            @nil
  2. Postorder(left[x])                @left
  3. Postorder(right[x])               @right
  4. visit(x)                          @visit
end
`),h=a(`
procedure Levelorder(T)
  1. Q ← ⟨root[T]⟩                     @init
  2. while Q ≠ empty do                @loop
  3.   x ← Dequeue(Q)                  @deq
  4.   if x ≠ nil then do              @nil
  5.     visit(x)                      @visit
  6.     Enqueue(Q, left[x]); Enqueue(Q, right[x])    @enq
  end-while
end
`),g=a(`
procedure Search(K, x)
  1. if x = nil then return nil                      @nil
  2. if K = key[x] then return x                     @eq
  3. if K < key[x] then return Search(K, left[x])    @lt
  4. if K > key[x] then return Search(K, right[x])   @gt
end
`),_=a(`
procedure Minimum(x)
  1. if x = nil then return nil                @nil
  2. y ← x                                     @init
  3. while left[y] ≠ nil do y ← left[y]        @loop
  4. return y                                  @ret
end
`),v=a(`
procedure Maximum(x)
  1. if x = nil then return nil                @nil
  2. y ← x                                     @init
  3. while right[y] ≠ nil do y ← right[y]      @loop
  4. return y                                  @ret
end
`),y=a(`
procedure Successor(x, T)
  1. if right[x] ≠ nil then return Minimum(right[x])          @case1
  2. y ← x                                                    @init
  3. while p[y] ≠ nil and y = right[p[y]] do y ← p[y]         @loop
  4. return p[y]                                              @ret
end
`),b=a(`
procedure Predecessor(x, T)
  1. if left[x] ≠ nil then return Maximum(left[x])            @case1
  2. y ← x                                                    @init
  3. while p[y] ≠ nil and y = left[p[y]] do y ← p[y]          @loop
  4. return p[y]                                              @ret
end
`),x=a(`
procedure Inorder(T)
  1. x ← Minimum(root[T])        @min
  2. while x ≠ nil do            @loop
  3.   visit(x)                  @visit
  4.   x ← Successor(x, T)       @succ
  5. end-while
end
`),S=a(`
procedure Insert(K, T)
  1. AuxInsert(K, T, root[T], nil)                           @call
end
procedure AuxInsert(K, T, x, y)   {y = parent of x}
  1a. if x = nil then do                                     @1a
  1b.   z ← a new node                                       @1b
  1c.   key[z] ← K; left[z] ← right[z] ← nil; p[z] ← y       @1c
  1d.   if y = nil then root[T] ← z                          @1d
  1e.     else if K < key[y]                                 @1e
  1f.       then left[y] ← z                                 @1f
  1g.       else right[y] ← z                                @1g
  1h.   return                                               @1h
  1i. end-if
  2. if K < key[x] then AuxInsert(K, T, left[x], x)          @2
  3. if K > key[x] then AuxInsert(K, T, right[x], x)         @3
end
`),C=a(`
procedure Delete(K, T)
  1. x ← Search(K, T)                       @1
  2. if x = nil then return                 @2
  3. if left[x] = nil or right[x] = nil     @3
  4.   then z ← x                           @4
  5.   else z ← Successor(x, T)             @5
  6.     key[x] ← key[z]                    @6
  7. SpliceOut(z)                           @7
end
`),w=a(`
procedure SpliceOut(z)                     {O(1) time}
  1. if left[z] ≠ nil then c ← left[z] else c ← right[z]     @s1
  2. if c ≠ nil then p[c] ← p[z]                             @s2
  3. if p[z] = nil then root[T] ← c                          @s3
  4.   else if z = left[p[z]] then left[p[z]] ← c            @s4
  5.   else right[p[z]] ← c                                  @s5
end
`),T=r(e(),1),E={wrap:`_wrap_qhgl1_2`,num:`_num_qhgl1_6`},D=i(),O=new Set([`procedure`,`function`,`end`,`end-while`,`end-for`,`end-if`,`while`,`do`,`for`,`to`,`downto`,`if`,`then`,`else`,`return`,`repeat`,`until`,`and`,`or`,`not`,`nil`,`true`,`false`,`each`]),k=/^(\d+[a-z]?)\.(\s+)(.*)$/;function A(e){return e.split(/(\{[^}]*\}|[A-Za-z-]+)/g).map((e,t)=>e?e.startsWith(`{`)?(0,D.jsx)(`span`,{className:o.comment,children:e},t):O.has(e)?(0,D.jsx)(`span`,{className:o.kw,children:e},t):(0,D.jsx)(T.Fragment,{children:e},t):null)}function j({code:e,active:t,title:n}){let r=new Set(typeof t==`string`?[t]:t??[]);return(0,D.jsxs)(`div`,{className:`${o.wrap} ${E.wrap}`,children:[n?(0,D.jsx)(`div`,{className:o.title,children:n}):null,(0,D.jsx)(`ol`,{className:o.code,children:e.map((e,t)=>{let n=e.text.match(k),i=n?n[1]:``,a=n?n[3]:e.text,s=n?Math.max(0,Math.floor((n[2].length-1)/2)):0,c=e.id!==void 0&&r.has(e.id);return(0,D.jsxs)(`li`,{className:o.line,"data-active":c,"aria-current":c?`step`:void 0,style:{paddingLeft:`calc(${e.indent+s} * 1.6em + var(--gutter))`},children:[(0,D.jsx)(`span`,{className:`${o.num} ${E.num}`,"aria-hidden":`true`,children:i?`${i}.`:``}),A(a)]},t)})})]})}function M({trace:e,code:r,codeTitle:i,label:a,names:o=[],side:f,toolbar:p,minHeight:m=260,autoPlay:h=!1,interval:g=1100,nil:_,name:v}){let y=c(e.length,{interval:g}),b=e[y.index],x=b.state,{toggle:S}=y,C=(0,T.useRef)(!1);(0,T.useEffect)(()=>{h&&!C.current&&(C.current=!0,S())},[]);let w=[...o,...x.pointers];return(0,D.jsxs)(`div`,{className:d.stepper,tabIndex:0,onKeyDown:y.onKeyDown,"aria-label":a,children:[p,(0,D.jsx)(t,{children:(0,D.jsx)(u,{tree:l(x,{nil:_,name:v}),label:a,pointers:w,path:x.path,minHeight:m})}),(0,D.jsxs)(`div`,{className:f?d.grid:void 0,children:[(0,D.jsx)(j,{code:typeof r==`function`?r(x):r,active:b.line,title:typeof i==`function`?i(x):i}),f?(0,D.jsx)(`div`,{className:d.side,children:f(x)}):null]}),(0,D.jsx)(n,{children:b.note}),(0,D.jsx)(s,{player:y,label:a})]})}export{S as a,_ as c,b as d,p as f,y as h,f as i,x as l,w as m,j as n,h as o,g as p,C as r,v as s,M as t,m as u};