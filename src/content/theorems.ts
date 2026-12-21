export type SectionId =
  | 'cline-cross-ratio'
  | 'orthogonality-coaxal-pencils'
  | 'inversion-reductions-symmetry'
  | 'mobius-conjugacy-fixed-points'
  | 'olympiad-configuration-engines';

export type TheoremId =
  | 'cr-reality-cline'
  | 'oriented-angle-conformal'
  | 'coaxal-pencil-trichotomy'
  | 'steiner-porism-inversion'
  | 'schwarz-reflection-principle'
  | 'mobius-normal-forms'
  | 'miquel-bundle-lift';

export interface TheoremContent {
  id: TheoremId;
  sectionId: SectionId;
  shortLabel: string;
  title: string;
  statement: string;
  intuition: string;
  keyFormulaTex: string;
  keyInvariants: string[];
  degenerateLabel: string;
  degenerateExplanation: string;
  degenerateLimits: string[];
  olympiadUseCases: string[];
  commonPitfalls: string[];
}

export interface SectionDefinition {
  id: SectionId;
  navLabel: string;
  title: string;
  scope: string;
  theorems: TheoremId[];
}

export const SECTIONS: SectionDefinition[] = [
  {
    id: 'cline-cross-ratio',
    navLabel: 'Clines',
    title: 'Extended Cline Algebra & Cross-Ratio Geometry',
    scope: 'Projective equivalence of lines and circles, real vs. complex cross-ratios, and conformal angles.',
    theorems: ['cr-reality-cline', 'oriented-angle-conformal'],
  },
  {
    id: 'orthogonality-coaxal-pencils',
    navLabel: 'Pencils',
    title: 'Orthogonality, Conjugacy & Coaxal Pencils',
    scope: 'Radical axes as circles through $\\infty$, pencil duality, limiting points, and Steiner closure.',
    theorems: ['coaxal-pencil-trichotomy', 'steiner-porism-inversion'],
  },
  {
    id: 'inversion-reductions-symmetry',
    navLabel: 'Reflection',
    title: 'Inversion Reductions & Symmetry Lifting',
    scope: 'Schwarz reflection across any cline, harmonic diameters, and symmetric point pairs.',
    theorems: ['schwarz-reflection-principle'],
  },
  {
    id: 'mobius-conjugacy-fixed-points',
    navLabel: 'Möbius',
    title: 'Möbius Conjugacy, Fixed Points & Canonical Forms',
    scope: 'Elliptic, hyperbolic, loxodromic, and parabolic classification via $\\operatorname{tr}^2(A)/\\det(A)$.',
    theorems: ['mobius-normal-forms'],
  },
  {
    id: 'olympiad-configuration-engines',
    navLabel: 'Miquel',
    title: 'Olympiad Configuration Engines',
    scope: 'Miquel 6-circle bundles lifted to cutting planes of the Riemann sphere $\\mathbb{S}^2$.',
    theorems: ['miquel-bundle-lift'],
  },
];

