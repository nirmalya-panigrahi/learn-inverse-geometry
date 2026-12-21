# Inversive & Möbius Geometry Studio

![React](https://img.shields.io/badge/React-19-1D4ED8?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5%2F7-0F172A?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![KaTeX](https://img.shields.io/badge/Math-KaTeX-047857?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-Vitest%20%2B%20RTL-B45309?style=flat-square)

An interactive Olympiad geometry studio anchored to a single unified state: the extended complex plane $\widehat{\mathbb{C}} = \mathbb{C} \cup \{\infty\}$ and Riemann sphere $\mathbb{S}^2$, where circles and lines are represented uniformly as Hermitian matrices $H \in \operatorname{Herm}_2(\mathbb{C})$ up to real scale, and transformations act via $\operatorname{PGL}_2(\mathbb{C}) \rtimes \mathbb{Z}_2$.

## Core Pages

Every view focuses on one central concept with interactive vector graphics, synchronized stereographic sphere projection, a live Hermitian matrix inspector, and a **Degenerate Limit** scrubber that pushes configurations to $\infty$, tangency, collinearity, or coalescing fixed points.

1. **Clines**
   - *Cross-Ratio Reality & Cline Classification* — drag $z_1, \dots, z_4$, snap harmonic quadruples ($\lambda = -1$), or push $z_4 \to \infty$.
   - *Conformal Angle Preservation & Orientation Flip* — compare holomorphic Möbius maps ($\theta \mapsto +\theta$) against inversions ($\theta \mapsto -\theta$).
2. **Pencils**
   - *Coaxal Pencil Classification & Limiting Points* — inspect radical axes, base points, symmetric limiting points $p, p^*$, and orthogonal dual pencils.
   - *Steiner Chain Closure via Concentric Reduction* — explore $(n, k)$ porism closure via exact Möbius conjugacy to a concentric annulus.
3. **Reflection**
   - *Reflection Across Clines & Symmetric Pairs* — Hermitian polarity reflection, harmonic diameter construction, and curvature flattening to Euclidean reflection.
4. **Möbius**
   - *Fixed-Point Classification & Canonical Conjugacy* — classify elliptic, hyperbolic, loxodromic, and parabolic maps via $\tau(A) = \operatorname{tr}^2(A)/\det(A)$.
5. **Miquel**
   - *Miquel Configuration & Stereographic Bundle Lift* — lift the 6-circle bundle into flat cutting planes $\Pi_i : n_i \cdot X + d_i = 0$ intersecting $\mathbb{S}^2 \subset \mathbb{R}^3$.

## Architecture

```mermaid
flowchart TD
  subgraph Kernel["Unified Math Kernel (src/math)"]
    C["complex.ts<br/>CP¹ homogeneous coords, cross-ratio, PGL₂(C)"]
    H["hermitian.ts<br/>Herm₂(C) clines, polarity inversion, angles"]
    S["sphere.ts<br/>Stereographic lift S² ↔ Ĉ, R³ planes, pole tilt"]
    T["theorems.ts<br/>Pencils, Steiner map, Möbius forms, Miquel bundle"]
    C --> H
    H --> S
    H --> T
    C --> T
  end

  subgraph UI["Modular UI & Hooks"]
    ST["useStudioState<br/>View mode, pole tilt, degenerate limit"]
    DR["useSvgDrag<br/>Mouse & touch coordinate dragging"]
    L["StageLayout + RiemannSphereView + HermitianInspector"]
    M["MathText (KaTeX) + TheoremNotes"]
  end

  subgraph Pages["7 Focused Concept Pages (src/pages)"]
    P1["CrossRatioLab"]
    P2["ConformalAngleLab"]
    P3["CoaxalPencilLab"]
    P4["SteinerPorismLab"]
    P5["SchwarzReflectionLab"]
    P6["MobiusFormsLab"]
    P7["MiquelBundleLab"]
  end

  Kernel --> Pages
  ST --> L
  DR --> Pages
  Pages --> L
  M --> Pages
```

## Local Development

```bash
npm install
npm run dev      # starts Vite dev server on http://localhost:3000
npm run test     # runs Vitest unit and integration tests
npm run lint     # runs TypeScript type checking (tsc --noEmit)
npm run build    # builds static bundle to dist/
```

## Deployment (GitHub Pages)

The repository includes `.github/workflows/deploy.yml`, which builds with `GITHUB_PAGES=true` (setting the Vite `base` path to `/inversive-mobius-studio/`) and publishes `dist/` to GitHub Pages on pushes to `main`.

## Environment & Secret Hygiene

This is a client-side static application with no API keys required. Any environment templates belong in `.env.example`; `.env*` files are excluded via `.gitignore`.
