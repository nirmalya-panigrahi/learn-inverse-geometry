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
      'Because every Möbius map $f \\in \\operatorname{PGL}_2(\\mathbb{C})$ sends clines to clines and preserves $(z_1, z_2; z_3, z_4)$, choose $f$ mapping $(z_2, z_3, z_4) \\mapsto (1, 0, \\infty)$. Then $(z_1, z_2; z_3, z_4) = f(z_1)$, which lies on $\\mathbb{R} \\cup \\{\\infty\\}$ precisely when all four points lie on one cline. Drag $z_4$ or scrub the limit to send $z_4 \\to \\infty$: the circumcircle flattens smoothly into a Euclidean line.',
    keyFormulaTex: '(z_1, z_2; z_3, z_4) = \\frac{(z_1 - z_3)(z_2 - z_4)}{(z_1 - z_4)(z_2 - z_3)} \\in \\mathbb{R} \\cup \\{\\infty\\}',
    keyInvariants: [
      'Any Möbius map leaves the cross-ratio $(z_1, z_2; z_3, z_4)$ completely unchanged.',
      'An inversion replaces $(z_1, z_2; z_3, z_4)$ with its complex conjugate $\\overline{(z_1, z_2; z_3, z_4)}$, so a real cross-ratio stays real.',
      'A cross-ratio equals $-1$ exactly when $(z_1, z_2)$ and $(z_3, z_4)$ are harmonically separated (dividing internally and externally in the same ratio).',
    ],
    degenerateLabel: 'Push $z_4 \\to \\infty$',
    degenerateExplanation:
      'As $z_4$ recedes toward $\\infty$ on $\\mathbb{S}^2$, the factor $(z_2 - z_4)/(z_1 - z_4) \\to 1$, reducing the cross-ratio to the simple ratio $(z_1 - z_3)/(z_2 - z_3)$. When $z_1, z_2, z_3$ are collinear, the cline through $(z_1, z_2, z_3, \\infty)$ is that Euclidean line.',
    degenerateLimits: [
      'If one point moves to $\\infty$ (say $z_4 = \\infty$), the formula shrinks to the ordinary ratio $\\frac{z_1 - z_3}{z_2 - z_3}$.',
      'If any two points overlap, the cross-ratio collapses to $0$, $1$, or $\\infty$ and can no longer tell whether the points share a circle.',
      'If you invert from a point lying on the circle, the circle opens up into a straight line through $\\infty$.',
    ],
    olympiadUseCases: [
      'Proving four points lie on one circle using a quick calculation instead of a long angle chase.',
      'Checking if four points become collinear after an inversion: just see whether they start on a circle through the center.',
    ],
    commonPitfalls: [
      'Changing the order of the four points changes $\\lambda$ to $1 - \\lambda$ or $1/\\lambda$. Pick one order and stick with it.',
      'Just knowing $\\lambda$ is real does not tell you the order of the points around the circle. Check which interval it falls in: $(-\\infty, 0)$, $(0, 1)$, or $(1, \\infty)$.',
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
      'The size of the angle $|\\theta|$ stays exactly the same under every Möbius map and every inversion.',
      'Möbius maps keep the direction (clockwise vs. counterclockwise) of $\\theta$. Each inversion flips the sign: $\\theta \\mapsto -\\theta$.',
      'Two circles that meet at $90^\\circ$ ($\\langle H_1, H_2 \\rangle = 0$) or touch tangentially ($|\\cos\\theta| = 1$) always stay that way.',
    ],
    degenerateLabel: 'Drive center to intersection',
    degenerateExplanation:
      'As the inversion center $O$ moves onto the intersection point $P = C_1 \\cap C_2$, the point $P$ is sent to $\\infty$. Both circles straighten into Euclidean lines intersecting at the exact same magnitude $|\\theta|$ (and parallel lines if $C_1, C_2$ were tangent at $O$).',
    degenerateLimits: [
      'Two touching circles inverted from their touching point become two parallel straight lines (still $0^\\circ$ apart).',
      'Two circles crossing at $90^\\circ$ inverted from a crossing point become two perpendicular straight lines.',
    ],
    olympiadUseCases: [
      'Straightening a chain of touching circles into easy parallel lines.',
      'Keeping track of angle signs when a problem mixes circles touching on the inside and on the outside.',
    ],
    commonPitfalls: [
      'Forgetting to flip the angle sign after an odd number of inversions.',
      'Thinking two circles touching at the inversion center become crossing lines. They actually become parallel lines.',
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
      'Every circle in the matching partner pencil crosses every circle in the main pencil at $90^\\circ$.',
      'The two limiting points $p$ and $p^*$ mirror each other across every circle in the pencil.',
      'When at least one generator is a circle, the radical axis is the unique straight line in the family ($a = 0$). Every point on it has equal power to $H_1$ and $H_2$.',
    ],
    degenerateLabel: 'Slide $C_2$ through tangency',
    degenerateExplanation:
      'Scrubbing translates $C_2$ continuously across the discriminant boundary $\\Delta = 0$. The two base points coalesce into a single point of tangency, and then split perpendicularly into two real limiting points $p, p^*$ lying on the line of centers.',
    degenerateLimits: [
      'Touching case ($\\Delta = 0$): the two crossing points merge into one. Inverting there turns the whole family into parallel lines.',
      'Line case: pushing one crossing point of an intersecting family to $\\infty$ turns the family into lines meeting at one point.',
      'Concentric trick: inverting at a limiting point $p$ sends $p^*$ to $\\infty$ and makes every circle share the same center.',
    ],
    olympiadUseCases: [
      'Inverting two separate circles from a limiting point to make them concentric and easy to work with.',
      'Proving three radical axes meet at one point by spotting that they belong to the same family.',
    ],
    commonPitfalls: [
      'Inverting at a random point instead of a true limiting point. Only a limiting point makes two separate circles concentric.',
      'Mixing up the radical axis (part of the main family) with the line joining the centers (part of the $90^\\circ$ partner family).',
    ],
  },

  'steiner-porism-inversion': {
    id: 'steiner-porism-inversion',
    sectionId: 'orthogonality-coaxal-pencils',
    shortLabel: 'Steiner Porism',
    title: 'Steiner Chain Closure via Concentric Reduction',
    statement:
      'For two nested disjoint circles $C_{\\text{out}}, C_{\\text{in}}$, whether a tangent chain of $n$ circles closes up after $k$ turns depends solely on the Möbius-invariant radii ratio $r_{\\text{out}}/r_{\\text{in}}$ in the concentric gauge, never on the starting contact angle.',
    intuition:
      'Because $C_{\\text{out}}$ and $C_{\\text{in}}$ form a non-intersecting coaxal pair, there is a Möbius automorphism sending their inner limiting point $p$ to $0$ and outer limiting point $p^*$ to $\\infty$ (with $r_{\\text{out}} = 1$). In this concentric gauge every tangent circle in the chain has the same radius $\\frac{1}{2}(r_{\\text{out}} - r_{\\text{in}})$, making closure immediately equivalent to $\\frac{r_{\\text{in}}}{r_{\\text{out}}} = \\frac{1 - \\sin(k\\pi/n)}{1 + \\sin(k\\pi/n)}$ for $0 < k < n/2$.',
    keyFormulaTex: '\\frac{r_{\\text{out}}}{r_{\\text{in}}} = \\frac{1 + \\sin(k\\pi / n)}{1 - \\sin(k\\pi / n)}',
    keyInvariants: [
      'Once the two boundary circles are made concentric, the ratio $r_{\\text{out}}/r_{\\text{in}}$ never changes under any Möbius map.',
      'The number of circles $n$ and how many times the chain wraps around ($k$) stay the same after inversion.',
      'If a chain closes starting from one spot, rotating the starting angle $\\phi$ keeps it closed everywhere.',
    ],
    degenerateLabel: 'Pinch inner circle to outer',
    degenerateExplanation:
      'As the inner circle approaches internal tangency with the outer circle, the limiting points coalesce at the contact point. Inverting at that contact opens the annulus into a parallel strip holding a periodic row of congruent circles.',
    degenerateLimits: [
      'If the inner circle touches the outer circle, inverting at that touch point opens the ring into two parallel lines holding equal-sized circles.',
      'If the inner circle shrinks to a single point ($r_{\\text{in}} \\to 0$), all chain circles meet together at that point.',
    ],
    olympiadUseCases: [
      'Showing a ring of touching circles always closes up, including Pappus chain problems.',
      'Quickly checking whether a chain of tangent circles can really fit together for a given size ratio.',
    ],
    commonPitfalls: [
      'Forgetting to invert from the right limiting point when the two starting circles sit side by side instead of one inside the other.',
      'Forgetting that a chain of $n$ circles can wrap around more than once ($k > 1$).',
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
      'For $z \\notin \\Gamma$ and any diameter $AB$ of $\\Gamma$ lining up with $z$ and $z^*_\\Gamma$, the cross-ratio is $(z, z^*_\\Gamma; A, B) = -1$ (if $z \\in \\Gamma$, then $z = z^*_\\Gamma$ and the ratio is degenerate).',
      'Doing a Möbius map first and reflecting second gives the same result as reflecting first and mapping second: $f(z^*_\\Gamma) = f(z)^*_{f(\\Gamma)}$.',
      'For $z \\notin \\Gamma$, every cline passing through both $z$ and its reflection $z^*_\\Gamma$ crosses $\\Gamma$ at $90^\\circ$ (when $z = O$, those clines are diameters of $\\Gamma$).',
    ],
    degenerateLabel: 'Flatten $\\Gamma$ into a line',
    degenerateExplanation:
      'Decreasing the curvature $a \\to 0$ pushes the center $O$ of $\\Gamma$ toward $\\infty$. Circle inversion transitions continuously into Euclidean reflection across the limiting line, and the harmonic diameter becomes a perpendicular bisector.',
    degenerateLimits: [
      'Flat line limit ($a = 0$): circle inversion becomes normal mirror reflection across a straight line.',
      'Points on $\\Gamma$ do not move at all ($z^*_\\Gamma = z$).',
      'The center $O$ reflects all the way out to $\\infty$.',
    ],
    olympiadUseCases: [
      'Showing that reflected points stay lined up with the center of inversion.',
      'Finding harmonic pairs and $90^\\circ$ circles right away after inverting a diagram.',
    ],
    commonPitfalls: [
      'Treating reflection across a curved circle like taking an ordinary midpoint.',
      'Assuming inversion swaps inside and outside for *every* circle. That only works cleanly for $\\Gamma$ itself, not for a circle that crosses $\\Gamma$.',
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
      'The number $\\tau(A) = \\operatorname{tr}^2(A)/\\det(A)$ stays the same even after changing coordinates ($P A P^{-1}$).',
      'When both fixed points $\\alpha, \\beta$ are finite, the multiplier $\\lambda = f\'(\\alpha)$ at one fixed point is the reciprocal $1/f\'(\\beta)$ at the other.',
      'Two families of circles crossing at $90^\\circ$ stay locked in place as the tracks that points slide along.',
    ],
    degenerateLabel: 'Coalesce $\\beta \\to \\alpha$ (parabolic)',
    degenerateExplanation:
      'As $\\beta$ approaches $\\alpha$, the two distinct fixed points merge into a single fixed point with $\\tau \\to 4$. The matrix loses diagonalizability (becomes a Jordan block), and both invariant pencils collapse into a single tangent pencil of circles through $\\alpha$.',
    degenerateLimits: [
      'Parabolic limit ($\\tau = 4$): the two fixed points merge into one, giving a shift $w \\mapsto w + 1$ along a family of touching circles.',
      'Hyperbolic case ($\\arg\\lambda = 0$): points stop spiraling and flow straight along circular arcs from $\\alpha$ to $\\beta$.',
      'Elliptic case ($|\\lambda| = 1$): points never zoom in or out; they keep circling around $\\alpha$ and $\\beta$.',
    ],
    olympiadUseCases: [
      'Spotting hidden spiral similarities (rotate + zoom) in Olympiad geometry problems.',
      'Predicting where points end up when you repeat the same geometric step over and over.',
    ],
    commonPitfalls: [
      'Forgetting to divide $\\operatorname{tr}^2(A)$ by $\\det(A)$, which gives the wrong type of map.',
      'Assuming two fixed points always mean a simple rotation. Usually the map is a spiral (loxodromic).',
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
      'The 8 points and 6 circles connect just like the corners and faces of a cube ($Q_3$).',
      'Four points share a flat cutting plane in 3D exactly when they share a circle on the sphere $\\mathbb{S}^2$.',
      'Where two 3D planes meet in a straight line, their shadows give the radical axis in the flat plane.',
    ],
    degenerateLabel: 'Break concyclicity of $D$',
    degenerateExplanation:
      'Dragging the degeneracy scrubber pushes vertices $C, D$ off the base circle $\\omega_1$ toward collinearity along line $AB$. Watch the four derived points $(A\', B\', C\', D\')$ break off $\\omega_2$ in real time, showing that the hypothesis $A, B, C, D \\in \\omega_1$ is sharp.',
    degenerateLimits: [
      'If the North Pole lies on $\\omega_1$, the base circle unrolls into a straight line on the flat table.',
      'If $D$ moves off the starting circle $\\omega_1$, the 6th circle $\\omega_2$ breaks and misses $D\'$.',
      'If $A, B, C, D$ lie on a straight line, that line is still a generalized circle through $\\infty$, so Miquel’s theorem continues to hold.',
    ],
    olympiadUseCases: [
      'Turning a tangle of intersecting circles into a simpler 3D picture of flat planes.',
      'Seeing right away which circle is forced to exist by the other five.',
    ],
    commonPitfalls: [
      'Putting the projection pole on a helper circle without realizing that circle turns into a straight line.',
      'Mixing up 3D cutting planes with flat-plane circle families that do not match the sphere.',
    ],
  },
};
