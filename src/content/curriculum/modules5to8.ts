import type { CurriculumModule } from './types';

export const MODULES_5_TO_8: CurriculumModule[] = [
  {
    id: 'choosing-centre',
    stage: 'toolkit',
    order: '5',
    navLabel: 'Choosing a centre',
    title: 'Choosing an inversion centre',
    summary:
      'Turn crowded tangency and concurrency diagrams into straight lines and parallel pairs by picking the highest-incidence point as $O$.',
    goals: [
      'Spot the best inversion centre by counting circles passing through each point.',
      'Apply the Feuerbach midpoint inversion with radius $|b - c|/2$.',
      'Recognize when choosing a tangent point flattens two circles into parallel lines.',
    ],
    prerequisites: [
      'Module 2 (Power & radical axes)',
      'Module 3 (Inversion basics)',
      'Module 4 (Homothety & spiral similarity)',
    ],
    lesson: [
      {
        heading: 'The golden rule of choosing $O$',
        body: [
          'Every circle passing through $O$ disappears into a straight line. Score each candidate point by how many circles pass through it, and secondarily by how many tangencies or lines meet there.',
          'If two circles are tangent at $T$, inverting at $T$ sends them to two parallel lines. If three circles concur at $P$, inverting at $P$ turns all three into a triangle of lines.',
        ],
      },
      {
        heading: 'Fixing circles with the right radius',
        body: [
          'The centre $O$ simplifies the shapes; the radius $R$ fixes your chosen circles in place. Setting $R = \\sqrt{\\operatorname{Pow}(O, \\omega)}$ fixes $\\omega$ setwise.',
          'In Feuerbach’s theorem, inverting at the midpoint $M$ of $BC$ with radius $R = |b - c|/2 = MD = ME$ fixes both the incircle and the $A$-excircle simultaneously.',
        ],
      },
    ],
    linkedLabId: 'lab-inversion-choice',
    linkedLabLabel: 'Open Guided Lab 2: Inversion centre & radius',
    workedExample: {
      title: 'Feuerbach’s theorem (incircle & all three excircles)',
      statement:
        'In any triangle $\\triangle ABC$ with side lengths $a = BC$, $b = CA$, $c = AB$, prove that the nine-point circle $\\omega_9$ is tangent to the incircle $\\omega$ and all three excircles $\\omega_A, \\omega_B, \\omega_C$.',
      steps: [
        'Let $M$ be the midpoint of $BC$, $H_0$ the foot of the altitude from $A$ to $BC$, $D, E$ the touchpoints of $\\omega, \\omega_A$ on $BC$, and $L = AI \\cap BC$. Also let $s = \\frac{a+b+c}{2}$.',
        '**Special case $b = c$:** here $D = E = H_0 = L = M$. By symmetry across the perpendicular bisector $AM$ of $BC$, the centres of $\\omega, \\omega_A, \\omega_9$ all lie on $AM$ and all three circles pass through $M$ with common tangent $BC$, so $\\omega_9$ is tangent to both $\\omega$ and $\\omega_A$ at $M$.',
        '**General case $b \\neq c$:** since $BD = s - b$ and $BD_a = BE = s - c$, we have $MD = ME = \\left|\\frac{a}{2} - (s - b)\\right| = \\frac{|b - c|}{2} > 0$. Invert in $\\Gamma(M, R)$ with $R = \\frac{|b - c|}{2}$. Because $MD, ME$ are tangents from $M$ to $\\omega, \\omega_A$, the power of $M$ to both circles is $R^2$, so inversion fixes both $\\omega$ and $\\omega_A$.',
        'Place signed coordinates on line $BC$ with origin $M$, $B = -\\frac{a}{2}$, and $C = \\frac{a}{2}$. From $BH_0 = c\\cos B = \\frac{a^2 + c^2 - b^2}{2a}$ and the angle bisector theorem $BL = \\frac{ac}{b + c}$, we obtain $x_{H_0} = \\frac{c^2 - b^2}{2a}$ and $x_L = \\frac{a(c - b)}{2(b + c)}$. Both share the sign of $c - b$ (for acute, right, and obtuse triangles alike), and $MH_0 \\cdot ML = x_{H_0} x_L = \\frac{(b - c)^2}{4} = MD^2 = R^2$. Thus $H_0 \\mapsto L$ (and $H_0 \\neq M$ since $b \\neq c$).',
        'Since $\\omega_9$ passes through both $M$ and $H_0$, its image under inversion at $M$ is a straight line $\\ell_9$ through $L$ (**not** through $M$), parallel to the tangent $t_M$ to $\\omega_9$ at $M$.',
        'Let $N_B, N_C$ be the midpoints of $CA, AB$. Since $M, N_B, N_C \\in \\omega_9$ with $N_B M \\parallel AB$, $N_B N_C \\parallel BC$, and $M N_C \\parallel AC$, the tangent-chord theorem gives (in directed angles mod $180^\\circ$): $\\measuredangle(t_M, BC) = \\measuredangle(t_M, MN_C) + \\measuredangle(MN_C, BC) = \\measuredangle(N_B M, N_B N_C) + \\measuredangle(AC, BC) = \\measuredangle(AB, BC) + \\measuredangle(AC, BC) = \\gamma - \\beta$ (for a CCW triangle with angles $\\alpha, \\beta, \\gamma$).',
        'Let $\\ell$ be the reflection of line $BC$ across the internal angle bisector $AI$. Then $L \\in \\ell$, and $\\measuredangle(BC, \\ell) = 2\\measuredangle(BC, AI) \\equiv \\beta - \\gamma \\pmod{180^\\circ}$, so $\\measuredangle(\\ell, BC) = \\gamma - \\beta = \\measuredangle(\\ell_9, BC)$. Thus $\\ell_9 = \\ell$.',
        'Since both $I$ and $I_A$ lie on $AI$, reflecting across $AI$ preserves $\\omega$ and $\\omega_A$. Because $BC$ is tangent to both, its reflection $\\ell = \\ell_9$ is also tangent to both $\\omega$ and $\\omega_A$. Inverting back preserves tangency and fixes $\\omega, \\omega_A$, proving $\\omega_9$ is tangent to both $\\omega$ and $\\omega_A$.',
        '**$B$- and $C$-excircle cases:** repeat the exact same argument at the midpoint $M_B$ of $CA$ with radius $\\frac{|c - a|}{2}$ (handling $c = a$ by symmetry) to fix $\\omega, \\omega_B$ and prove $\\omega_9$ is tangent to $\\omega_B$, and at the midpoint $M_C$ of $AB$ with radius $\\frac{|a - b|}{2}$ (handling $a = b$ by symmetry) to prove $\\omega_9$ is tangent to $\\omega_C$.',
      ],
    },
    problems: [
      {
        id: 'cc-1',
        title: 'Right angle at the tangency point',
        difficulty: 'Easy',
        statement:
          'Circles $\\omega_1$ and $\\omega_2$ lie on the same side of a line $\\ell$, are tangent to $\\ell$ at distinct points $A$ and $B$, and are externally tangent to each other at $T$. Prove that $\\angle ATB = 90^\\circ$.',
        hints: [
          'Invert in a circle centred at the tangency point $T$.',
          'Track the images of $\\omega_1$, $\\omega_2$, and $\\ell$.',
          'Show that $A\'B\'$ is a diameter of the circle $\\ell\'$ passing through $T$.',
        ],
        solution: [
          'Invert in a circle centred at $T$. Since $\\omega_1$ and $\\omega_2$ are tangent at $T$, their images $\\ell_1$ and $\\ell_2$ are two parallel lines not passing through $T$.',
          'Line $\\ell$ does not pass through $T$ and is tangent to both $\\omega_1$ and $\\omega_2$, so it maps to a circle $\\ell\'$ passing through $T$ and tangent to both $\\ell_1$ and $\\ell_2$ at $A\'$ and $B\'$.',
          'Two parallel tangents to a circle touch it at opposite ends of a diameter, so $A\'B\'$ is a diameter of $\\ell\'$. Because $T \\in \\ell\'$, Thales’ theorem gives $\\angle A\'TB\' = 90^\\circ$. Since inversion fixes rays through $T$, $\\angle ATB = 90^\\circ$.',
        ],
      },
      {
        id: 'cc-2',
        title: 'Rectangle of touchpoints after inversion',
        difficulty: 'Easy',
        statement:
          'Circles $\\omega_1$ and $\\omega_2$ are externally tangent at $T$. Two distinct circles $\\gamma_1$ and $\\gamma_2$ are each tangent to $\\omega_1$ and $\\omega_2$ at $A_1, B_1$ and $A_2, B_2$ respectively (none of $A_1, B_1, A_2, B_2$ equal to $T$). Prove that $A_1, B_1, A_2, B_2$ are concyclic.',
        hints: [
          'Invert at $T$ so $\\omega_1$ and $\\omega_2$ become two parallel lines $\\ell_1$ and $\\ell_2$.',
          'Describe the images $\\gamma_1\'$ and $\\gamma_2\'$ trapped between $\\ell_1$ and $\\ell_2$.',
          'Show that $A_1\'B_1\'B_2\'A_2\'$ is a rectangle, hence cyclic.',
        ],
        solution: [
          'Invert in a circle centred at $T$. Circles $\\omega_1$ and $\\omega_2$ map to two parallel lines $\\ell_1$ and $\\ell_2$.',
          'Neither $\\gamma_1$ nor $\\gamma_2$ passes through $T$, so their images $\\gamma_1\'$ and $\\gamma_2\'$ are two circles squeezed between $\\ell_1$ and $\\ell_2$ and tangent to both.',
          'The segments $A_1\'B_1\'$ and $A_2\'B_2\'$ are both perpendicular to $\\ell_1$ and $\\ell_2$ with length equal to the gap between them, so $A_1\'B_1\'B_2\'A_2\'$ is a rectangle and therefore cyclic.',
          'Inverting back sends that circle to a circle through $A_1, B_1, A_2, B_2$ (or a line if the rectangle’s circumcircle happens to pass through $T$).',
        ],
      },
      {
        id: 'cc-3',
        title: 'Closed chain of four tangent circles',
        difficulty: 'Medium',
        statement:
          'Four circles $\\omega_1, \\omega_2, \\omega_3, \\omega_4$ are tangent cyclically: $\\omega_1$ touches $\\omega_2$ at $A$, $\\omega_2$ touches $\\omega_3$ at $B$, $\\omega_3$ touches $\\omega_4$ at $C$, and $\\omega_4$ touches $\\omega_1$ at $D$ (all four points distinct, all external tangencies). Prove that $A, B, C, D$ are concyclic or collinear.',
        hints: [
          'Invert at $A$ so $\\omega_1$ and $\\omega_2$ become parallel lines $\\ell_1$ and $\\ell_2$.',
          'Use the homothety centred at $C\'$ sending $\\omega_3\'$ onto $\\omega_4\'$.',
          'Show that the touchpoints $B\', C\', D\'$ are collinear, then invert back across $A$.',
        ],
        solution: [
          'Invert in a circle centred at $A$. Since $\\omega_1$ and $\\omega_2$ are externally tangent at $A$, they map to two parallel lines $\\ell_1$ and $\\ell_2$ with $A$ in the strip between them.',
          'If neither $\\omega_3$ nor $\\omega_4$ passes through $A$, they map to circles $\\omega_3\'$ (tangent to $\\ell_2$ at $B\'$) and $\\omega_4\'$ (tangent to $\\ell_1$ at $D\'$), tangent to each other at $C\'$.',
          'Because $\\omega_1, \\omega_2, \\omega_3, \\omega_4$ are externally tangent, $\\omega_3\'$ and $\\omega_4\'$ lie on opposite sides of the strip’s boundary lines (in fact, inside the strip since $A$ lies outside all four interiors) and touch externally at $C\'$.',
          'The negative homothety centred at $C\'$ mapping $\\omega_3\'$ to $\\omega_4\'$ sends the tangent line $\\ell_2$ (on the outer side of $\\omega_3\'$) to the parallel tangent line on the opposite side of $\\omega_4\'$—namely $\\ell_1$! Hence it maps $B\'$ to $D\'$, so $B\', C\', D\'$ are collinear.',
          'Inverting back across $A$ maps line $B\'C\'D\'$ to a circle through $A, B, C, D$ (or a line if $A$ lies on $B\'C\'D\'$).',
        ],
      },
      {
        id: 'cc-4',
        title: 'Fixed point of perpendicular chords at a tangency',
        difficulty: 'Medium',
        statement:
          'Two circles $\\omega_1(O_1, r_1)$ and $\\omega_2(O_2, r_2)$ are externally tangent at $T$. Variable points $A \\in \\omega_1$ and $B \\in \\omega_2$ (distinct from $T$) satisfy $\\angle ATB = 90^\\circ$. Prove that line $AB$ passes through a fixed point on line $O_1O_2$ when $r_1 \\neq r_2$ (the external homothety centre of $\\omega_1, \\omega_2$), and is always parallel to $O_1O_2$ when $r_1 = r_2$.',
        hints: [
          'Invert in a circle centred at $T$ with radius $1$ so $\\omega_1$ and $\\omega_2$ become two parallel lines $\\ell_1$ and $\\ell_2$.',
          'Set up coordinates with $T = (0, 0)$ and $\\ell_1 : x = -a$, $\\ell_2 : x = b$, where $a = \\frac{1}{2r_1}$ and $b = \\frac{1}{2r_2}$. Use $\\angle A\'TB\' = 90^\\circ$ to relate the $y$-coordinates $s, t$ of $A\', B\'$.',
          'Find where circle $(TA\'B\')$ (with diameter $A\'B\'$) meets the $x$-axis again, then invert back across $T$.',
        ],
        solution: [
          'Place coordinates with $T = (0, 0)$, $O_1 = (-r_1, 0)$, and $O_2 = (r_2, 0)$, and invert in the unit circle centred at $T$.',
          'Then $\\omega_1$ maps to line $\\ell_1 : x = -a$ with $a = \\frac{1}{2r_1}$, and $\\omega_2$ maps to $\\ell_2 : x = b$ with $b = \\frac{1}{2r_2}$. Let $A\' = (-a, s)$ and $B\' = (b, t)$ be the images of $A, B$.',
          'Because inversion preserves rays through $T$, $\\angle A\'TB\' = 90^\\circ$, so $\\overrightarrow{TA\'} \\cdot \\overrightarrow{TB\'} = -ab + st = 0$, giving $st = ab > 0$ (in particular, $s, t \\neq 0$, so $AB$ never coincides with $O_1O_2$).',
          'Line $AB$ maps to the circle $(TA\'B\')$, which has diameter $A\'B\'$ and equation $(x + a)(x - b) + (y - s)(y - t) = 0$. Setting $y = 0$ gives $x^2 + (a - b)x + (st - ab) = x(x + a - b) = 0$.',
          'When $r_1 \\neq r_2$, circle $(TA\'B\')$ always meets the $x$-axis again at the fixed point $Q\' = (b - a, 0) \\neq T$. Inverting back shows line $AB$ always passes through $Q = \\left(\\frac{1}{b - a}, 0\\right) = \\left(\\frac{2r_1 r_2}{r_1 - r_2}, 0\\right)$, which satisfies $\\frac{QO_1}{QO_2} = \\frac{r_1}{r_2}$ and is the external homothety centre of $\\omega_1, \\omega_2$.',
          'When $r_1 = r_2$, we have $a = b$, so $(TA\'B\')$ is tangent to the $x$-axis at $T$ (since setting $x = 0$ gives $y^2 - (s+t)y = 0$ and the derivative at $(0,0)$ is horizontal). Inverting back sends $(TA\'B\')$ to a line $AB$ parallel to $O_1O_2$.',
        ],
      },
      {
        id: 'cc-5',
        title: 'Steiner’s porism',
        difficulty: 'Hard',
        statement:
          'Two circles $\\omega_{\\text{in}}$ and $\\omega_{\\text{out}}$ lie one strictly inside the other. Suppose there exists a closed ring of $n$ circles each tangent to both $\\omega_{\\text{in}}, \\omega_{\\text{out}}$ and its two neighbours. Prove that starting from any point on $\\omega_{\\text{out}}$, a similar closed ring of $n$ circles exists.',
        hints: [
          'Find an inversion centre $O$ that sends $\\omega_{\\text{in}}$ and $\\omega_{\\text{out}}$ to concentric circles.',
          'Use the limiting points $L_1, L_2$ of the hyperbolic coaxal pencil defined by $\\omega_{\\text{in}}$ and $\\omega_{\\text{out}}$.',
          'Rotate the concentric ring freely and invert back.',
        ],
        solution: [
          'Because $\\omega_{\\text{in}}$ lies strictly inside $\\omega_{\\text{out}}$, they belong to a non-intersecting (hyperbolic) coaxal pencil with two real limiting points $L_1, L_2$ (one inside $\\omega_{\\text{in}}$, one outside $\\omega_{\\text{out}}$).',
          'Invert in a circle centred at $L_1$. Every circle through $L_1$ and $L_2$ (the orthogonal elliptic pencil) maps to a straight line through $L_2\'$. Since $\\omega_{\\text{in}}$ and $\\omega_{\\text{out}}$ are orthogonal to all of those circles, their images $\\omega_{\\text{in}}\'$ and $\\omega_{\\text{out}}\'$ are orthogonal to every line through $L_2\'$—so they are concentric circles centred at $L_2\'$.',
          'In the concentric annulus, all $n$ chain circles are congruent and spaced by angle $2\\pi/n$ around $L_2\'$.',
          'Rotating this chain around $L_2\'$ places the starting circle at any desired point on $\\omega_{\\text{out}}\'$, and inverting back preserves all tangencies.',
        ],
      },
      {
        id: 'cc-6',
        title: 'Flattening an orthogonality condition',
        difficulty: 'Hard',
        statement:
          'Two circles $\\Gamma$ and $\\omega$ intersect at distinct points $P$ and $Q$. Choose any point $A \\in \\omega$ not on $\\Gamma$, and invert in a circle centred at $A$. Prove that $\\Gamma \\perp \\omega$ if and only if line $\\omega\'$ passes through the centre of circle $\\Gamma\'$.',
        hints: [
          'Since $A \\in \\omega$ and $A \\notin \\Gamma$, identify the shapes of $\\omega\'$ and $\\Gamma\'$.',
          'Use conformality of inversion at $P\'$ and $Q\'$.',
          'When does a straight line meet a circle at right angles?',
        ],
        solution: [
          'Because $A \\in \\omega$, the image $\\omega\'$ is a straight line passing through $P\'$ and $Q\'$.',
          'Because $A \\notin \\Gamma$, the image $\\Gamma\'$ is a circle passing through $P\'$ and $Q\'$.',
          'Because inversion preserves angle magnitudes at finite intersections away from $A$, we have $\\Gamma \\perp \\omega \\iff \\Gamma\' \\perp \\omega\'$.',
          'A straight line meets a circle orthogonally if and only if it passes through the circle’s centre.',
        ],
      },
    ],
    goDeeper: {
      heading: 'Go deeper: Schwarz reflection & Steiner porism',
      summary:
        'Choosing the limiting point of a non-intersecting coaxal pencil turns nested circles into concentric rings via $\\mathrm{PGL}_2(\\mathbb{C})$.',
      links: [
        {
          label: 'Section 3.1: Feuerbach & Steiner',
          description: 'Drag the eccentric gap and snap the exact 6-circle closure.',
          target: { kind: 'subsection', subsectionId: 'steiner-porism' },
        },
        {
          label: 'Section 3.2: Schwarz Reflection',
          description: 'Explore nested and commuting inversions across clines.',
          target: { kind: 'subsection', subsectionId: 'schwarz-reflection' },
        },
      ],
    },
  },
  {
    id: 'sqrt-bc-inversion',
    stage: 'toolkit',
    order: '7',
    navLabel: '√bc inversion',
    title: '$\\sqrt{bc}$ inversion',
    summary:
      'Combine inversion at $A$ with radius $\\sqrt{bc}$ and reflection across the angle bisector $AI$ to swap $B \\leftrightarrow C$, $I \\leftrightarrow I_A$, and $BC \\leftrightarrow (ABC)$.',
    goals: [
      'Recall the exact map $\\Psi = \\operatorname{Ref}_{AI} \\circ \\operatorname{Inv}(A, \\sqrt{bc})$.',
      'Track where $B, C, I, I_A, BC, (ABC)$, the incircle, and the $A$-excircle go.',
      'Solve triangle olympiad problems involving mixtilinear incircles, symmedians, and $I$-$I_A$ pairs.',
    ],
    prerequisites: [
      'Module 3 (Inversion basics)',
      'Module 4 (Homothety & spiral similarity)',
      'Module 5 (Choosing a centre)',
    ],
    lesson: [
      {
        heading: 'Why reflect after inverting?',
        body: [
          'Inverting at $A$ with radius $\\sqrt{bc}$ sends $B$ to a point on ray $AB$ at distance $bc/c = b = AC$. Composing with reflection across the internal angle bisector $AI$ turns ray $AB$ onto ray $AC$, so $B$ lands directly on $C$.',
          'Define $\\Psi = \\operatorname{Ref}_{AI} \\circ \\operatorname{Inv}(A, \\sqrt{bc})$. Because $\\Psi$ composes two orientation-reversing maps, it is an orientation-preserving involution ($\\Psi^2 = \\mathrm{id}$) that still sends clines to clines and preserves angles.',
        ],
      },
      {
        heading: 'Dictionary of $\\Psi$',
        body: [
          '$B \\leftrightarrow C$, $I \\leftrightarrow I_A$, line $BC \\leftrightarrow (ABC)$, and rays through $A$ reflect across $AI$ (so medians swap with symmedians, and altitudes swap with lines through $O$).',
          'Careful with the incircle $\\omega$: since $\\omega$ is tangent to $AB, AC, BC$, its image $\\Psi(\\omega)$ is tangent to $AB, AC,$ and $(ABC)$—it is the $A$-mixtilinear excircle, not $\\omega_A$. Meanwhile, $\\Psi(\\omega_A)$ is the $A$-mixtilinear incircle.',
        ],
      },
    ],
    linkedLabId: 'lab-sqrt-bc',
    linkedLabLabel: 'Open Guided Lab 5: √bc inversion',
    workedExample: {
      title: 'The $I$-$I_A$ power formula ($AI \\cdot AI_A = bc$)',
      statement:
        'In any triangle $\\triangle ABC$ with incenter $I$, $A$-excenter $I_A$, and $b = AC, c = AB$, prove that $AI \\cdot AI_A = bc$ and hence $\\Psi(I) = I_A$.',
      steps: [
        'Because internal and external angle bisectors are perpendicular, $\\angle IBI_A = \\angle ICI_A = 90^\\circ$, so $I, B, I_A, C$ lie on the circle with diameter $II_A$.',
        'In $\\triangle AIB$ and $\\triangle ACI_A$, we have $\\angle IAB = \\angle CAI_A = A/2$.',
        'In cyclic quad $IBI_AC$, angles $\\angle CI_AI$ and $\\angle CBI$ subtend the same arc $CI$, so $\\angle CI_AA = \\angle CI_AI = \\angle CBI = B/2 = \\angle IBA$.',
        'Hence $\\triangle AIB \\sim \\triangle ACI_A$, giving $AI/AB = AC/AI_A$, i.e. $AI \\cdot AI_A = bc$. Since both $I$ and $I_A$ lie on ray $AI$, $\\Psi(I) = I_A$ and $\\Psi(I_A) = I$.',
      ],
    },
    problems: [
      {
        id: 'sb-1',
        title: 'Median and symmedian duality',
        difficulty: 'Easy',
        statement:
          'In $\\triangle ABC$, let $M$ be the midpoint of $BC$, and let $X$ be the second intersection of the $A$-symmedian (the reflection of $AM$ across $AI$) with $(ABC)$. Prove that $\\Psi(M) = X$.',
        hints: [
          'Find the image of line $BC$ under $\\Psi$.',
          'Find the image of ray $AM$ under $\\Psi$.',
          'Intersect the two image objects and exclude $A$.',
        ],
        solution: [
          'Since $M \\in BC$ and $M$ is finite, $\\Psi(M)$ lies on $\\Psi(BC) = (ABC)$ and is distinct from $A$.',
          'Since inversion fixes rays through $A$ and reflection across $AI$ sends ray $AM$ to the $A$-symmedian, $\\Psi(M)$ lies on the $A$-symmedian.',
          'Therefore $\\Psi(M) = X$.',
        ],
      },
      {
        id: 'sb-2',
        title: 'Altitude swaps with the circumdiameter',
        difficulty: 'Easy',
        statement:
          'In a non-right triangle $\\triangle ABC$, let $H_0$ be the foot of the altitude from $A$ to $BC$, and let $O$ be the circumcenter. Prove that $\\Psi(H_0)$ is the point $A^*$ diametrically opposite $A$ on $(ABC)$.',
        hints: [
          'Use directed angles to show $AH_0$ and $AO$ are isogonal at $A$.',
          'Map line $BC$ under $\\Psi$ to get $(ABC)$.',
          'Intersect line $AO$ with $(ABC)$ away from $A$.',
        ],
        solution: [
          'Because $AA^*$ is a diameter of $(ABC)$, $\\angle ACA^* = 90^\\circ$ and $\\angle A^*CA = 90^\\circ$, so directed angles give $\\measuredangle(AB, AH_0) = 90^\\circ - \\measuredangle(BC, AB) = 90^\\circ - \\measuredangle(A^*C, A^*A) = \\measuredangle(A^*A, AC) = \\measuredangle(AO, AC)$.',
          'Hence line $AO$ is the reflection of line $AH_0$ across the internal angle bisector $AI$, so $\\Psi(H_0)$ lies on line $AO$.',
          'Since $H_0 \\in BC$ is finite, $\\Psi(H_0)$ lies on $(ABC) \\setminus \\{A\\}$, so $\\Psi(H_0) = A^*$. (When $\\angle B = 90^\\circ$, $H_0 = B$ and $A^* = C$, matching $\\Psi(B) = C$.)',
        ],
      },
      {
        id: 'sb-3',
        title: 'Why $\\Psi(\\omega)$ is not $\\omega_A$',
        difficulty: 'Medium',
        statement:
          'Let $\\omega$ be the incircle of $\\triangle ABC$ (touching $BC$ at $D$) and $\\omega_A$ be the $A$-excircle (touching $BC$ at $E$). Identify the exact images $\\Psi(\\omega)$ and $\\Psi(\\omega_A)$, and prove your claim.',
        hints: [
          'Remember that $\\Psi$ swaps lines $AB$ and $AC$ and swaps line $BC$ with $(ABC)$.',
          'Track the three tangencies of $\\omega$ and the three tangencies of $\\omega_A$.',
          'Distinguish the two circles tangent to $AB, AC$, and $(ABC)$ using which side of $A$ and $(ABC)$ they occupy.',
        ],
        solution: [
          'Because $\\Psi$ swaps lines $AB, AC$ and maps line $BC$ to $(ABC)$ while preserving tangency, both $\\Psi(\\omega)$ and $\\Psi(\\omega_A)$ are tangent to $AB$, $AC$, and $(ABC)$.',
          'For $\\omega_A$: it lies inside the angle $\\angle BAC$ on the side of $BC$ opposite $A$. Inversion maps the half-plane of $BC$ not containing $A$ to the **interior** of $(ABC)$, so $\\Psi(\\omega_A)$ is the $A$-mixtilinear **incircle** (tangent to segments $AB, AC$ and internally tangent to $(ABC)$ at $\\Psi(E)$).',
          'For $\\omega$: it lies on the $A$-side of $BC$ (inside the triangle), so inversion maps it to the **exterior** of $(ABC)$ inside $\\angle BAC$, tangent externally to $(ABC)$ at $\\Psi(D)$—the $A$-mixtilinear **excircle**.',
        ],
      },
      {
        id: 'sb-4',
        title: 'Midpoint of arc $BC$ under $\\Psi$',
        difficulty: 'Medium',
        statement:
          'Let $M$ be the midpoint of arc $BC$ not containing $A$ on $(ABC)$, and let $L = AI \\cap BC$. Prove that $\\Psi(M) = L$ and deduce $AM \\cdot AL = bc$.',
        hints: [
          'Check that $M$ lies on both line $AI$ and $(ABC)$.',
          'Find the images of line $AI$ and $(ABC)$ under $\\Psi$.',
          'Because $M$ and $L$ lie on the reflection axis $AI$, read off $AM \\cdot AL$.',
        ],
        solution: [
          'Because $M$ bisects arc $BC$ opposite $A$, it lies on the internal angle bisector $AI$ and on $(ABC)$.',
          'Line $AI$ is fixed by both $\\operatorname{Inv}(A, \\sqrt{bc})$ and $\\operatorname{Ref}_{AI}$, while $\\Psi((ABC)) = BC$.',
          'Therefore $\\Psi(M)$ lies on $AI \\cap BC = \\{L\\}$, so $\\Psi(M) = L$. Since reflection across $AI$ fixes both $M$ and $L$, $AM \\cdot AL = (\\sqrt{bc})^2 = bc$.',
        ],
      },
      {
        id: 'sb-5',
        title: 'Image of the circle with diameter $AI$',
        difficulty: 'Hard',
        statement:
          'Let $\\gamma$ be the circle with diameter $AI$ in $\\triangle ABC$. Prove that $\\Psi(\\gamma)$ is the line through $I_A$ perpendicular to $AI$.',
        hints: [
          'Does $\\gamma$ pass through the inversion centre $A$?',
          'Use $\\Psi(I) = I_A$ to locate one point on $\\Psi(\\gamma)$.',
          'Use conformality at $I \\in \\gamma \\cap AI$ to find the angle between $\\Psi(\\gamma)$ and line $AI$.',
        ],
        solution: [
          'Because $\\gamma$ passes through $A$, its image $\\Psi(\\gamma)$ is a straight line.',
          'Since $I \\in \\gamma$ and $\\Psi(I) = I_A$, the line $\\Psi(\\gamma)$ passes through $I_A$.',
          'Because $AI$ is a diameter of $\\gamma$, line $AI$ meets $\\gamma$ at right angles at $I$. By conformality (and since $\\Psi$ fixes line $AI$), $\\Psi(\\gamma)$ meets line $AI$ at right angles at $I_A$.',
          'Hence $\\Psi(\\gamma)$ is the unique line through $I_A$ perpendicular to $AI$.',
        ],
      },
      {
        id: 'sb-6',
        title: 'Isogonality of $AT$ and $AE$',
        difficulty: 'Hard',
        statement:
          'Let the $A$-mixtilinear incircle $\\omega_{\\text{mix}}$ be tangent to $AB, AC$ and internally tangent to $(ABC)$ at $T$, and let the $A$-excircle $\\omega_A$ touch $BC$ at $E$. Prove that $AT$ and $AE$ are isogonal conjugates at $A$ (i.e. $\\angle BAT = \\angle EAC$).',
        hints: [
          'Apply $\\Psi = \\operatorname{Ref}_{AI} \\circ \\operatorname{Inv}(A, \\sqrt{bc})$ to $\\omega_{\\text{mix}}$.',
          'From Problem 6.3, $\\Psi(\\omega_{\\text{mix}}) = \\omega_A$ and $\\Psi((ABC)) = BC$.',
          'Track the tangency point $T$ to conclude $\\Psi(T) = E$.',
        ],
        solution: [
          'Since $\\Psi$ is an involution and maps $\\omega_A$ onto $\\omega_{\\text{mix}}$ (Problem 6.3), it also maps $\\omega_{\\text{mix}}$ onto $\\omega_A$.',
          'Because $T$ is the tangency point of $\\omega_{\\text{mix}}$ with $(ABC)$, its image $\\Psi(T)$ is the tangency point of $\\Psi(\\omega_{\\text{mix}}) = \\omega_A$ with $\\Psi((ABC)) = BC$—namely $E$.',
          'Since $\\Psi$ reflects every ray through $A$ across the internal angle bisector $AI$, lines $AT$ and $AE$ are reflections of each other across $AI$, so $\\angle BAT = \\angle EAC$.',
        ],
      },
    ],
    goDeeper: {
      heading: 'Go deeper: $\\Psi$ is a holomorphic involution',
      summary:
        'Composing two anti-holomorphic reflections produces a genuine Möbius transformation $\\Psi \\in \\mathrm{PGL}_2(\\mathbb{C})$ with $\\operatorname{tr}(\\Psi) = 0$ and $\\Psi^2 = \\mathrm{id}$.',
      links: [
        {
          label: 'Basics 03: Möbius vs Inversion',
          description: 'See why composing two inversions restores orientation.',
          target: { kind: 'basic', basicId: 'mobius-vs-inversion' },
        },
        {
          label: 'Section 3.2: Schwarz Reflection',
          description: 'Explore commuting reflections and nested inversions.',
          target: { kind: 'subsection', subsectionId: 'schwarz-reflection' },
        },
      ],
    },
  },
  {
    id: 'poles-polars-harmonic',
    stage: 'toolkit',
    order: '6',
    navLabel: 'Poles, polars & harmonics',
    title: 'Poles, polars and harmonic bundles',
    summary:
      'Use polarity and La Hire reciprocity to convert tangents, intersections, and collinearities into dual statements—and chain harmonic bundles effortlessly.',
    goals: [
      'Construct the polar $p$ of $P$ and apply La Hire’s theorem ($P \\in q \\iff Q \\in p$).',
      'Prove Brokard’s theorem for a cyclic quadrilateral.',
      'Spot harmonic bundles $(A, B; C, D) = -1$ and push them across lines and circles.',
    ],
    prerequisites: [
      'Module 1 (Angle chasing)',
      'Module 2 (Power & radical axes)',
      'Module 3 (Inversion basics)',
    ],
    lesson: [
      {
        heading: 'Poles, polars, and La Hire',
        body: [
          'For a circle $\\omega(O, r)$ and $P \\neq O$, the polar $p$ of $P$ is the line through the inverse point $P\'$ perpendicular to $OP$. Equivalently, $p = \\{X : \\overrightarrow{OP}\\cdot\\overrightarrow{OX} = r^2\\}$.',
          'La Hire’s theorem states that $Q$ lies on the polar of $P$ if and only if $P$ lies on the polar of $Q$. Special cases: $P = O \\implies p = \\ell_\\infty$; $P \\in \\omega \\implies p$ is the tangent at $P$; $P$ outside $\\omega \\implies p$ is the chord of contact $T_1T_2$.',
        ],
      },
      {
        heading: 'Harmonic bundles & Brokard’s theorem',
        body: [
          'Four points on a line or circle form a harmonic bundle, $(A, B; C, D) = -1$, when $AC/CB = AD/DB$ (with $C, D$ separating $A, B$). On a circle, $ACBD$ is harmonic iff the tangents at $A, B$ meet on line $CD$ (or are both parallel to $CD$).',
          'Brokard’s theorem: for a cyclic quad $ABCD$ with $P = AB \\cap CD$, $Q = AD \\cap BC$, and $R = AC \\cap BD$, the polar of $P$ is line $QR$ (and cyclically), and $O$ is the orthocenter of $\\triangle PQR$.',
        ],
      },
    ],
    linkedLabId: 'lab-poles-polars',
    linkedLabLabel: 'Open Guided Lab 4: Poles & polars',
    workedExample: {
      title: 'La Hire’s theorem in two lines',
      statement:
        'Let $\\omega(O, r)$ be a circle and $P, Q \\neq O$ be two points with polars $p, q$. Prove that $Q \\in p \\iff P \\in q$.',
      steps: [
        'For any point $X$, its signed projection onto line $OP$ equals $\\dfrac{\\overrightarrow{OP} \\cdot \\overrightarrow{OX}}{OP}$.',
        'Thus $X$ lies on the line perpendicular to $OP$ through $P\'$ (where $OP\' = r^2/OP$) if and only if $\\overrightarrow{OP} \\cdot \\overrightarrow{OX} = r^2$.',
        'Setting $X = Q$ gives $Q \\in p \\iff \\overrightarrow{OP} \\cdot \\overrightarrow{OQ} = r^2 \\iff P \\in q$, because the dot product is symmetric.',
      ],
    },
    problems: [
      {
        id: 'pp-1',
        title: 'Converse of harmonic quadrilateral tangents',
        difficulty: 'Easy',
        statement:
          'Distinct points $A, B, C, D$ lie on a circle $\\omega$ such that $(A, C; B, D) = -1$. Prove that the tangents to $\\omega$ at $A$ and $C$ either meet on line $BD$ or are both parallel to line $BD$.',
        hints: [
          'Split into two cases: tangents at $A, C$ parallel ($AC$ is a diameter) vs. meeting at a finite point $T$.',
          'In the finite case, let line $TB$ meet $\\omega$ again at $D\'$.',
          'Use uniqueness of the fourth harmonic point on $\\omega$.',
        ],
        solution: [
          'Case 1: the tangents at $A$ and $C$ are parallel. Then $AC$ is a diameter of $\\omega$. Because $(A, C; B, D) = -1$ gives $AB/BC = AD/DC$ and $\\angle ABC = \\angle ADC = 90^\\circ$, right triangles $\\triangle ABC$ and $\\triangle ADC$ are congruent. Thus $D$ is the reflection of $B$ across $AC$, so $BD \\perp AC$, making $BD$ parallel to both tangents.',
          'Case 2: the tangents at $A$ and $C$ meet at a finite point $T$. Let line $TB$ meet $\\omega$ again at $D\'$. Because $AC$ is the chord of contact from $T$, $(A, C; B, D\') = -1$.',
          'Since the fourth harmonic conjugate $D\'$ of $B$ with respect to $A, C$ on $\\omega$ is unique, $D\' = D$, so $T$ lies on line $BD$.',
        ],
      },
      {
        id: 'pp-2',
        title: 'Right-angle characterization of harmonic bundles',
        difficulty: 'Easy',
        statement:
          'Four distinct collinear points $A, B, C, D$ satisfy $(A, B; C, D) = -1$, and a point $P$ not on line $AB$ satisfies $\\angle CPD = 90^\\circ$. Prove that $PC$ and $PD$ are the internal and external angle bisectors of $\\angle APB$.',
        hints: [
          'Draw the line through $C$ parallel to $PD$, meeting lines $PA$ and $PB$ at $X$ and $Y$.',
          'Use similar triangles and $AC/BC = AD/DB$ to prove $CX = CY$.',
          'Use $XY \\perp PC$ to conclude $\\triangle XPY$ is isosceles.',
        ],
        solution: [
          'Draw the line through $C$ parallel to $PD$, meeting lines $PA$ and $PB$ at $X$ and $Y$.',
          'By similar triangles with $PD \\parallel XY$, $CX/DP = AC/AD$ and $CY/DP = BC/BD$.',
          'From $(A, B; C, D) = -1$, we have $AC/BC = AD/DB$, so $AC/AD = BC/BD$, hence $CX = CY$.',
          'Since $PD \\perp PC$, we have $XY \\perp PC$. Thus $PC$ is both a median and an altitude of $\\triangle XPY$, so it bisects $\\angle APB$ (internally if $C$ lies between $A, B$, externally otherwise), and $PD \\perp PC$ is the other angle bisector.',
        ],
      },
      {
        id: 'pp-3',
        title: 'Incircle touchpoint harmonic division',
        difficulty: 'Medium',
        statement:
          'In $\\triangle ABC$, the incircle $\\omega$ touches $BC, CA, AB$ at $D, E, F$. Line $EF$ meets line $BC$ at $X$ (if $AB \\neq AC$). Prove that $(B, C; D, X) = -1$.',
        hints: [
          'Apply Menelaus’s theorem to $\\triangle ABC$ with transversal $E, F, X$.',
          'Replace $AF, AE, BF, BD, CE, CD$ using equal tangents from each vertex.',
          'Check the case $AB = AC$, where $X = \\infty$.',
        ],
        solution: [
          'By Menelaus’s theorem on $\\triangle ABC$ with collinear points $E, F, X$ (directed lengths): $\\dfrac{\\overline{BX}}{\\overline{XC}} \\cdot \\dfrac{\\overline{CE}}{\\overline{EA}} \\cdot \\dfrac{\\overline{AF}}{\\overline{FB}} = -1$.',
          'Because tangents from a vertex to $\\omega$ are equal ($AF = AE$, $FB = BD$, $CE = CD$, all positive on the sides), we get $\\dfrac{\\overline{BX}}{\\overline{XC}} = -\\dfrac{\\overline{BD}}{\\overline{DC}}$.',
          'Hence $(B, C; D, X) = -1$. (When $AB = AC$, $EF \\parallel BC$ so $X = \\infty$ and $D$ is the midpoint of $BC$, satisfying $(B, C; D, \\infty) = -1$.)',
        ],
      },
      {
        id: 'pp-4',
        title: 'Secant cut by a chord of contact',
        difficulty: 'Medium',
        statement:
          'Two tangents from an external point $P$ touch $\\omega$ at $T_1, T_2$. A secant through $P$ cuts $\\omega$ at $A, B$ and cuts line $T_1T_2$ at $M$. Prove that $(A, B; P, M) = -1$.',
        hints: [
          'Use tangent-chord similarity on $\\triangle PT_1A \\sim \\triangle PBT_1$ and $\\triangle PT_2A \\sim \\triangle PBT_2$ (with $PT_1 = PT_2$) to prove $T_1A \\cdot T_2B = T_2A \\cdot T_1B$.',
          'Deduce that $T_1AT_2B$ is a harmonic quadrilateral: $(T_1, T_2; A, B) = -1$.',
          'Project these four points from $T_1$ onto line $PAB$ (using tangent $T_1P$ at $T_1$) to obtain $(P, M; A, B) = -1$.',
        ],
        solution: [
          'By the tangent-chord theorem, $\\triangle PT_1A \\sim \\triangle PBT_1$, so $\\frac{T_1A}{T_1B} = \\frac{PT_1}{PB}$. Likewise $\\triangle PT_2A \\sim \\triangle PBT_2$ gives $\\frac{T_2A}{T_2B} = \\frac{PT_2}{PB}$.',
          'Because $PT_1 = PT_2$, we obtain $\\frac{T_1A}{T_1B} = \\frac{T_2A}{T_2B}$, i.e., $T_1A \\cdot T_2B = T_2A \\cdot T_1B$. Since chord $T_1T_2$ separates $A$ and $B$ along $\\omega$ (the secant enters $\\omega$ through one arc between $T_1, T_2$ and leaves through the other), $(T_1, T_2; A, B)$ is a negative real number of modulus $1$, so $(T_1, T_2; A, B) = -1$.',
          'Consider the harmonic pencil of four lines through $T_1$: tangent $T_1P$, chord $T_1T_2$, chord $T_1A$, and chord $T_1B$.',
          'Intersecting this pencil with line $PAB$ yields $P, M, A, B$, so $(P, M; A, B) = -1$, which rearranges to $(A, B; P, M) = -1$.',
          '**General polar–harmonic equivalence (for any $P \\neq O$, inside or outside $\\omega$):** writing line $PAB$ as $X(t) = P + tu$ ($|u| = 1$, origin at $O$), the intersections $A, B$ satisfy $t^2 + 2(P\\cdot u)t + (|P|^2 - r^2) = 0$. By Vieta’s formulas, $(A, B; P, M) = -1 \\iff 2t_1t_2 = t_M(t_1 + t_2) \\iff 2(|P|^2 - r^2) = -2t_M(P\\cdot u) \\iff P\\cdot(P + t_Mu) = r^2 \\iff M$ lies on the polar $p$ of $P$ (including $M = \\infty$ when $AB \\perp OP$ and $P$ is the midpoint of $AB$).',
        ],
      },
      {
        id: 'pp-5',
        title: 'Limiting points from the radical axis',
        difficulty: 'Hard',
        statement:
          'Two disjoint circles $\\omega_1(O_1, r_1)$ and $\\omega_2(O_2, r_2)$ have radical axis $\\ell$. For any $P \\in \\ell$, let $\\Gamma_P$ be the circle centred at $P$ orthogonal to $\\omega_1$. Prove that $\\Gamma_P$ is also orthogonal to $\\omega_2$ and passes through two fixed points $L_1, L_2$ on line $O_1O_2$ independent of $P$.',
        hints: [
          'Show the radius $R_P$ of $\\Gamma_P$ satisfies $R_P^2 = \\operatorname{Pow}(P, \\omega_1) = \\operatorname{Pow}(P, \\omega_2)$.',
          'Let $M = \\ell \\cap O_1O_2$ and apply Pythagoras to $\\triangle PML_i$.',
          'Verify that $ML_i^2 = \\operatorname{Pow}(M, \\omega_1)$ does not depend on $P$.',
        ],
        solution: [
          'Because $\\omega_1, \\omega_2$ are disjoint, every $P \\in \\ell$ lies outside both circles, with $R_P^2 = \\operatorname{Pow}(P, \\omega_1) = \\operatorname{Pow}(P, \\omega_2) > 0$. Hence $\\Gamma_P$ is orthogonal to both $\\omega_1$ and $\\omega_2$.',
          'Let $M = \\ell \\cap O_1O_2$. Since $\\ell \\perp O_1O_2$, $ML_i$ is the leg of a right triangle with hypotenuse $PL_i = R_P$ and other leg $PM$.',
          'Thus $ML_i^2 = R_P^2 - PM^2 = (PO_1^2 - r_1^2) - PM^2 = MO_1^2 - r_1^2 = \\operatorname{Pow}(M, \\omega_1) > 0$ (since $M$ is outside both circles).',
          'Therefore $\\Gamma_P$ always cuts line $O_1O_2$ at the same two fixed limiting points $L_1, L_2$ at distance $\\sqrt{\\operatorname{Pow}(M, \\omega_1)}$ from $M$.',
        ],
      },
      {
        id: 'pp-6',
        title: 'Brokard’s theorem',
        difficulty: 'Hard',
        statement:
          'In a cyclic quadrilateral $ABCD$ inscribed in $\\omega(O, r)$ with no pair of opposite sides parallel, let $P = AB \\cap CD$, $Q = AD \\cap BC$, and $R = AC \\cap BD$. Prove that the polar of $P$ is line $QR$ (and cyclically), so $O$ is the orthocenter of $\\triangle PQR$.',
        hints: [
          'Let $X = AB \\cap QR$ and $Y = CD \\cap QR$ (allowing $\\infty$ if $QR$ is parallel to a side).',
          'In $\\triangle QAB$, cevians $AC, BD, QX$ concur at $R$ while transversal $P, C, D$ cuts sides $AB, QB, QA$. Combine Ceva and Menelaus to show $(A, B; P, X) = -1$.',
          'Repeat in $\\triangle QCD$ to get $(C, D; P, Y) = -1$, then use the polar–harmonic equivalence from Problem 6.4 to place both $X$ and $Y$ on the polar of $P$.',
        ],
        solution: [
          'Let $X = AB \\cap QR$ and $Y = CD \\cap QR$ on the projective plane. In $\\triangle QAB$, the three cevians $AC$ (with $C \\in QB$), $BD$ (with $D \\in QA$), and $QX$ (with $X \\in AB$) concur at $R$, while line $PCD$ cuts sides $AB, QB, QA$ at $P, C, D$.',
          'By Ceva’s and Menelaus’s theorems (in directed lengths): $\\frac{\\overline{AX}}{\\overline{XB}} \\cdot \\frac{\\overline{BC}}{\\overline{CQ}} \\cdot \\frac{\\overline{QD}}{\\overline{DA}} = +1$ and $\\frac{\\overline{AP}}{\\overline{PB}} \\cdot \\frac{\\overline{BC}}{\\overline{CQ}} \\cdot \\frac{\\overline{QD}}{\\overline{DA}} = -1$. Dividing gives $\\frac{\\overline{AX}/\\overline{XB}}{\\overline{AP}/\\overline{PB}} = -1$, i.e. $(A, B; P, X) = -1$. (If $QR \\parallel AB$, then $X = \\infty$, Menelaus yields $\\frac{\\overline{AP}}{\\overline{PB}} = -1$ so $P$ is the midpoint of $AB$, and $(A, B; P, \\infty) = -1$ still holds.)',
          'By the general polar–harmonic equivalence proved in Problem 6.4 (valid whether $P$ lies outside or inside $\\omega$), $X$ lies on the polar $p$ of $P$ (if $X = \\infty$, then $p \\parallel AB$, i.e. $p \\parallel QR$).',
          'Applying the exact same Ceva + Menelaus argument in $\\triangle QCD$ (with cevians $CA, DB, QY$ meeting at $R$ and transversal $P, A, B$) gives $(C, D; P, Y) = -1$, so $Y \\in p$. Since $AB \\not\\parallel CD$, $X$ and $Y$ cannot both be $\\infty$; and $X \\neq Y$ because if $X = Y$ then $X = AB \\cap CD = P$, contradicting $(A, B; P, X) = -1$ for distinct $A, B, P$. Thus line $XY = QR$ is the polar of $P$.',
          'By symmetry, $PR$ is the polar of $Q$ and $PQ$ is the polar of $R$. Since each polar is perpendicular to the line joining $O$ to its pole, $OP \\perp QR$, $OQ \\perp PR$, and $OR \\perp PQ$, so $O$ is the orthocenter of $\\triangle PQR$.',
        ],
      },
    ],
    goDeeper: {
      heading: 'Go deeper: projective duality & harmonic cross-ratio',
      summary:
        'A harmonic bundle is simply the cross-ratio value $\\lambda = -1$, and polarity is linear algebra on $\\mathbb{P}^2$ using the symmetric matrix of the circle.',
      links: [
        {
          label: 'Basics 04: Cross-Ratio',
          description: 'See how $\\lambda = -1$ separates four points harmonically.',
          target: { kind: 'basic', basicId: 'cross-ratio' },
        },
        {
          label: 'Section 1.3: Harmonic Quads',
          description: 'Explore harmonic conjugates and the parallel-tangent case.',
          target: { kind: 'subsection', subsectionId: 'harmonic-bundles' },
        },
      ],
    },
  },
  {
    id: 'mixed-problems',
    stage: 'synthesis',
    order: '8',
    navLabel: 'Mixed problems',
    title: 'Mixed Olympiad problems',
    summary:
      'Choose the tool yourself—combine angle chasing, radical axes, homotheties, $\\sqrt{bc}$ inversion, and polarity to crack classic Olympiad proofs.',
    goals: [
      'Choose the right tool quickly before diving into computation.',
      'Combine two techniques cleanly (e.g., inversion + radical axis, or homothety + harmonic bundle).',
      'Check every degenerate and parallel case automatically.',
    ],
    prerequisites: ['Modules 1–7'],
    lesson: [
      {
        heading: 'Tool-selection checklist',
        body: [
          'Lots of right angles or cyclic quads point to angle chasing (Module 1). Three concurrent chords or tangents point to the radical centre (Module 2). Many circles through one point $P$ point to inverting at $P$ (Modules 3 & 5).',
          'Tangent circles or midpoints point to homothety (Module 4). Tangents, secants, and quadrilateral intersections point to poles and polars (Module 6). Triangle setups with $I, I_A, (ABC)$, mixtilinear circles, or symmedians point to $\\sqrt{bc}$ inversion (Module 7).',
        ],
      },
    ],
    workedExample: {
      title: 'Reflection of $H$ across the midpoint of $BC$',
      statement:
        'In any triangle $\\triangle ABC$ with orthocenter $H$, let $M$ be the midpoint of $BC$. Prove that the reflection of $H$ across $M$ lies on $(ABC)$ and is diametrically opposite $A$.',
      steps: [
        'Let $A^*$ be the antipode of $A$ on $(ABC)$. By Thales’ theorem, $\\angle ABA^* = 90^\\circ$ and $\\angle ACA^* = 90^\\circ$.',
        'Thus $BA^* \\perp AB$ (so $BA^* \\parallel CH$) and $CA^* \\perp AC$ (so $CA^* \\parallel BH$).',
        'Therefore $BHCA^*$ is a parallelogram (degenerate if $\\angle B = 90^\\circ$ or $\\angle C = 90^\\circ$, where $H \\in \\{B, C\\}$ and $A^*$ equals the other vertex of $BC$—still the reflection across $M$).',
        'Its diagonals $BC$ and $HA^*$ bisect each other, so $M$ is also the midpoint of $HA^*$.',
      ],
    },
    problems: [
      {
        id: 'mx-1',
        title: 'Tangents at the ends of a chord through an intersection',
        difficulty: 'Easy',
        statement:
          'Two circles $\\omega_1$ and $\\omega_2$ intersect at distinct points $A$ and $B$. A line through $A$ (not tangent to either circle) meets $\\omega_1$ again at $C$ and $\\omega_2$ again at $D$ (with $C, D$ distinct from $A, B$). Suppose the tangents to $\\omega_1$ at $C$ and to $\\omega_2$ at $D$ meet at a finite point $P$. Prove that $B, C, P, D$ are concyclic.',
        hints: [
          'Use the tangent-chord theorem on $\\omega_1$ to rewrite $\\measuredangle(PC, CB)$ in terms of line $CA$ and chord $AB$.',
          'Use the tangent-chord theorem on $\\omega_2$ to rewrite $\\measuredangle(BD, DP)$ in terms of chord $AB$ and line $AD$.',
          'Add $\\measuredangle(PC, CB) + \\measuredangle(CB, BD) + \\measuredangle(BD, DP)$ and use collinearity of $C, A, D$.',
        ],
        solution: [
          'Work in directed angles modulo $180^\\circ$ (so the proof holds for every configuration, whether $A$ lies between $C$ and $D$ or outside segment $CD$).',
          'By the tangent-chord theorem on $\\omega_1$ at $C$, $\\measuredangle(PC, CB) = \\measuredangle(CA, AB)$.',
          'By the tangent-chord theorem on $\\omega_2$ at $D$, $\\measuredangle(BD, DP) = \\measuredangle(BA, AD)$.',
          'Combining these, $\\measuredangle(PC, PD) = \\measuredangle(PC, CB) + \\measuredangle(CB, BD) + \\measuredangle(BD, DP) = \\measuredangle(CA, AB) + \\measuredangle(CB, BD) + \\measuredangle(BA, AD)$.',
          'Since $C, A, D$ are collinear (so lines $CA$ and $AD$ coincide) and lines $AB, BA$ coincide, $\\measuredangle(CA, AB) + \\measuredangle(BA, AD) = \\measuredangle(CA, AD) = 0^\\circ$. Thus $\\measuredangle(PC, PD) = \\measuredangle(CB, BD) = \\measuredangle(BC, BD)$, so $B, C, P, D$ are concyclic. (If $P = B$, the four points trivially share a circle.)',
        ],
      },
      {
        id: 'mx-2',
        title: 'Radical centre of $(ABC)$, $(AEF)$, and $(BCEF)$',
        difficulty: 'Easy',
        statement:
          'In acute scalene $\\triangle ABC$, altitudes $BE$ and $CF$ meet at $H$, and $(AEF)$ meets $(ABC)$ again at $K$. Let $M$ be the midpoint of $BC$. Prove that $K, H, M$ are collinear and $EF, BC, AK$ concur.',
        hints: [
          'Find the three pairwise radical axes of $(ABC)$, $(AEF)$, and $(BCEF)$.',
          'Use the radical centre theorem to prove $EF, BC, AK$ concur.',
          'Show $\\angle AKH = 90^\\circ$ and $\\angle AKA^* = 90^\\circ$ (where $A^*$ is the antipode of $A$ on $(ABC)$), then apply the worked example.',
        ],
        solution: [
          'The pairwise radical axes of $(ABC)$, $(AEF)$, and $(BCEF)$ are $AK$, $BC$, and $EF$. Since their centres are non-collinear (in a scalene triangle), $AK, BC, EF$ concur at the radical centre.',
          'Because $(AEF)$ is the circle with diameter $AH$ and $K$ lies on it, $\\angle AKH = 90^\\circ$.',
          'Let $A^*$ be the antipode of $A$ on $(ABC)$. By Thales’ theorem, $\\angle AKA^* = 90^\\circ$. Hence $K, H, A^*$ are collinear.',
          'By the worked example, $M$ (the midpoint of $BC$) lies on segment $HA^*$, so $K, H, M$ are collinear.',
        ],
      },
      {
        id: 'mx-3',
        title: 'First Pappus circle in an arbelos',
        difficulty: 'Medium',
        statement:
          'On segment $AB$ pick a point $C$. Draw semicircles $\\omega, \\omega_1, \\omega_2$ on the same side of $AB$ with diameters $AB, AC, CB$. A circle $\\gamma$ of radius $r$ is tangent to all three semicircles (internally to $\\omega$, externally to $\\omega_1$ and $\\omega_2$). Prove that the distance $h$ from its centre to line $AB$ equals $2r$.',
        hints: [
          'Invert in a circle centred at $A$ with radius $R = \\sqrt{\\operatorname{Pow}(A, \\gamma)}$.',
          'Check that $\\gamma$ stays fixed while $\\omega_1$ and $\\omega$ become two parallel lines perpendicular to $AB$.',
          'Find the diameter of $\\omega_2\'$ from the gap between those two parallel lines, then compare the heights of the centres of $\\gamma$ and $\\omega_2\'$.',
        ],
        solution: [
          'Invert in a circle centred at $A$ with radius $R = \\sqrt{\\operatorname{Pow}(A, \\gamma)}$. Then $\\gamma$ stays fixed.',
          'Because $\\omega_1$ and $\\omega$ pass through $A$ with diameters along $AB$, they map to two parallel lines $\\ell_1$ and $\\ell$ perpendicular to $AB$.',
          'Since $\\gamma$ is tangent to both $\\ell_1$ and $\\ell$, the distance between these two parallel lines equals the diameter $2r$ of $\\gamma$.',
          'Circle $\\omega_2$ does not pass through $A$ and is tangent to both $\\omega_1$ and $\\omega$ with its centre on $AB$; hence $\\omega_2\'$ is a circle centred on $AB$, squeezed between $\\ell_1$ and $\\ell$, so its radius is also $r$.',
          'Because $\\gamma$ is externally tangent to $\\omega_2\'$ and squeezed between the exact same two parallel lines $\\ell_1$ and $\\ell$, the centre of $\\gamma$ lies directly above the centre of $\\omega_2\'$ at distance $r + r = 2r$ from line $AB$. Since $\\gamma$ stayed fixed, $h = 2r$.',
        ],
      },
      {
        id: 'mx-4',
        title: 'Incenter-Excenter lemma',
        difficulty: 'Medium',
        statement:
          'In $\\triangle ABC$, let $M$ be the midpoint of arc $BC$ not containing $A$ on $(ABC)$. Prove that $MB = MC = MI = MI_A$.',
        hints: [
          'Compute $\\angle MBI$ and $\\angle MIB$ in terms of $A/2$ and $B/2$.',
          'Deduce $MB = MI$ from isosceles triangle $\\triangle MBI$.',
          'Use the right angle $\\angle IBI_A = 90^\\circ$ to conclude $M$ is the midpoint of $II_A$.',
        ],
        solution: [
          'Because $M$ bisects arc $BC$ opposite $A$, we have $MB = MC$ and $\\angle MBC = \\angle MAC = A/2$.',
          'Thus $\\angle MBI = \\angle MBC + \\angle CBI = A/2 + B/2$. By the exterior angle theorem in $\\triangle ABI$, $\\angle MIB = \\angle IAB + \\angle IBA = A/2 + B/2$.',
          'Therefore $\\angle MBI = \\angle MIB$, so $MB = MI$.',
          'Finally, $\\angle IBI_A = 90^\\circ$, and $M$ lies on line $II_A$ with $MI = MB$, so $M$ is the circumcenter of right triangle $\\triangle IBI_A$ (the midpoint of hypotenuse $II_A$). Hence $MI_A = MI = MB = MC$.',
        ],
      },
      {
        id: 'mx-5',
        title: 'Mixtilinear incircle touchpoints and the incenter',
        difficulty: 'Hard',
        statement:
          'Let the $A$-mixtilinear incircle $\\omega_{\\text{mix}}$ be tangent to sides $AB, AC$ at $D, E$ and internally tangent to $(ABC)$ at $T$. Prove that the incenter $I$ is the midpoint of segment $DE$.',
        hints: [
          'Use the positive homothety centred at $T$ sending $\\omega_{\\text{mix}}$ to $(ABC)$ to locate $M_C = TD \\cap (ABC)$ and $M_B = TE \\cap (ABC)$.',
          'Observe that $BM_B$ and $CM_C$ meet at $I$.',
          'Apply Pascal’s theorem to the cyclic hexagon $ABM_BTM_CC$.',
        ],
        solution: [
          'The positive homothety centred at $T$ mapping $\\omega_{\\text{mix}}$ onto $(ABC)$ sends the tangent lines $AB, AC$ to tangents of $(ABC)$ parallel to $AB, AC$. Thus $M_C = TD \\cap (ABC)$ is the midpoint of arc $AB$ not containing $C$, and $M_B = TE \\cap (ABC)$ is the midpoint of arc $AC$ not containing $B$.',
          'Therefore $BM_B$ and $CM_C$ are the internal angle bisectors of $\\angle B$ and $\\angle C$, meeting at $I$.',
          'Apply Pascal’s theorem to the cyclic hexagon $ABM_BTM_CC$: the three intersections of opposite sides are $AB \\cap TM_C = D$, $BM_B \\cap M_CC = I$, and $M_BT \\cap CA = E$.',
          'Hence $D, I, E$ are collinear. Because $AD = AE$ and $I$ lies on the internal angle bisector $AI$ of $\\angle DAE$, $I$ is the midpoint of segment $DE$.',
        ],
      },
      {
        id: 'mx-6',
        title: 'Orthocenter inversion between $(ABC)$ and $\\omega_9$',
        difficulty: 'Hard',
        statement:
          'In non-right $\\triangle ABC$ with orthocenter $H$ and altitude feet $D, E, F$, prove that $\\overline{HA}\\cdot\\overline{HD} = \\overline{HB}\\cdot\\overline{HE} = \\overline{HC}\\cdot\\overline{HF} = k$, and that positive/negative inversion at $H$ of power $k$ swaps $(ABC)$ with the nine-point circle $\\omega_9$.',
        hints: [
          'Use cyclic quads $B, C, E, F$ and $A, B, D, E$ to equate the three directed products.',
          'Distinguish acute ($k < 0$, negative inversion) from obtuse ($k > 0$, positive inversion).',
          'Track the images of $A, B, C$ to identify the image of $(ABC)$ as $(DEF) = \\omega_9$.',
        ],
        solution: [
          'Because $B, C, E, F$ are concyclic, power of a point at $H$ gives $\\overline{HB}\\cdot\\overline{HE} = \\overline{HC}\\cdot\\overline{HF}$. Similarly, $A, B, D, E$ concyclic gives $\\overline{HA}\\cdot\\overline{HD} = \\overline{HB}\\cdot\\overline{HE}$. Call this common value $k$.',
          'If $\\triangle ABC$ is obtuse, $k > 0$ (since $H$ lies outside segments $AD, BE, CF$ on the same side of each pair); ordinary inversion at $H$ of radius $\\sqrt{k}$ maps $A \\mapsto D$, $B \\mapsto E$, and $C \\mapsto F$.',
          'If $\\triangle ABC$ is acute, $k < 0$; negative inversion at $H$ of radius $\\sqrt{|k|}$ (inversion followed by $180^\\circ$ rotation around $H$) maps $A \\mapsto D$, $B \\mapsto E$, and $C \\mapsto F$.',
          'In both cases, this involution maps $(ABC)$ onto $(DEF)$—the nine-point circle $\\omega_9$—and vice versa.',
        ],
      },
    ],
    goDeeper: {
      heading: 'Go deeper: full projective & sphere toolkit',
      summary:
        'At the highest level, every theorem in Modules 1–8 sits inside one unified model: points and clines on $\\widehat{\\mathbb{C}} \\cong \\mathbb{S}^2$ acted on by $\\mathrm{PGL}_2(\\mathbb{C}) \\rtimes \\mathbb{Z}_2$.',
      links: [
        {
          label: 'Basics 01: Extended Plane & Sphere',
          description: 'Review stereographic projection and the point at $\\infty$.',
          target: { kind: 'basic', basicId: 'extended-plane' },
        },
        {
          label: 'Section 5.1: Miquel Six-Circle Theorem',
          description: 'Lift the full Miquel bundle onto the Riemann sphere.',
          target: { kind: 'subsection', subsectionId: 'miquel-bundle' },
        },
      ],
    },
  },
];