export const THEOREMS: Record<TheoremId, TheoremContent> = {
  'cr-reality-cline': {
    id: 'cr-reality-cline',
    sectionId: 'cline-cross-ratio',
    shortLabel: 'Cross-Ratio',
    title: 'Cross-Ratio Reality & Cline Classification',
    statement:
      'For four distinct points $z_1, z_2, z_3, z_4 \\in \\widehat{\\mathbb{C}}$, the cross-ratio $(z_1, z_2; z_3, z_4)$ is real if and only if they lie on a common generalized circle (a Euclidean circle, or a line passing through $\\infty$). Its sign distinguishes cyclic separation order along the cline.',
    intuition:
      'Because every Möbius map $f \\in \\operatorname{PGL}_2(\\mathbb{C})$ sends clines to clines and preserves $(z_1, z_2; z_3, z_4)$, choose $f$ mapping $(z_2, z_3, z_4) \\mapsto (1, 0, \\infty)$. Then $(z_1, z_2; z_3, z_4) = f(z_1)$, which lies on $\\mathbb{R} \\cup \\{\\infty\\}$ precisely when all four points lie on one cline. Drag $z_4$ or scrub the limit to send $z_4 \\to \\infty$: the circumcircle flattens seamlessly into a Euclidean line.',
    keyFormulaTex: '(z_1, z_2; z_3, z_4) = \\frac{(z_1 - z_3)(z_2 - z_4)}{(z_1 - z_4)(z_2 - z_3)} \\in \\mathbb{R} \\cup \\{\\infty\\}',
    keyInvariants: [
      'Exact invariance of $(z_1, z_2; z_3, z_4)$ under all holomorphic Möbius maps $f \\in \\operatorname{PGL}_2(\\mathbb{C})$.',
      'Conjugation under inversions: $(f(z_1), f(z_2); f(z_3), f(z_4)) = \\overline{(z_1, z_2; z_3, z_4)}$ for anti-holomorphic maps.',
      'Harmonic quadruple criterion: $(z_1, z_2; z_3, z_4) = -1$ if and only if $(z_1, z_2)$ and $(z_3, z_4)$ are harmonically separated.',
    ],
    degenerateLabel: 'Push $z_4 \\to \\infty$',
    degenerateExplanation:
      'As $z_4$ recedes toward $\\infty$ on $\\mathbb{S}^2$, the factor $(z_2 - z_4)/(z_1 - z_4) \\to 1$, reducing the cross-ratio to the simple ratio $(z_1 - z_3)/(z_2 - z_3)$. The unique cline through $(z_1, z_2, z_3, \\infty)$ becomes a Euclidean line.',
    degenerateLimits: [
      'One point at $\\infty$: reduces to the Euclidean ratio $\\frac{z_1 - z_3}{z_2 - z_3}$ up to sign convention.',
      'Two points coincide: $(z_1, z_2; z_3, z_4)$ collapses to $0$, $1$, or $\\infty$; the concyclicity test loses rank.',
      'Line limit: placing the pole of inversion on the circle maps it to a line passing through $\\infty$.',
    ],
    olympiadUseCases: [
      'Proving four constructed intersection points are concyclic purely algebraically without synthetic angle chasing.',
      'Checking collinearity after inversion by verifying whether the original point quadruple lies on a circle through the center.',
    ],
    commonPitfalls: [
      'Swapping indices turns $\\lambda$ into $1 - \\lambda$ or $1/\\lambda$; mixing conventions across steps silently breaks conjugation checks.',
      'Concluding strict convexity or cyclic order from $\\operatorname{Im}(\\lambda) = 0$ alone without inspecting the sign intervals $(-\\infty, 0)$, $(0, 1)$, and $(1, \\infty)$.',
    ],
  },

  'oriented-angle-conformal': {
    id: 'oriented-angle-conformal',
    sectionId: 'cline-cross-ratio',
    shortLabel: 'Conformal Angles',
    title: 'Conformal Angle Preservation & Orientation Flip',
    statement:
      'Holomorphic Möbius maps $f \\in \\operatorname{PGL}_2(\\mathbb{C})$ preserve both the magnitude $|\\theta|$ and signed orientation of intersections between clines. Anti-holomorphic inversions preserve $|\\theta|$ while reversing orientation: $\\theta\' = -\\theta$.',
    intuition:
      'Each Hermitian matrix $H \\in \\operatorname{Herm}_2(\\mathbb{C})$ carries an intrinsic orientation encoded by the sign of $H$ (positive on one side, negative on the other). The angle between $H_1$ and $H_2$ is computed directly from the Hermitian inner product without even solving for intersection coordinates. Toggle between a holomorphic Möbius map and an inversion to watch the signed angle arc flip while $|\\theta|$ stays locked.',
    keyFormulaTex: '\\cos\\theta = -\\frac{\\langle H_1, H_2 \\rangle}{\\sqrt{\\det(H_1)\\det(H_2)}}, \\qquad \\theta_{\\text{inv}} = -\\theta',
    keyInvariants: [
      'Absolute intersection angle $|\\theta|$ under the full inversive group $\\operatorname{PGL}_2(\\mathbb{C}) \\rtimes \\mathbb{Z}_2$.',
      'Signed directed angle $\\theta$ under holomorphic maps; negated under an odd number of inversions.',
      'Orthogonality ($\\langle H_1, H_2 \\rangle = 0$) and tangency ($|\\cos\\theta| = 1$) are invariant under every map.',
    ],
    degenerateLabel: 'Drive center to intersection',
    degenerateExplanation:
      'As the inversion center $O$ moves onto the intersection point $P = C_1 \\cap C_2$, the point $P$ is sent to $\\infty$. Both circles straighten into Euclidean lines intersecting at the exact same magnitude $|\\theta|$ (and parallel lines if $C_1, C_2$ were tangent at $O$).',
    degenerateLimits: [
      'Tangent clines ($\\theta = 0$ or $\\pi$): preserved as tangency, including two circles tangent at $O$ becoming two parallel lines.',
      'Orthogonal clines ($\\theta = \\pi/2$): preserved globally, allowing simultaneous straightening of perpendicular circle families.',
    ],
    olympiadUseCases: [
      'Turning messy chains of mutually tangent circles into horizontal strips between parallel lines.',
      'Tracking directed tangent angles in configurations mixing internal and external circle contacts.',
    ],
    commonPitfalls: [
      'Applying a holomorphic Möbius formula when the problem performs a single inversion, introducing a silent sign error in directed angles.',
      'Assuming two tangent circles inverted at their point of contact become intersecting lines rather than parallel lines.',
    ],
  },

  'coaxal-pencil-trichotomy': {
    id: 'coaxal-pencil-trichotomy',
    sectionId: 'orthogonality-coaxal-pencils',
    shortLabel: 'Coaxal Pencils',
    title: 'Coaxal Pencil Classification & Limiting Points',
    statement:
      'Two distinct clines $H_1, H_2 \\in \\operatorname{Herm}_2(\\mathbb{C})$ span a real pencil $H(\\lambda) = (1 - \\lambda)H_1 + \\lambda H_2$ of three mutually exclusive types: intersecting (two base points, no real limiting points), tangent (one shared point, one point-circle coalesced), or non-intersecting (two symmetric limiting points $p, p^*$).',
    intuition:
      'The radical axis is simply the unique member of the pencil with $a = 0$ (passing through $\\infty$). Every coaxal pencil possesses a unique orthogonal dual pencil of the opposite non-degenerate type: intersecting $\\leftrightarrow$ non-intersecting, and tangent $\\leftrightarrow$ tangent. On the Riemann sphere $\\mathbb{S}^2$, a coaxal pencil is the family of plane sections rotating around a single fixed line in $\\mathbb{R}^3$.',
    keyFormulaTex: 'H(\\lambda) = (1 - \\lambda) H_1 + \\lambda H_2, \\qquad \\det H(\\lambda) = 0 \\iff \\text{limiting point}',
    keyInvariants: [
      'Orthogonal duality: every circle in the dual pencil cuts every circle in the primary pencil at $90^\\circ$.',
      'Symmetry of the limiting points $p, p^*$: each is the inverse of the other across every member of the pencil.',
      'Radical axis: unique member with leading coefficient $a = 0$, carrying equal power to $H_1$ and $H_2$.',
    ],
    degenerateLabel: 'Slide $C_2$ through tangency',
    degenerateExplanation:
      'Scrubbing translates $C_2$ continuously across the discriminant boundary $\\Delta = 0$. The two base points coalesce into a single point of tangency, and then split perpendicularly into two real limiting points $p, p^*$ lying on the line of centers.',
    degenerateLimits: [
      'Tangent transition ($\\Delta = 0$): base points merge; inverting at the tangency turns the pencil into parallel lines.',
      'Line pencil limit: pushing one base point of an intersecting pencil to $\\infty$ yields concurrent lines.',
      'Concentric gauge: inverting at a limiting point $p$ sends $p^* \\to \\infty$ and turns a non-intersecting pencil into concentric circles.',
    ],
    olympiadUseCases: [
      'Inverting two disjoint circles at a limiting point to render them concentric and expose rotational symmetry.',
      'Proving three radical axes concur by showing they belong to the same projective bundle.',
    ],
    commonPitfalls: [
      'Inverting at an arbitrary point instead of a true limiting point when trying to make two disjoint circles concentric.',
      'Confusing the radical axis (member of the primary pencil) with the line of centers (member of the orthogonal dual pencil).',
    ],
  },

  'steiner-porism-inversion': {
    id: 'steiner-porism-inversion',
    sectionId: 'orthogonality-coaxal-pencils',
    shortLabel: 'Steiner Porism',
    title: 'Steiner Chain Closure via Concentric Reduction',
    statement:
      'For two nested disjoint circles $C_{\\text{out}}, C_{\\text{in}}$, whether a tangent chain of $n$ circles closes up after $k$ turns depends solely on the Möbius-invariant radii ratio $r_{\\text{out}}/r_{\\text{in}}$ in the concentric gauge—never on the starting contact angle.',
    intuition:
      'Because $C_{\\text{out}}$ and $C_{\\text{in}}$ form a non-intersecting coaxal pair, there is a Möbius automorphism sending their inner limiting point $p$ to $0$ and outer limiting point $p^*$ to $\\infty$. In this concentric gauge every tangent circle in the chain has the same radius $\\frac{1}{2}(1 - r_{\\text{in}})$, making closure immediately equivalent to $\\frac{r_{\\text{in}}}{r_{\\text{out}}} = \\frac{1 - \\sin(k\\pi/n)}{1 + \\sin(k\\pi/n)}$.',
    keyFormulaTex: '\\frac{r_{\\text{out}}}{r_{\\text{in}}} = \\frac{1 + \\sin(k\\pi / n)}{1 - \\sin(k\\pi / n)}',
    keyInvariants: [
      'Concentric annulus ratio $r_{\\text{out}}/r_{\\text{in}}$ is invariant under every Möbius transformation preserving the pair.',
      'Chain count $n$ and winding number $k$ are preserved under inversion.',
      'Continuous rotation phase $\\phi$ preserves closure for all starting points simultaneously (porism).',
    ],
    degenerateLabel: 'Pinch inner circle to outer',
    degenerateExplanation:
      'As the inner circle approaches internal tangency with the outer circle, the limiting points coalesce at the contact point. Inverting at that contact opens the annulus into a parallel strip holding a periodic row of congruent circles.',
    degenerateLimits: [
      'Internal tangency limit: reduces to a strip between two parallel lines with infinitely many congruent circles.',
      'Zero-radius inner limit ($r_{\\text{in}} \\to 0$): collapses to a rosette of circles all tangent at one point.',
    ],
    olympiadUseCases: [
      'Proving closure and locus properties of tangent circle sequences (including Pappus chain reductions).',
      'Testing instantly whether a given tangency configuration is poristic or algebraically overconstrained.',
    ],
    commonPitfalls: [
      'Forgetting that two exterior disjoint circles require sending a limiting point properly; not every choice of radius yields a nested gauge.',
      'Omitting winding number $k$ when enumerating distinct closed tangent chains of length $n$.',
    ],
  },

  'schwarz-reflection-principle': {
    id: 'schwarz-reflection-principle',
    sectionId: 'inversion-reductions-symmetry',
    shortLabel: 'Reflection',
    title: 'Reflection Across Clines & Symmetric Pairs',
    statement:
      'Every cline $\\Gamma$ defined by $H \\in \\operatorname{Herm}_2(\\mathbb{C})$ determines a unique anti-holomorphic reflection $z \\mapsto z^*_\\Gamma$ via Hermitian polarity: $w = [-\\overline{(Hz)_1} : \\overline{(Hz)_0}]$. Any Möbius map preserving $\\Gamma$ commutes with this reflection.',
    intuition:
      'When $\\Gamma$ is a circle of center $O$ and radius $R$, $z^*_\\Gamma = O + R^2 / (\\bar{z} - \\bar{O})$ satisfies $(z, z^*_\\Gamma; A, B) = -1$ for every diameter $(A, B)$ on $\\Gamma$ (and in fact for every pair of points where an orthogonal circle meets $\\Gamma$). Scrubbing $\\Gamma$ to flatten its curvature into a line smoothly reduces circle inversion to ordinary Euclidean mirror reflection.',
    keyFormulaTex: 'z^*_\\Gamma = O + \\frac{R^2}{\\overline{z - O}}, \\qquad (z, z^*_\\Gamma; A, B) = -1',
    keyInvariants: [
      'Cross-ratio $(z, z^*_\\Gamma; A, B) = -1$ for every diameter pair $A, B \\in \\Gamma$ on the ray from $O$ through $z$.',
      'Conjugation equivariance: $f(z^*_\\Gamma) = f(z)^*_{f(\\Gamma)}$ for every Möbius map $f$.',
      'Every circle passing through both $z$ and $z^*_\\Gamma$ is automatically orthogonal to $\\Gamma$.',
    ],
    degenerateLabel: 'Flatten $\\Gamma$ into a line',
    degenerateExplanation:
      'Decreasing the curvature $a \\to 0$ pushes the center $O$ of $\\Gamma$ toward $\\infty$. Circle inversion transitions continuously into Euclidean reflection across the limiting line, and the harmonic diameter becomes a perpendicular bisector.',
    degenerateLimits: [
      'Line limit ($a = 0$): inversion reduces to ordinary Euclidean reflection across $\\Gamma$.',
      'Point on $\\Gamma$ ($z \\in \\Gamma$): $z^*_\\Gamma = z$ is a fixed point of the reflection.',
      'Center limit ($z = O$): the reflected point escapes to $z^*_\\Gamma = \\infty$.',
    ],
    olympiadUseCases: [
      'Establishing that Apollonius or Steiner tangency points stay aligned with a fixed inversion center.',
      'Reconstructing harmonic bundles and orthogonal circles effortlessly after inverting a diagram.',
    ],
    commonPitfalls: [
      'Confusing Euclidean midpoint reflection with inversive reflection across a curved circle.',
      'Assuming inversion swaps interior and exterior of any circle $C$: that holds cleanly for the inversion circle $\\Gamma$ itself, not for a circle intersecting $\\Gamma$.',
    ],
  },

  'mobius-normal-forms': {
    id: 'mobius-normal-forms',
    sectionId: 'mobius-conjugacy-fixed-points',
    shortLabel: 'Normal Forms',
    title: 'Fixed-Point Classification & Canonical Conjugacy',
    statement:
      'Every non-identity Möbius map $f \\in \\operatorname{PGL}_2(\\mathbb{C})$ is conjugate to exactly one canonical form, classified by the trace-squared invariant $\\tau(A) = \\operatorname{tr}^2(A)/\\det(A)$: parabolic ($\\tau = 4$), elliptic ($\\tau \\in [0, 4)$), hyperbolic ($\\tau \\in (4, \\infty)$), or loxodromic ($\\tau \\in \\mathbb{C} \\setminus [0, \\infty)$).',
    intuition:
      'Conjugating the fixed points $(\\alpha, \\beta)$ to $(0, \\infty)$ reveals the true dynamics as $w \\mapsto \\lambda w$. Pure rotation ($|\\lambda| = 1$) leaves the non-intersecting coaxal pencil around $\\alpha, \\beta$ invariant; pure scaling ($\\lambda \\in \\mathbb{R}^+$) flows along the intersecting pencil connecting $\\alpha$ to $\\beta$; generic $\\lambda$ creates loxodromic double spirals. Drag $\\beta$ onto $\\alpha$ to watch the two fixed points coalesce into a parabolic translation $w \\mapsto w + 1$.',
    keyFormulaTex: '\\tau(A) = \\frac{\\operatorname{tr}^2(A)}{\\det(A)} = \\lambda + \\lambda^{-1} + 2',
    keyInvariants: [
      'Trace-squared invariant $\\tau(A) = \\operatorname{tr}^2(A)/\\det(A)$ is unchanged under conjugation $P A P^{-1}$.',
      'Multiplier $\\lambda = f\'(\\alpha)$ at one fixed point equals $1/f\'(\\beta)$ at the other.',
      'Two orthogonal coaxal pencils serve as invariant flow lines and equipotential circles.',
    ],
    degenerateLabel: 'Coalesce $\\beta \\to \\alpha$ (parabolic)',
    degenerateExplanation:
      'As $\\beta$ approaches $\\alpha$, the two distinct fixed points merge into a single fixed point with $\\tau \\to 4$. The matrix loses diagonalizability (becomes a Jordan block), and both invariant pencils collapse into a single tangent pencil of circles through $\\alpha$.',
    degenerateLimits: [
      'Parabolic limit ($\\tau = 4$): Jordan normal form $w \\mapsto w + 1$; invariant clines form a tangent pencil.',
      'Hyperbolic slice ($\\arg\\lambda = 0$): loxodromic spirals unwind into pure circular arcs joining $\\alpha$ to $\\beta$.',
      'Elliptic slice ($|\\lambda| = 1$): orbits stay trapped on closed Apollonian circles around the fixed points.',
    ],
    olympiadUseCases: [
      'Spotting hidden spiral similarities in iterative or homothetic Olympiad geometry configurations.',
      'Determining convergence and invariant curves of repeated geometric constructions.',
    ],
    commonPitfalls: [
      'Reading $\\operatorname{tr}^2(A)$ directly without dividing by $\\det(A)$, which misclassifies non-normalized matrices.',
      'Assuming two distinct fixed points imply pure rotation (elliptic); generic maps are loxodromic spirals.',
    ],
  },

  'miquel-bundle-lift': {
    id: 'miquel-bundle-lift',
    sectionId: 'olympiad-configuration-engines',
    shortLabel: 'Miquel Lift',
    title: 'Miquel Configuration & Stereographic Bundle Lift',
    statement:
      'By Miquel’s Six-Circle Theorem, if four vertices $A, B, C, D$ lie on a circle $\\omega_1$ and four side circles $\\Gamma_1, \\Gamma_2, \\Gamma_3, \\Gamma_4$ meet sequentially at $A\', B\', C\', D\'$, then $A\', B\', C\', D\'$ automatically lie on a single sixth circle $\\omega_2$. Lifting to $\\mathbb{S}^2 \\subset \\mathbb{R}^3$ turns every circle into a flat cutting plane.',
    intuition:
      'In the plane, proving four points are concyclic requires chasing directed angles around four auxiliary circles. On the Riemann sphere $\\mathbb{S}^2$, every circle is a plane section $n_i \\cdot X + d_i = 0$ and every radical axis lifts to the intersection line of two planes in $\\mathbb{R}^3$. Rotate the sphere or scrub the infinity pole to flatten $\\omega_1$ into a line while keeping the entire 3D bundle incidence intact.',
    keyFormulaTex: 'H_i \\longleftrightarrow \\Pi_i : n_i \\cdot X + d_i = 0 \\subset \\mathbb{R}^3',
    keyInvariants: [
      'Combinatorial incidence graph of the 8 vertices and 6 circles (the cube graph $Q_3$!).',
      'Coplanarity of $(A\', B\', C\', D\')$ in $\\mathbb{R}^3$ directly reflects concyclicity on $\\mathbb{S}^2$.',
      'Planar intersections $\\Pi_i \\cap \\Pi_j$ correspond linearly to radical axes.',
    ],
    degenerateLabel: 'Break concyclicity of $D$',
    degenerateExplanation:
      'Dragging the degeneracy scrubber pushes vertices $C, D$ off the base circle $\\omega_1$ toward collinearity along line $AB$. Watch the four derived points $(A\', B\', C\', D\')$ break off $\\omega_2$ in real time—showing that the hypothesis $A, B, C, D \\in \\omega_1$ is sharp.',
    degenerateLimits: [
      'Pole placed on $\\omega_1$: the base circle flattens into a Euclidean line in the projection plane.',
      'Non-concyclic base ($D \\notin \\omega_1$): the forced 6th circle $\\omega_2$ fails to contain $D\'$.',
      'Collinear vertices: reduces to degenerate line-circle Clifford-style limit configurations.',
    ],
    olympiadUseCases: [
      'Compressing multi-circle concurrency proofs into 3D radical-plane incidence arguments.',
      'Diagnosing immediately which final circle in a Miquel chain is forced by the preceding hypotheses.',
    ],
    commonPitfalls: [
      'Choosing a stereographic lift pole on an auxiliary circle intended to remain bounded without tracking the resulting line.',
      'Conflating radical planes of spheres in $\\mathbb{R}^3$ with coaxal pencils of projected circles without matching sphere radii.',
    ],
  },
};
