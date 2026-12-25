import type { SectionId, TheoremId } from './theorems';

export interface OlympiadExample {
  source: string;
  title: string;
  statement: string;
  keyIdea: string;
  steps: string[];
}

export interface SubsectionDefinition {
  id: string;
  code: string;
  sectionId: SectionId;
  labTheoremId: TheoremId;
  navLabel: string;
  title: string;
  subtitle: string;
  presetMode?: 'default' | 'harmonic' | 'orthogonal-dual' | 'tangent-limit' | 'parabolic' | 'quadrilateral';
  olympiadExample: OlympiadExample;
}

export interface MajorSectionGroup {
  id: SectionId;
  code: string;
  navLabel: string;
  title: string;
  subsections: SubsectionDefinition[];
}

export const MAJOR_SECTIONS: MajorSectionGroup[] = [
  {
    id: 'cline-cross-ratio',
    code: '1',
    navLabel: 'Clines & Cross-Ratio',
    title: 'Extended Cline Algebra & Cross-Ratio Geometry',
    subsections: [
      {
        id: 'cr-reality',
        code: '1.1',
        sectionId: 'cline-cross-ratio',
        labTheoremId: 'cr-reality-cline',
        navLabel: 'Cross-ratio reality',
        title: 'Cross-Ratio Reality & Cline Test',
        subtitle: 'Four distinct points share a circle or line iff $(z_1, z_2; z_3, z_4) \\in \\mathbb{R}$.',
        presetMode: 'default',
        olympiadExample: {
          source: 'Classic Olympiad / Reim’s Theorem',
          title: 'Reim’s Theorem: Parallel Chords from Intersecting Circles',
          statement:
            'Let circles $\\omega_1$ and $\\omega_2$ intersect at two distinct points $P$ and $Q$. A line through $P$ meets $\\omega_1$ again at $A$ and $\\omega_2$ again at $C$. A line through $Q$ meets $\\omega_1$ again at $B$ and $\\omega_2$ again at $D$. Prove that $AB \\parallel CD$ (where, if a chord collapses to a single point, its line is replaced by the tangent to that circle at that point).',
          keyIdea:
            'Use directed angles mod $180^\\circ$ to link $\\measuredangle(AB, AP)$ to $\\measuredangle(CD, CP)$ across the common chord $PQ$ and the collinearities $A, P, C$ and $B, Q, D$.',
          steps: [
            'First assume $A, B, P, Q$ are distinct and $C, D, P, Q$ are distinct. Because $A, B, P, Q$ lie on $\\omega_1$, directed angles mod $180^\\circ$ give $\\measuredangle(AB, AP) = \\measuredangle(QB, QP)$.',
            'Because $B, Q, D$ are collinear, line $QB$ coincides with line $QD$, so $\\measuredangle(QB, QP) = \\measuredangle(QD, QP)$.',
            'Because $C, D, P, Q$ lie on $\\omega_2$, we have $\\measuredangle(QD, QP) = \\measuredangle(CD, CP)$.',
            'Because $A, P, C$ are collinear, line $CP$ coincides with line $AP$. Combining the chain gives $\\measuredangle(AB, AP) = \\measuredangle(CD, AP)$, so $AB \\parallel CD$ (possibly coincident if $A, B, C, D$ are collinear).',
            'Special cases: if $A = B$ (resp. $C = D$), replace $AB$ (resp. $CD$) by the tangent to $\\omega_1$ at $A$ (resp. $\\omega_2$ at $C$); if $A = P$ (line $AC$ tangent to $\\omega_1$ at $P$) or $B = Q$ (line $BD$ tangent to $\\omega_1$ at $Q$), replace the corresponding chord by the tangent at $P$ or $Q$. The tangent-chord theorem gives the exact same directed-angle equality in every case.',
          ],
        },
      },
      {
        id: 'conformal-angles',
        code: '1.2',
        sectionId: 'cline-cross-ratio',
        labTheoremId: 'oriented-angle-conformal',
        navLabel: 'Conformal angles',
        title: 'Conformal Angles & Orientation Flip',
        subtitle: 'Compare holomorphic Möbius maps ($+\\theta$) with anti-holomorphic inversions ($-\\theta$).',
        presetMode: 'default',
        olympiadExample: {
          source: 'Classic Olympiad / USAMO Staple',
          title: 'Ptolemy’s Theorem & Equality Case via Inversion',
          statement:
            'For any four points $A, B, C, D$ in the plane, prove that $AB \\cdot CD + AD \\cdot BC \\ge AC \\cdot BD$, with equality if and only if $A, B, C, D$ lie on a common circle (or line) in that cyclic order.',
          keyIdea:
            'Invert at $D$ with radius $R$: distances scale as $X\'Y\' = \\frac{R^2 \\cdot XY}{DX \\cdot DY}$, turning Ptolemy’s inequality into the ordinary triangle inequality.',
          steps: [
            'Perform an inversion centered at $D$ with any radius $R > 0$, sending $A, B, C \\mapsto A\', B\', C\'$.',
            'For any two points $X, Y \\neq D$, similar triangles $\\triangle DXY \\sim \\triangle DY\'X\'$ yield $X\'Y\' = \\frac{R^2 \\cdot XY}{DX \\cdot DY}$.',
            'By the triangle inequality, $A\'B\' + B\'C\' \\ge A\'C\'$. Substituting the scaled lengths gives $\\frac{AB}{DA\\cdot DB} + \\frac{BC}{DB\\cdot DC} \\ge \\frac{AC}{DA\\cdot DC}$.',
            'Multiply through by $DA \\cdot DB \\cdot DC$ to obtain $AB\\cdot CD + BC\\cdot DA \\ge AC\\cdot BD$. Equality holds iff $B\'$ lies on segment $A\'C\'$, which inverts back to $A, B, C, D$ being concyclic (or collinear) in order.',
          ],
        },
      },
      {
        id: 'harmonic-bundles',
        code: '1.3',
        sectionId: 'cline-cross-ratio',
        labTheoremId: 'cr-reality-cline',
        navLabel: 'Harmonic bundles',
        title: 'Harmonic Quadruples & Projective Ratios',
        subtitle: 'The special case $(z_1, z_2; z_3, z_4) = -1$ powering tangents and angle bisectors.',
        presetMode: 'harmonic',
        olympiadExample: {
          source: 'IMO Shortlist / USAMO Standard',
          title: 'Characterization of a Harmonic Quadrilateral',
          statement:
            'Let $ABCD$ be a convex cyclic quadrilateral inscribed in circle $\\omega$, and let $\\ell_A, \\ell_C$ be the tangents to $\\omega$ at $A$ and $C$. Prove that $AB \\cdot CD = BC \\cdot DA$ if and only if $\\ell_A$ and $\\ell_C$ intersect on line $BD$—including the parallel-tangent case, where $\\ell_A \\parallel \\ell_C \\parallel BD$ (meeting at $\\infty$ on the projective line $BD$).',
          keyIdea:
            'For the forward direction, $(A, C; B, D) = -1$ projects from $A$ and $C$ onto line $BD$ to force the same fourth harmonic conjugate (possibly $\\infty$). For the converse, use equal tangents $TA = TC$ with tangent-chord similarity (or symmetry when $\\ell_A \\parallel \\ell_C \\parallel BD$).',
          steps: [
            '($\\Rightarrow$) Assume $AB \\cdot CD = BC \\cdot DA$. Since $A, B, C, D$ lie on $\\omega$ in that cyclic order, $(A, C; B, D) = \\frac{(A - B)(C - D)}{(A - D)(C - B)}$ is a negative real number with modulus $\\frac{AB \\cdot CD}{AD \\cdot CB} = 1$, so $(A, C; B, D) = -1$.',
            'Let $K = AC \\cap BD$ (the midpoint of $BD$ if $K$ happens to satisfy $AC \\perp BD$). Project $(A, C; B, D) = -1$ from $A$ onto the projective line $BD \\cup \\{\\infty\\}$: the limiting secant $AA$ is the tangent $\\ell_A$, meeting $BD$ at $T_A$ (with $T_A = \\infty$ if $\\ell_A \\parallel BD$), so $(T_A, K; B, D) = -1$.',
            'Projecting similarly from $C$ onto $BD \\cup \\{\\infty\\}$ gives $(T_C, K; B, D) = -1$, where $T_C = \\ell_C \\cap BD$ (or $\\infty$ if $\\ell_C \\parallel BD$). By uniqueness of the fourth harmonic conjugate on $BD \\cup \\{\\infty\\}$, we get $T_A = T_C$. If $T_A$ is finite, $\\ell_A$ and $\\ell_C$ meet at $T_A \\in BD$. If $T_A = \\infty$, then $\\ell_A \\parallel \\ell_C \\parallel BD$, so $AC$ is a diameter perpendicular to $BD$.',
            '($\\Leftarrow$) Conversely, suppose $\\ell_A$ and $\\ell_C$ meet on $BD \\cup \\{\\infty\\}$. **Parallel-tangent case:** if $\\ell_A \\parallel \\ell_C \\parallel BD$, then $AC$ is a diameter of $\\omega$ and $BD \\perp AC$, so reflection across $AC$ swaps $B$ and $D$; thus $AB = AD$ and $BC = CD$, giving $AB \\cdot CD = BC \\cdot DA$.',
            '**Finite intersection case:** if $\\ell_A \\cap \\ell_C = T$ is a finite point on line $BD$, then $T$ lies strictly outside segment $BD$ and $TA = TC$. By the tangent-chord theorem, $\\measuredangle(TA, AB) = \\measuredangle(AD, DT)$, so $\\triangle TAB \\sim \\triangle TDA$ and $\\frac{AB}{DA} = \\frac{TB}{TA}$. Likewise $\\triangle TCB \\sim \\triangle TDC$ gives $\\frac{BC}{CD} = \\frac{TB}{TC}$. Since $TA = TC$, we obtain $\\frac{AB}{DA} = \\frac{BC}{CD}$, i.e., $AB \\cdot CD = BC \\cdot DA$. (Note: if $\\ell_A \\parallel \\ell_C$ but $BD \\not\\parallel \\ell_A$, then $\\ell_A, \\ell_C$ do not meet on $BD \\cup \\{\\infty\\}$ and $AB \\cdot CD \\neq BC \\cdot DA$.)',
          ],
        },
      },
    ],
  },
  {
    id: 'orthogonality-coaxal-pencils',
    code: '2',
    navLabel: 'Coaxal Pencils',
    title: 'Orthogonality, Conjugacy & Coaxal Pencils',
    subsections: [
      {
        id: 'pencil-trichotomy',
        code: '2.1',
        sectionId: 'orthogonality-coaxal-pencils',
        labTheoremId: 'coaxal-pencil-trichotomy',
        navLabel: 'Pencil trichotomy',
        title: 'Elliptic, Parabolic & Hyperbolic Pencils',
        subtitle: 'Classify $H(\\lambda) = (1-\\lambda)H_1 + \\lambda H_2$ and locate its radical axis through $\\infty$.',
        presetMode: 'default',
        olympiadExample: {
          source: 'IMO Shortlist / Classic Radical Axis',
          title: 'Concurrency of Three Radical Axes (Radical Center)',
          statement:
            'Given three circles $\\omega_1, \\omega_2, \\omega_3$ with non-collinear centers, prove that their three pairwise radical axes $\\mathcal{R}_{12}, \\mathcal{R}_{23}, \\mathcal{R}_{31}$ concur at a single point.',
          keyIdea:
            'In Hermitian form, each radical axis cancels $a$: $\\mathcal{R}_{ij} = a_j H_i - a_i H_j$. The three vectors satisfy the linear identity $a_3 \\mathcal{R}_{12} + a_1 \\mathcal{R}_{23} + a_2 \\mathcal{R}_{31} = 0$.',
          steps: [
            'Normalize each circle so $H_i$ has leading entry $a_i = 1$. Then the radical axis of $\\omega_i, \\omega_j$ is simply the line $R_{ij} = H_i - H_j$.',
            'Let $P$ be the intersection of $R_{12}$ and $R_{23}$. Since $P$ lies on both lines, $P^\\dagger(H_1 - H_2)P = 0$ and $P^\\dagger(H_2 - H_3)P = 0$.',
            'Adding these two equations gives $P^\\dagger(H_1 - H_3)P = 0$, so $P$ automatically lies on $R_{31}$ as well.',
            'If the centers are collinear, $R_{12}, R_{23}, R_{31}$ still concur—at the point $\\infty$ on the Riemann sphere (i.e. they are parallel!).',
          ],
        },
      },
      {
        id: 'orthogonal-duality',
        code: '2.2',
        sectionId: 'orthogonality-coaxal-pencils',
        labTheoremId: 'coaxal-pencil-trichotomy',
        navLabel: 'Orthogonal duality',
        title: 'Orthogonal Pencils & Apollonius Circles',
        subtitle: 'Every coaxal pencil pairs with a dual family meeting all its members at $90^\\circ$.',
        presetMode: 'orthogonal-dual',
        olympiadExample: {
          source: 'INMO / Classic Olympiad Lemma',
          title: 'Circles Through a Point and Its Inverse',
          statement:
            'Let $\\Gamma$ be a circle with center $O$ and radius $R$. For any point $P \\neq O$ not on $\\Gamma$, let $P^*$ be its inverse across $\\Gamma$. Prove that every circle $\\omega$ passing through both $P$ and $P^*$ cuts $\\Gamma$ orthogonally.',
          keyIdea:
            'The power of $O$ with respect to $\\omega$ equals $OP \\cdot OP^* = R^2$, so the tangent from $O$ to $\\omega$ has exact length $R$—meeting $\\Gamma$ at $90^\\circ$.',
          steps: [
            'By definition of inversion across $\\Gamma$, points $O, P, P^*$ are collinear with $OP \\cdot OP^* = R^2$.',
            'Let $T$ be an intersection point of $\\omega$ and $\\Gamma$, and let $OT$ be the radius of $\\Gamma$ to $T$.',
            'Because $O, P, P^*$ is a secant to $\\omega$, the power of $O$ with respect to $\\omega$ is $OP \\cdot OP^* = R^2 = OT^2$.',
            'By the converse of the tangent-secant theorem, $OT$ is tangent to $\\omega$ at $T$, so $\\angle(\\text{tangent } \\Gamma, \\text{tangent } \\omega) = 90^\\circ$. Thus $\\omega$ belongs to the orthogonal dual pencil.',
          ],
        },
      },
      {
        id: 'steiner-porism',
        code: '2.3',
        sectionId: 'orthogonality-coaxal-pencils',
        labTheoremId: 'steiner-porism-inversion',
        navLabel: 'Steiner & Pappus',
        title: 'Steiner Porism & Concentric Chains',
        subtitle: 'Chain closure depends only on the Möbius-invariant ratio $r_{\\text{out}}/r_{\\text{in}}$.',
        presetMode: 'default',
        olympiadExample: {
          source: 'Ancient / Classic Olympiad Inversion',
          title: 'Pappus Chain Theorem in the Arbelos',
          statement:
            'In an arbelos formed by semicircles on $AB$, $AC$, and $CB$, pack a chain of circles $\\omega_1, \\omega_2, \\dots$ tangent to both the outer semicircle $(AB)$ and the inner semicircle $(AC)$, with $\\omega_1$ tangent to $(CB)$. Prove that the height of the center of $\\omega_n$ above $AB$ equals $n$ times its diameter $d_n$.',
          keyIdea:
            'This is a degenerate Steiner chain (tangent enclosing circles). Invert at $A$ so $(AB)$ and $(AC)$ flatten into two parallel lines!',
          steps: [
            'Invert the figure at $A$ with radius $R = AB$. The circles $(AB)$ and $(AC)$ both pass through $A$, so they map to two parallel vertical lines $\\ell_1, \\ell_2$ perpendicular to $AB$.',
            'Every circle $\\omega_k$ stays tangent to both $\\ell_1$ and $\\ell_2$, so in the inverted plane all $\\omega_k\'$ have the exact same diameter $d$ equal to the strip width.',
            'Moreover, $\\omega_0 = (CB)$ sits inside the strip with center on line $AB$, so the center of $\\omega_n\'$ lies at height $n\\cdot d$ above $AB$.',
            'Because inversion at $A$ maps circle $\\omega_n$ (center distance $h_n$ from $AB$, radius $r_n$) to $\\omega_n\'$ (center distance $h_n\'$ from $AB$, radius $r_n\'$) with the exact same ratio $h_n / r_n = h_n\' / r_n\'$ (both centers lie on homothety rays from $A$), we obtain $h_n = n d_n$ immediately.',
          ],
        },
      },
    ],
  },
  {
    id: 'inversion-reductions-symmetry',
    code: '3',
    navLabel: 'Reflection',
    title: 'Inversion Reductions & Symmetry Lifting',
    subsections: [
      {
        id: 'schwarz-reflection',
        code: '3.1',
        sectionId: 'inversion-reductions-symmetry',
        labTheoremId: 'schwarz-reflection-principle',
        navLabel: 'Schwarz reflection',
        title: 'Reflection Across Clines & Harmonic Pairs',
        subtitle: 'Hermitian polarity unifies circle inversion and Euclidean mirror reflection.',
        presetMode: 'default',
        olympiadExample: {
          source: 'Classic INMO / IMO Shortlist Theorem',
          title: 'Feuerbach’s Theorem via Inversion at Midpoint M',
          statement:
            'Prove that the nine-point circle $\\omega_9$ of $\\triangle ABC$ is tangent to the incircle $\\omega$ and all three excircles $\\omega_A, \\omega_B, \\omega_C$.',
          keyIdea:
            'When $b \\neq c$, invert at the midpoint $M$ of $BC$ with radius $R = \\frac{|b - c|}{2}$: $\\omega$ and $\\omega_A$ stay fixed, $H$ maps to $L = AI \\cap BC$, and $\\omega_9$ (which passes through $M$) maps to a line through $L$ that coincides with the reflection of $BC$ across $AI$. Handle $b = c$ by symmetry, and repeat at the midpoints of $CA$ and $AB$ for $\\omega_B$ and $\\omega_C$.',
          steps: [
            'Let $a = BC, b = CA, c = AB$, $s = \\frac{a+b+c}{2}$, and let $M$ be the midpoint of $BC$. Let $D, D_a$ be the touchpoints of $\\omega$ and $\\omega_A$ on $BC$, $H$ the foot of the altitude from $A$ to $BC$, and $L = AI \\cap BC$.',
            '**Special case $b = c$:** here $D = D_a = H = L = M$. By symmetry across the perpendicular bisector $AM$ of $BC$, the centres of $\\omega, \\omega_A, \\omega_9$ all lie on $AM$ and all three circles pass through $M$ with common tangent $BC$, so $\\omega_9$ is tangent to both $\\omega$ and $\\omega_A$ at $M$.',
            '**General case $b \\neq c$:** since $BD = s - b$ and $BD_a = s - c$, we have $MD = MD_a = \\left|\\frac{a}{2} - (s - b)\\right| = \\frac{|b - c|}{2} > 0$. Invert at $M$ with radius $R = \\frac{|b - c|}{2}$. Because $MD$ and $MD_a$ are tangents to $\\omega$ and $\\omega_A$, the power of $M$ to both circles is $R^2$, so the inversion maps $\\omega$ to itself and $\\omega_A$ to itself.',
            'Assign signed coordinates on line $BC$ with origin $M$, $B = -\\frac{a}{2}$, and $C = \\frac{a}{2}$. Using $BH = c\\cos B = \\frac{a^2 + c^2 - b^2}{2a}$ and the angle bisector theorem $BL = \\frac{ac}{b + c}$, we obtain $x_H = \\frac{c^2 - b^2}{2a}$ and $x_L = \\frac{a(c - b)}{2(b + c)}$. Both coordinates have the same sign as $c - b$ (for acute, right, and obtuse $\\triangle ABC$ alike), so $H$ and $L$ lie on the same ray from $M$, and $MH \\cdot ML = x_H x_L = \\frac{(b - c)^2}{4} = MD^2 = R^2$. Thus $H$ maps to $L$ (and $H \\neq M$ since $b \\neq c$).',
            'Because $\\omega_9$ passes through both $M$ and $H$, its image under inversion at $M$ is a straight line $\\ell_9$ passing through $L$ (**not** through $M$). Moreover, $\\ell_9$ is parallel to the tangent $t_M$ to $\\omega_9$ at $M$ (both are perpendicular to the diameter of $\\omega_9$ through $M$).',
            'Let $N_B, N_C$ be the midpoints of $CA, AB$. Since $M, N_B, N_C \\in \\omega_9$ with $N_B M \\parallel AB$, $N_B N_C \\parallel BC$, and $M N_C \\parallel AC$, the tangent-chord theorem gives (in directed angles mod $180^\\circ$): $\\measuredangle(t_M, BC) = \\measuredangle(t_M, MN_C) + \\measuredangle(MN_C, BC) = \\measuredangle(N_B M, N_B N_C) + \\measuredangle(AC, BC) = \\measuredangle(AB, BC) + \\measuredangle(AC, BC)$. In a triangle with angles $\\alpha, \\beta, \\gamma$ (oriented CCW), this equals $-\\beta + \\gamma = \\gamma - \\beta$.',
            'Let $\\ell$ be the reflection of line $BC$ across the internal angle bisector $AI$. Since $L = AI \\cap BC$ lies on both lines, $\\ell$ passes through $L$. With $BC$ at angle $0^\\circ$, line $AI$ has direction $-90^\\circ + \\frac{\\beta - \\gamma}{2} \\equiv 90^\\circ + \\frac{\\beta - \\gamma}{2} \\pmod{180^\\circ}$, so $\\measuredangle(BC, \\ell) = 2\\measuredangle(BC, AI) \\equiv \\beta - \\gamma \\pmod{180^\\circ}$, i.e., $\\measuredangle(\\ell, BC) = \\gamma - \\beta = \\measuredangle(\\ell_9, BC)$. Thus $\\ell_9$ and $\\ell$ pass through $L$ at the exact same angle to $BC$, so $\\ell_9 = \\ell$.',
            'Because both centres $I$ and $I_A$ lie on $AI$, reflecting across $AI$ preserves $\\omega$ and $\\omega_A$; since $BC$ is tangent to both, its reflection $\\ell = \\ell_9$ is also tangent to both $\\omega$ and $\\omega_A$. Inverting back preserves tangency and fixes $\\omega, \\omega_A$, proving $\\omega_9$ is tangent to both $\\omega$ and $\\omega_A$.',
            '**$B$- and $C$-excircle cases:** repeat the exact same argument at the midpoint $M_B$ of $CA$ with radius $\\frac{|c - a|}{2}$ (handling $c = a$ by symmetry across the perpendicular bisector of $CA$). The incircle $\\omega$ and $B$-excircle $\\omega_B$ touch $CA$ symmetrically about $M_B$ at distance $\\frac{|c - a|}{2}$ (since $CE = AE_b = s - c$ and $AE = CE_b = s - a$), so both stay fixed while $\\omega_9$ maps to the reflection of $CA$ across $BI$ (which passes through $I_B$ and is tangent to $\\omega$ and $\\omega_B$). Likewise, inverting at the midpoint $M_C$ of $AB$ with radius $\\frac{|a - b|}{2}$ (handling $a = b$ by symmetry) fixes $\\omega$ and $\\omega_C$ and proves $\\omega_9$ is tangent to $\\omega_C$.',
          ],
        },
      },
      {
        id: 'commuting-inversions',
        code: '3.2',
        sectionId: 'inversion-reductions-symmetry',
        labTheoremId: 'schwarz-reflection-principle',
        navLabel: 'Commuting inversions',
        title: 'Fixed Circles & Symmetric Pairs',
        subtitle: 'Two inversions commute iff their reference clines intersect orthogonally.',
        presetMode: 'tangent-limit',
        olympiadExample: {
          source: 'Classic Olympiad Reduction',
          title: 'Two Circles Fixed Under a Pair of Inversions',
          statement:
            'Let circles $\\Gamma_1$ and $\\Gamma_2$ intersect orthogonally. Let $P$ be any point and let $P_1 = \\operatorname{Inv}_{\\Gamma_1}(P)$, $P_2 = \\operatorname{Inv}_{\\Gamma_2}(P)$. Prove that $\\operatorname{Inv}_{\\Gamma_2}(P_1) = \\operatorname{Inv}_{\\Gamma_1}(P_2)$ and all four points lie on one circle orthogonal to both $\\Gamma_1, \\Gamma_2$.',
          keyIdea:
            'Invert at one intersection point $X = \\Gamma_1 \\cap \\Gamma_2$ so $\\Gamma_1, \\Gamma_2$ become two perpendicular lines! The statement collapses to ordinary rectangle reflections.',
          steps: [
            'Let $X, Y$ be the intersection points of the orthogonal circles $\\Gamma_1, \\Gamma_2$. Invert the plane centered at $X$.',
            'Since both circles pass through $X$, they become two straight lines $\\ell_1, \\ell_2$ meeting at $Y^*$ at angle $90^\\circ$ (since inversion preserves angle magnitude).',
            'In the inverted plane, $\\operatorname{Inv}_{\\Gamma_1}$ and $\\operatorname{Inv}_{\\Gamma_2}$ become ordinary Euclidean reflections across perpendicular axes $\\ell_1$ and $\\ell_2$.',
            'Reflections across perpendicular axes commute ($r_x r_y = r_y r_x$), sending $(x, y)$ to the four corners of a rectangle centered at $Y^*$, which automatically lie on one circle centered at $Y^*$—orthogonal to both axes!',
          ],
        },
      },
    ],
  },
  {
    id: 'mobius-conjugacy-fixed-points',
    code: '4',
    navLabel: 'Möbius Forms',
    title: 'Möbius Conjugacy, Fixed Points & Canonical Forms',
    subsections: [
      {
        id: 'fixed-point-classes',
        code: '4.1',
        sectionId: 'mobius-conjugacy-fixed-points',
        labTheoremId: 'mobius-normal-forms',
        navLabel: 'Fixed-point classes',
        title: 'Elliptic, Hyperbolic & Loxodromic Maps',
        subtitle: 'Classify every Möbius map via $\\tau(A) = \\operatorname{tr}^2(A)/\\det(A)$ and conjugate to $w \\mapsto \\lambda w$.',
        presetMode: 'default',
        olympiadExample: {
          source: 'Classic Olympiad / Spiral Similarity Lemma',
          title: 'Constructing the Center of a Spiral Similarity',
          statement:
            'Given two directed segments $AB$ and $CD$ in the plane such that $A \\neq B$, $C \\neq D$, and $C - D \\neq A - B$ (i.e. $ABDC$ is not a parallelogram), prove there is a unique spiral similarity (possibly a pure homothety or rotation) mapping $A \\mapsto C$ and $B \\mapsto D$. When $AB$ and $CD$ are not parallel, let $P = AB \\cap CD$ and locate its center $S$.',
          keyIdea:
            'Set $\\lambda = \\frac{D - C}{B - A} \\neq 1$: the unique center is $S = \\frac{C - \\lambda A}{1 - \\lambda}$. When $P = AB \\cap CD$ exists and $\\lambda \\notin \\mathbb{R}$, directed angles give $\\measuredangle(PA, PC) = \\measuredangle(AB, CD) = \\arg\\lambda = \\measuredangle(SA, SC)$, placing $S$ on both $(PAC)$ and $(PBD)$.',
          steps: [
            'In complex numbers, a spiral similarity (including homotheties and rotations) has the form $f(z) = \\lambda z + \\mu$ with $\\lambda \\neq 0$. Requiring $f(A) = C$ and $f(B) = D$ uniquely forces $\\lambda = \\frac{D - C}{B - A}$ and $\\mu = C - \\lambda A$.',
            'Because $C - D \\neq A - B$, we have $\\lambda \\neq 1$, so the fixed-point equation $f(S) = S$ has the unique finite solution $S = \\frac{\\mu}{1 - \\lambda}$, giving $f(z) = \\lambda(z - S) + S$.',
            '**Homothety case ($\\lambda \\in \\mathbb{R} \\setminus \\{1\\}$):** here $AB \\parallel CD$, and $S$ lies on both lines $AC$ and $BD$, so $S = AC \\cap BD$ (if $A, B, C, D$ are collinear, $S$ is the unique point on that line with $\\frac{C - S}{A - S} = \\lambda$).',
            '**Non-parallel case ($\\lambda \\notin \\mathbb{R}$):** let $P = AB \\cap CD$. Since $\\frac{C - S}{A - S} = \\lambda = \\frac{D - S}{B - S}$, we have $\\measuredangle(SA, SC) = \\arg\\lambda \\pmod{180^\\circ}$ and $\\measuredangle(SB, SD) = \\arg\\lambda \\pmod{180^\\circ}$. On the other hand, since $A, B, P$ and $C, D, P$ are collinear, $\\measuredangle(PA, PC) = \\measuredangle(AB, CD) = \\arg\\lambda$ and $\\measuredangle(PB, PD) = \\measuredangle(AB, CD) = \\arg\\lambda$.',
            'Therefore $\\measuredangle(SA, SC) = \\measuredangle(PA, PC)$ and $\\measuredangle(SB, SD) = \\measuredangle(PB, PD)$, so $S$ lies on both $(PAC)$ and $(PBD)$ (generically their second intersection besides $P$; if $S = P$, the two circles are tangent at $P$ or $P$ is itself the center of rotation/spiral similarity).',
          ],
        },
      },
      {
        id: 'parabolic-limit',
        code: '4.2',
        sectionId: 'mobius-conjugacy-fixed-points',
        labTheoremId: 'mobius-normal-forms',
        navLabel: 'Parabolic limit',
        title: 'Coalescing Fixed Points & Tangent Pencils',
        subtitle: 'When $\\tau = 4$, both fixed points merge into $w \\mapsto w + 1$.',
        presetMode: 'parabolic',
        olympiadExample: {
          source: 'Classic Olympiad Tangency Technique',
          title: 'Parallel-Strip Reduction for Mutually Tangent Circles',
          statement:
            'Circles $\\omega_1$ and $\\omega_2$ are internally tangent at $T$. Suppose a sequence of circles $\\gamma_0, \\gamma_1, \\gamma_2, \\dots$ each lie between $\\omega_1$ and $\\omega_2$, tangent to both, with $\\gamma_{k}$ tangent to $\\gamma_{k+1}$. Prove that the tangency points between $\\gamma_k$ and $\\omega_1$ satisfy a parabolic Möbius recurrence.',
          keyIdea:
            'Invert at the single coalesced contact point $T$: $\\omega_1, \\omega_2$ become parallel lines, and stepping from $\\gamma_k$ to $\\gamma_{k+1}$ is literally the translation $w \\mapsto w + d$.',
          steps: [
            'Apply an inversion centered at $T$. Because $\\omega_1$ and $\\omega_2$ are tangent at $T$, they map to two parallel lines $\\ell_1$ and $\\ell_2$ separated by distance $d$.',
            'Every circle $\\gamma_k$ tangent to both $\\omega_1$ and $\\omega_2$ maps to a circle $\\gamma_k\'$ of constant diameter $d$ trapped in the parallel strip.',
            'Since $\\gamma_k\'$ and $\\gamma_{k+1}\'$ are externally tangent to each other, moving from one circle to the next is a pure Euclidean translation $T(w) = w + d$.',
            'Conjugating the translation $w \\mapsto w + d$ back by the inversion gives a parabolic Möbius map with unique fixed point $T$ and $\\tau = 4$!',
          ],
        },
      },
    ],
  },
  {
    id: 'olympiad-configuration-engines',
    code: '5',
    navLabel: 'Olympiad Engines',
    title: 'Olympiad Configuration Engines',
    subsections: [
      {
        id: 'miquel-bundle',
        code: '5.1',
        sectionId: 'olympiad-configuration-engines',
        labTheoremId: 'miquel-bundle-lift',
        navLabel: 'Miquel 6-circle lift',
        title: 'Miquel’s Six-Circle Theorem on $\\mathbb{S}^2$',
        subtitle: 'Lift planar circles into flat cutting planes $\\Pi_i : n_i \\cdot X + d_i = 0$ in $\\mathbb{R}^3$.',
        presetMode: 'default',
        olympiadExample: {
          source: 'Classic Olympiad / Bundle Theorem',
          title: 'Miquel’s Six-Circle Theorem (Cube Graph $Q_3$)',
          statement:
            'Four distinct points $A, B, C, D$ lie on a circle (or line) $\\omega_1$. Four circles $\\Gamma_1, \\Gamma_2, \\Gamma_3, \\Gamma_4$ pass through $(A,B)$, $(B,C)$, $(C,D)$, and $(D,A)$ respectively. Let $A\'$ be the second intersection of $\\Gamma_4, \\Gamma_1$; $B\'$ of $\\Gamma_1, \\Gamma_2$; $C\'$ of $\\Gamma_2, \\Gamma_3$; and $D\'$ of $\\Gamma_3, \\Gamma_4$. Prove that $A\', B\', C\', D\'$ lie on a single circle (or line) $\\omega_2$.',
          keyIdea:
            'Invert at $A$ so $\\omega_1, \\Gamma_1, \\Gamma_4$ straighten into three lines; then a five-line directed-angle chase across $\\Gamma_2^*$ and $\\Gamma_3^*$ proves $A\'^*, B\'^*, C\'^*, D\'^*$ are concyclic (or collinear).',
          steps: [
            'If any two of $A\', B\', C\', D\'$ coincide, there are at most three distinct points, which trivially share a circle or line. Otherwise assume they are distinct, and first assume none of them equals $A$ (if, say, $A\' = A$ because $\\Gamma_1$ and $\\Gamma_4$ are tangent at $A$, swap $A$ with another base point—or handle directly using the un-inverted angle chase below).',
            'Invert the plane centered at $A$. Because $\\omega_1, \\Gamma_1, \\Gamma_4$ all pass through $A$, their images $\\omega_1^*, \\Gamma_1^*, \\Gamma_4^*$ are straight lines: $B^*, C^*, D^*$ are collinear on $\\omega_1^*$; $A\'^*, B\'^*, B^*$ are collinear on $\\Gamma_1^*$; and $A\'^*, D\'^*, D^*$ are collinear on $\\Gamma_4^*$.',
            'Meanwhile, $\\Gamma_2^*$ passes through $B^*, C^*, B\'^*, C\'^*$, and $\\Gamma_3^*$ passes through $C^*, D^*, C\'^*, D\'^*$ (each is a circle, or a straight line if the original circle happened to pass through $A$—both cases satisfy the same directed-angle identities mod $180^\\circ$).',
            'Write out the full directed-angle chase mod $180^\\circ$: $\\measuredangle(A\'^*B\'^*, B\'^*C\'^*) = \\measuredangle(B^*B\'^*, B\'^*C\'^*)$ (since $A\'^*, B\'^*, B^* \\in \\Gamma_1^*$) $= \\measuredangle(B^*C^*, C^*C\'^*)$ (since $B^*, C^*, B\'^*, C\'^* \\in \\Gamma_2^*$) $= \\measuredangle(D^*C^*, C^*C\'^*)$ (since $B^*, C^*, D^* \\in \\omega_1^*$) $= \\measuredangle(D^*D\'^*, D\'^*C\'^*)$ (since $C^*, D^*, C\'^*, D\'^* \\in \\Gamma_3^*$) $= \\measuredangle(A\'^*D\'^*, D\'^*C\'^*)$ (since $A\'^*, D\'^*, D^* \\in \\Gamma_4^*$).',
            'By the converse of inscribed directed angles, $A\'^*, B\'^*, C\'^*, D\'^*$ lie on one circle or line. (If $\\Gamma_1$ is tangent to $\\Gamma_2$ at $B$, then $B\' = B$ and $B^*B\'^*$ is replaced by the tangent $\\Gamma_1^*$ to $\\Gamma_2^*$ at $B^*$; the tangent-chord theorem gives the exact same step. The same holds for tangency at $C$ or $D$.) Inverting back across $A$ maps this cline to a single circle or line $\\omega_2$ containing $A\', B\', C\', D\'$.',
          ],
        },
      },
      {
        id: 'complete-quadrilateral',
        code: '5.2',
        sectionId: 'olympiad-configuration-engines',
        labTheoremId: 'miquel-bundle-lift',
        navLabel: 'Complete quadrilateral',
        title: 'Miquel Point of a Complete Quadrilateral',
        subtitle: 'Four lines create four triangles whose circumcircles all concur at one forced point $M$.',
        presetMode: 'quadrilateral',
        olympiadExample: {
          source: 'IMO Shortlist / Classic Miquel Theorem',
          title: 'Four Circumcircles Concur at the Miquel Point',
          statement:
            'Four lines in general position (no two parallel, no three concurrent) form a complete quadrilateral with vertices $A, B, C, D$ and opposite intersections $E = AB \\cap CD$ and $F = AD \\cap BC$. The four resulting triangles are $\\triangle ADE$, $\\triangle ABF$, $\\triangle BCE$, and $\\triangle CDF$. Prove that their circumcircles all concur at a single point $M$ (the Miquel point), and that $M$ together with the four circumcentres $O_1, O_2, O_3, O_4$ are concyclic.',
          keyIdea:
            'Let $M \\neq A$ be the second intersection of $(ADE)$ and $(ABF)$. Chase directed angles mod $180^\\circ$ to put $M$ on $(BCE)$ and $(CDF)$, then use $\\measuredangle(OM, MX) = \\measuredangle(YM, YX) + 90^\\circ$ to prove $O_1, O_2, O_3, O_4, M$ share a circle.',
          steps: [
            'The four lines are $ABE$, $ADF$, $BCF$, and $CDE$. Omitting one line at a time gives the four non-degenerate triangles $\\triangle ADE$, $\\triangle ABF$, $\\triangle BCE$, and $\\triangle CDF$. Let $O_1, O_2, O_3, O_4$ be their respective circumcentres.',
            'Let $M$ be the second intersection of $(ADE)$ and $(ABF)$ besides $A$. Notice $(ADE)$ and $(ABF)$ cannot be tangent at $A$: a common tangent $t$ would give $\\measuredangle(AB, ED) = \\measuredangle(AE, ED) = \\measuredangle(t, AD) = \\measuredangle(t, AF) = \\measuredangle(AB, BF)$, forcing $CD \\parallel BC$, a contradiction. Also $M \\notin \\{A, B, C, D, E, F\\}$ because each line meets a circle in at most two points (for instance, line $AB$ meets $(ABF)$ only at $A, B$, so $M \\neq E$; line $DE$ meets $(ADE)$ only at $D, E$, so $M \\neq C$; similarly $M \\neq B, D, F$).',
            '**Show $M \\in (BCE)$:** using $(M, A, B, F)$ and $(M, A, D, E)$ with directed angles mod $180^\\circ$, $\\measuredangle(BM, ME) = \\measuredangle(BM, MA) + \\measuredangle(MA, ME) = \\measuredangle(BF, FA) + \\measuredangle(DA, DE) = \\measuredangle(BC, AD) + \\measuredangle(AD, CE) = \\measuredangle(BC, CE)$ (using collinearities $B,C,F$; $A,D,F$; and $C,D,E$). Since $M \\notin \\{B, C, E\\}$ and $B, C, E$ are non-collinear, $M \\in (BCE)$.',
            '**Show $M \\in (CDF)$:** similarly, $\\measuredangle(DM, MF) = \\measuredangle(DM, MA) + \\measuredangle(MA, MF) = \\measuredangle(DE, EA) + \\measuredangle(BA, BF) = \\measuredangle(CD, AB) + \\measuredangle(AB, CF) = \\measuredangle(CD, CF) = \\measuredangle(DC, CF)$ (using collinearities $C,D,E$; $A,B,E$; and $B,C,F$). Since $M \\notin \\{C, D, F\\}$ and $C, D, F$ are non-collinear, $M \\in (CDF)$. Thus all four circumcircles concur at $M$.',
            '**Bonus proof that $O_1, O_2, O_3, O_4, M$ are concyclic:** for any circle with centre $O$ and distinct points $M, X, Y$ on it, the inscribed/central angle relation gives $\\measuredangle(OM, MX) = \\measuredangle(YM, YX) + 90^\\circ$ mod $180^\\circ$. Applying this to $(ADE)$ (with $Y = E, X = A$) and $(BCE)$ (with $Y = E, X = B$) gives $\\measuredangle(O_1 M, O_3 M) = \\measuredangle(O_1 M, MA) + \\measuredangle(MA, MB) + \\measuredangle(MB, O_3 M) = (\\measuredangle(EM, EA) + 90^\\circ) + \\measuredangle(MA, MB) - (\\measuredangle(EM, EB) + 90^\\circ) = \\measuredangle(EB, EA) + \\measuredangle(MA, MB) = \\measuredangle(MA, MB)$ (since $A, B, E$ are collinear). Because $O_1 O_2 \\perp MA$ and $O_2 O_3 \\perp MB$, we also have $\\measuredangle(O_1 O_2, O_2 O_3) = \\measuredangle(MA, MB) = \\measuredangle(O_1 M, O_3 M)$, so $O_1, O_2, O_3, M$ are concyclic (and $O_1, O_2, O_3$ cannot be collinear since $M \\notin AB$).',
            'Repeating with $(ADE)$ (with $Y = D, X = A$) and $(CDF)$ (with $Y = D, X = F$) yields $\\measuredangle(O_1 M, O_4 M) = \\measuredangle(DF, DA) + \\measuredangle(MA, MF) = \\measuredangle(MA, MF) = \\measuredangle(O_1 O_2, O_2 O_4)$ (since $A, D, F$ are collinear, $O_1 O_2 \\perp MA$, and $O_2 O_4 \\perp MF$). Since $O_1 \\neq O_2$ and $M \\notin \\{O_1, O_2\\}$, the unique circle $(O_1 O_2 M)$ contains both $O_3$ and $O_4$—so $O_1, O_2, O_3, O_4, M$ all lie on one circle (the Miquel circle).',
          ],
        },
      },
    ],
  },
];

export const ALL_SUBSECTIONS: SubsectionDefinition[] = MAJOR_SECTIONS.flatMap(
  (s) => s.subsections,
);

export function findSubsectionById(id: string): SubsectionDefinition {
  return ALL_SUBSECTIONS.find((sub) => sub.id === id) ?? ALL_SUBSECTIONS[0];
}
