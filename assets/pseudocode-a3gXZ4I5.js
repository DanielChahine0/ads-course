import{t as e}from"./pseudocode-BVZfy6pL.js";var t=e(`
Algorithm ClosestPair(P)
  1. Pre-Sort P on x (lexicographically next on y)
  2. return CP(P)
end
Procedure CP(P)    {P is x-sorted}
  3. Base: if |P| < 10 then return answer by brute force
  4. Divide: partition P at its x-median into L, R
  5. Conquer: SolL ← CP(L); SolR ← CP(R)
  6. Combine: Sol ← MERGE(SolL, SolR)
  7. Output: return Sol    {P is now y-sorted}
end
`),n=e(`
Algorithm All-Nearest-Neighbors(P)
  Step 1. construct the 3D point set λ(P)
  Step 2. compute the 3D convex hull CH(λ(P))
  Step 3. T′ ← edges of the lower hull of CH(λ(P))
  Step 4. T ← projection of T′ down on the xy-plane
  Step 5. for each pi: NN(pi) ← shortest edge (pi, pj) ∈ T
end
`);export{t as n,n as t};