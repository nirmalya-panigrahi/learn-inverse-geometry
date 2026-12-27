import type { CurriculumModule } from './types';

export const MODULES_1_TO_4: CurriculumModule[] = [
  {
    id: 'angle-chasing',
    stage: 'foundations',
    order: '1',
    navLabel: 'Angle chasing & cyclics',
    title: 'Angle chasing and cyclic quadrilaterals',
    summary:
      'Use directed angles modulo $\\pi$ so your cyclic proofs survive every configuration change—acute, obtuse, and degenerate.',
    goals: [
      'Compute safely with directed angles $\\measuredangle(\\ell_1, \\ell_2) \\pmod{\\pi}$.',
      'Prove four points are concyclic using inscribed and tangent-chord angles.',
      'Apply Reim’s theorem and the orthocenter reflection lemmas cleanly.',
    ],
    prerequisites: ['Basic triangle angle sums', 'Inscribed angle theorem'],
    lesson: [
      {
        heading: 'Directed angles modulo $\\pi$',
        body: [
          'Define $\\measuredangle(\\ell_1, \\ell_2)$ as the counterclockwise angle (modulo $180^\\circ$) from line $\\ell_1$ to line $\\ell_2$. Then $\\measuredangle(\\ell_1, \\ell_2) = -\\measuredangle(\\ell_2, \\ell_1)$ and $\\measuredangle(\\ell_1, \\ell_2) + \\measuredangle(\\ell_2, \\ell_3) = \\measuredangle(\\ell_1, \\ell_3)$.',
          'Four distinct points $A, B, C, D$ (not three collinear) are concyclic if and only if $\\measuredangle(AC, BC) = \\measuredangle(AD, BD)$. If equality holds and three are collinear, then all four are collinear.',
        ],
      },
      {
        heading: 'Tangent-chord and parallel lines',
        body: [
          'Line $AT$ is tangent to $(ABC)$ at $A$ if and only if $\\measuredangle(AT, AB) = \\measuredangle(CA, CB)$ (for distinct $A, B, C$).',
          'Two lines $\\ell_1$ and $\\ell_2$ are parallel (or coincide) if and only if $\\measuredangle(\\ell_1, \\ell_2) = 0$. This converts cyclic quads into parallel lines—and back—in one line.',
        ],
      },
    ],
    workedExample: {
      title: 'Reim’s theorem',
      statement:
        'Two circles $\\omega_1$ and $\\omega_2$ intersect at distinct points $P$ and $Q$. A line through $P$ meets $\\omega_1$ again at $A$ and $\\omega_2$ again at $C$; a line through $Q$ meets $\\omega_1$ again at $B$ and $\\omega_2$ again at $D$ (all six points distinct). Prove that $AB \\parallel CD$.',
      steps: [
        'Because $A, B, P, Q$ lie on $\\omega_1$, directed angles give $\\measuredangle(AB, BQ) = \\measuredangle(AP, PQ)$.',
        'Because $A, P, C$ and $B, Q, D$ are collinear, $\\measuredangle(AP, PQ) = \\measuredangle(CP, PQ)$ and $\\measuredangle(AB, BQ) = \\measuredangle(AB, QD)$.',
        'Because $C, D, P, Q$ lie on $\\omega_2$, $\\measuredangle(CP, PQ) = \\measuredangle(CD, DQ)$.',
        'Chaining yields $\\measuredangle(AB, QD) = \\measuredangle(CD, DQ)$, hence $\\measuredangle(AB, CD) = 0$, so $AB \\parallel CD$. (When $\\omega_1$ and $\\omega_2$ are tangent at $P = Q$, replacing line $PQ$ with the common tangent line gives the same proof.)',
      ],
    },
    problems: [
      {
        id: 'ac-1',
        title: 'Right-triangle altitude cyclics',
        difficulty: 'Easy',
        statement:
          'In acute $\\triangle ABC$, altitudes $BE$ and $CF$ meet at $H$. Prove that $B, C, E, F$ are concyclic and that $A, E, H, F$ are concyclic.',
        hints: [
          'Check the directed angles $\\measuredangle(BE, EC)$ and $\\measuredangle(BF, FC)$.',
          'Which circle has diameter $BC$, and which has diameter $AH$?',
          'Use $\\measuredangle(BF, FC) = \\measuredangle(BE, EC) = 90^\\circ$ and $\\measuredangle(AE, EH) = \\measuredangle(AF, FH) = 90^\\circ$.',
        ],
        solution: [
          'Since $BE \\perp AC$ and $CF \\perp AB$, we have $\\measuredangle(BF, FC) = 90^\\circ = \\measuredangle(BE, EC)$, so $B, C, E, F$ lie on the circle with diameter $BC$.',
          'Similarly, $\\measuredangle(AF, FH) = 90^\\circ = \\measuredangle(AE, EH)$, so $A, E, H, F$ lie on the circle with diameter $AH$.',
          'Special case: if $\\angle A = 90^\\circ$, then $E = F = H = A$, and both claims hold trivially.',
        ],
      },
      {
        id: 'ac-2',
        title: 'Orthocenter reflection across a side',
        difficulty: 'Easy',
        statement:
          'In non-right $\\triangle ABC$ with orthocenter $H$, let $H_A$ be the reflection of $H$ across line $BC$. Prove that $H_A$ lies on $(ABC)$.',
        hints: [
          'Express $\\measuredangle(BH, HC)$ in terms of the altitudes $BE$ and $CF$.',
          'Because $BE \\perp AC$ and $CF \\perp AB$, rotate both lines by $90^\\circ$ to get $\\measuredangle(BH, HC) = \\measuredangle(AC, AB)$.',
          'Reflection across $BC$ negates directed angles, turning $\\measuredangle(AC, AB)$ into $\\measuredangle(AB, AC)$.',
        ],
        solution: [
          'Let $E, F$ be the feet of the altitudes from $B, C$. Since $BE \\perp AC$ and $CF \\perp AB$, rotating both rays by $90^\\circ$ gives $\\measuredangle(BH, HC) = \\measuredangle(BE, CF) = \\measuredangle(AC, AB) = -\\measuredangle(AB, AC)$.',
          'Reflecting across $BC$ fixes $B$ and $C$ and negates every directed angle: $\\measuredangle(BH_A, H_AC) = -\\measuredangle(BH, HC) = \\measuredangle(AB, AC)$.',
          'Since $H \\notin BC$ in a non-right triangle, $H_A \\notin BC$, so $\\measuredangle(BH_A, H_AC) = \\measuredangle(BA, AC)$ proves that $A, B, H_A, C$ are concyclic. (If $\\angle B = 90^\\circ$ or $\\angle C = 90^\\circ$, then $H_A = H \\in \\{B, C\\} \\subset (ABC)$.)',
        ],
      },
      {
        id: 'ac-3',
        title: 'Converse of Reim’s theorem',
        difficulty: 'Medium',
        statement:
          'Points $A, B, P, Q$ lie on a circle $\\omega_1$. Points $C$ on line $AP$ and $D$ on line $BQ$ (all six points distinct, with $C, D, P, Q$ not all collinear) satisfy $AB \\parallel CD$. Prove that $C, D, P, Q$ are concyclic.',
        hints: [
          'Start from $\\measuredangle(AB, CD) = 0$.',
          'Use cyclic quad $ABQP$ to replace $\\measuredangle(AB, BQ)$ with $\\measuredangle(AP, PQ)$.',
          'Conclude $\\measuredangle(CD, DQ) = \\measuredangle(CP, PQ)$.',
        ],
        solution: [
          'Because $AB \\parallel CD$ and $B, Q, D$ are collinear, $\\measuredangle(CD, DQ) = \\measuredangle(AB, DQ) = \\measuredangle(AB, BQ)$.',
          'Because $A, B, P, Q$ lie on $\\omega_1$ and $A, P, C$ are collinear, $\\measuredangle(AB, BQ) = \\measuredangle(AP, PQ) = \\measuredangle(CP, PQ)$.',
          'Thus $\\measuredangle(CD, DQ) = \\measuredangle(CP, PQ)$. Since $C, D, P, Q$ are not all collinear, they are concyclic.',
        ],
      },
      {
        id: 'ac-4',
        title: 'Common external tangent angles',
        difficulty: 'Medium',
        statement:
          'Two circles $\\omega_1, \\omega_2$ intersect at distinct points $P$ and $Q$. A common external tangent touches $\\omega_1$ at $A$ and $\\omega_2$ at $B$. Prove that $\\measuredangle(PA, PB) + \\measuredangle(QA, QB) = 0$.',
        hints: [
          'Split $\\measuredangle(PA, PB)$ along line $PQ$: $\\measuredangle(PA, PQ) + \\measuredangle(PQ, PB)$.',
          'Apply the tangent-chord theorem on $\\omega_1$ to chord $AQ$ and tangent $AB$.',
          'Apply the tangent-chord theorem on $\\omega_2$ to chord $BQ$ and tangent $AB$, then add.',
        ],
        solution: [
          'By the tangent-chord theorem on $\\omega_1$, $\\measuredangle(PA, PQ) = \\measuredangle(AB, AQ)$.',
          'By the tangent-chord theorem on $\\omega_2$, $\\measuredangle(PQ, PB) = \\measuredangle(BQ, BA)$.',
          'Adding gives $\\measuredangle(PA, PB) = \\measuredangle(AB, AQ) + \\measuredangle(BQ, BA) = \\measuredangle(BQ, AQ) = -\\measuredangle(QA, QB)$, so $\\measuredangle(PA, PB) + \\measuredangle(QA, QB) = 0$. (In particular, when $P, Q$ lie on the same side of $AB$ with $Q$ closer to $AB$, $\\angle APB + \\angle AQB = 180^\\circ$.)',
        ],
      },
      {
        id: 'ac-5',
        title: 'Miquel’s triangle theorem',
        difficulty: 'Medium',
        statement:
          'Points $D, E, F$ lie on lines $BC, CA, AB$ of $\\triangle ABC$, distinct from $A, B, C$ and from each other. Prove that the circles $(AEF)$, $(BFD)$, and $(CDE)$ share a common point $M$.',
        hints: [
          'Let $M$ be the second intersection of $(AEF)$ and $(BFD)$ (taking $M = F$ if they are tangent).',
          'Split $\\measuredangle(MD, ME) = \\measuredangle(MD, MF) + \\measuredangle(MF, ME)$.',
          'Use collinearity of $(A, F, B)$, $(B, D, C)$, and $(C, E, A)$ to land on $\\measuredangle(CD, CE)$.',
        ],
        solution: [
          'Let $M$ be the second intersection of $(AEF)$ and $(BFD)$. (If they are tangent at $F$, take $M = F$ and replace inscribed angles at $F$ with tangent angles.)',
          'Then $\\measuredangle(MD, ME) = \\measuredangle(MD, MF) + \\measuredangle(MF, ME)$.',
          'From $(BFD)$, $\\measuredangle(MD, MF) = \\measuredangle(BD, BF) = \\measuredangle(CD, AF)$. From $(AEF)$, $\\measuredangle(MF, ME) = \\measuredangle(AF, AE) = \\measuredangle(AF, CE)$.',
          'Adding gives $\\measuredangle(MD, ME) = \\measuredangle(CD, CE)$, so $M \\in (CDE)$.',
        ],
      },
      {
        id: 'ac-6',
        title: 'Antiparallels & the nine-point circle',
        difficulty: 'Hard',
        statement:
          'In scalene $\\triangle ABC$, let $D$ be the foot of the altitude from $A$ to $BC$, and let $M_A, M_B, M_C$ be the midpoints of $BC, CA, AB$. Prove that $M_A, M_B, M_C, D$ are concyclic.',
        hints: [
          'Use midline $M_BM_C \\parallel BC$ to show $M_BM_CDM_A$ is a trapezoid.',
          'In right triangle $\\triangle ADC$, find the length of median $M_BD$.',
          'Compare $M_BD$ with the length of midline $M_CM_A$.',
        ],
        solution: [
          'Because $M_BM_C$ is a midline of $\\triangle ABC$, we have $M_BM_C \\parallel BC = M_AD$.',
          'In right triangle $\\triangle ADC$ ($\\angle ADC = 90^\\circ$), $M_B$ is the midpoint of hypotenuse $AC$, so $M_BD = \\frac{1}{2}AC$.',
          'Midline $M_CM_A$ also has length $\\frac{1}{2}AC$, so $M_CM_A = M_BD$.',
          'Since $\\triangle ABC$ is scalene ($AB \\neq AC$), $D \\neq M_A$ and $M_CM_A \\nparallel M_BD$, so $M_BM_CDM_A$ is an isosceles trapezoid and hence cyclic. (If $AB = AC$, then $D = M_A$, and the claim reduces to the three points $M_A, M_B, M_C$.)',
        ],
      },
    ],
    goDeeper: {
      heading: 'Go deeper: cross-ratios & the sphere',
      summary:
        'Directed angles are equivalent to the reality of the complex cross-ratio $(z_1, z_2; z_3, z_4) \\in \\mathbb{R}$, which treats cyclic quads and collinear points as a single equation.',
      links: [
        {
          label: 'Basics 04: Cross-Ratio',
          description: 'See why $\\lambda \\in \\mathbb{R}$ classifies concyclicity and collinearity together.',
          target: { kind: 'basic', basicId: 'cross-ratio' },
        },
        {
          label: 'Section 1.1: Reim’s Theorem',
          description: 'Explore the interactive cross-ratio canvas.',
          target: { kind: 'subsection', subsectionId: 'cr-reality' },
        },
      ],
    },
  },
  {
    id: 'power-radical-axes',
    stage: 'foundations',
    order: '2',
    navLabel: 'Power & radical axes',
    title: 'Power of a point and radical axes',
    summary:
      'Turn chord products and tangent lengths into a single signed scalar $\\operatorname{Pow}(P, \\omega) = PO^2 - r^2$ and unlock concurrency proofs via radical axes.',
    goals: [
      'Compute signed power $\\operatorname{Pow}(P, \\omega)$ for interior, boundary, and exterior points.',
      'Prove the radical axis of two non-concentric circles is a line perpendicular to $O_1O_2$.',
      'Use the radical centre theorem to prove three lines concur or are parallel.',
    ],
    prerequisites: ['Module 1 (Angle chasing & cyclics)', 'Similar triangles'],
    lesson: [
      {
        heading: 'Signed power of a point',
        body: [
          'For a circle $\\omega(O, r)$ and any point $P$, define $\\operatorname{Pow}(P, \\omega) = PO^2 - r^2$. If any line through $P$ cuts $\\omega$ at $A, B$, then $\\operatorname{Pow}(P, \\omega) = \\overline{PA} \\cdot \\overline{PB}$ (directed lengths).',
          'Outside $\\omega$, $\\operatorname{Pow}(P, \\omega) = PT^2$ where $PT$ is a tangent. On $\\omega$, it is $0$. Inside $\\omega$, it is negative.',
        ],
      },
      {
        heading: 'Radical axis and radical centre',
        body: [
          'For two non-concentric circles $\\omega_1(O_1, r_1)$ and $\\omega_2(O_2, r_2)$, the locus of points with equal power $\\operatorname{Pow}(P, \\omega_1) = \\operatorname{Pow}(P, \\omega_2)$ is a line perpendicular to $O_1O_2$, called the radical axis $\\ell_{12}$.',
          'If $\\omega_1, \\omega_2$ intersect at $A, B$, then $\\ell_{12} = AB$. If they are tangent at $T$, then $\\ell_{12}$ is their common tangent at $T$. For three circles, $\\ell_{12}, \\ell_{23}, \\ell_{31}$ either concur at the radical centre $K$ or are all parallel (when $O_1, O_2, O_3$ are collinear).',
        ],
      },
    ],
    linkedLabId: 'lab-power-radical',
    linkedLabLabel: 'Open Guided Lab 1: Power & radical axes',
    workedExample: {
      title: 'Midpoint of a common external tangent',
      statement:
        'Two circles $\\omega_1$ and $\\omega_2$ intersect at distinct points $A$ and $B$. A common external tangent touches them at $P$ and $Q$. Prove that line $AB$ bisects segment $PQ$.',
      steps: [
        'Line $AB$ is the radical axis of $\\omega_1$ and $\\omega_2$, so $AB \\perp O_1O_2$. Since $O_1P \\perp PQ$ and $O_2Q \\perp PQ$, the line $PQ$ is not perpendicular to $O_1O_2$ (unless $r_1 = r_2$, in which case $O_1O_2 \\parallel PQ$ so $AB \\perp PQ$ directly). Thus $AB$ meets line $PQ$ at a finite point $M$.',
        'Since $M \\in AB$, we have $\\operatorname{Pow}(M, \\omega_1) = \\operatorname{Pow}(M, \\omega_2)$.',
        'Because $MP$ and $MQ$ are tangents to $\\omega_1$ and $\\omega_2$, this gives $MP^2 = MQ^2$, hence $MP = MQ$.',
        'Since $P \\neq Q$ and $M$ lies on line $PQ$ with $MP = MQ$, $M$ is the midpoint of segment $PQ$.',
      ],
    },
    problems: [
      {
        id: 'pr-1',
        title: 'Converse of power of a point',
        difficulty: 'Easy',
        statement:
          'Two distinct lines $AB$ and $CD$ intersect at $P$ with directed lengths satisfying $\\overline{PA}\\cdot\\overline{PB} = \\overline{PC}\\cdot\\overline{PD}$. Prove that $A, B, C, D$ are concyclic.',
        hints: [
          'Assume $A, B, C$ are non-collinear and let $\\omega = (ABC)$.',
          'Let line $PD$ meet $\\omega$ again at $D\'$.',
          'Compare $\\overline{PC}\\cdot\\overline{PD\'}$ with $\\overline{PC}\\cdot\\overline{PD}$.',
        ],
        solution: [
          'Let $\\omega = (ABC)$ and let line $PD$ meet $\\omega$ again at $D\'$ (taking $D\' = C$ if $PD$ is tangent to $\\omega$).',
          'By power of a point on $\\omega$, $\\overline{PC}\\cdot\\overline{PD\'} = \\overline{PA}\\cdot\\overline{PB} = \\overline{PC}\\cdot\\overline{PD}$.',
          'If $P \\neq C$, dividing by $\\overline{PC}$ gives $\\overline{PD\'} = \\overline{PD}$, so $D = D\' \\in \\omega$. (If $P = C$, then $\\overline{PA}\\cdot\\overline{PB} = 0$, so $C$ equals $A$ or $B$ and the points are trivially concyclic.)',
        ],
      },
      {
        id: 'pr-2',
        title: 'Altitude concurrence via radical centre',
        difficulty: 'Easy',
        statement:
          'Prove that the three altitudes of a non-right triangle $\\triangle ABC$ are concurrent using the radical centre theorem.',
        hints: [
          'Consider the three circles with diameters $BC$, $CA$, and $AB$.',
          'Identify the radical axis of each pair of circles.',
          'Check that the three circle centres are non-collinear.',
        ],
        solution: [
          'Let $\\omega_A, \\omega_B, \\omega_C$ be the circles with diameters $BC, CA, AB$.',
          'Let $D, E, F$ be the feet of the altitudes from $A, B, C$. Since $\\angle BDA = \\angle CDA = 90^\\circ$, point $D$ lies on both $\\omega_B$ and $\\omega_C$, as does $A$.',
          'Thus the radical axis of $\\omega_B$ and $\\omega_C$ is the altitude $AD$. Likewise, $\\ell_{CA} = BE$ and $\\ell_{AB} = CF$.',
          'Because the centres are the midpoints of the sides of non-degenerate $\\triangle ABC$, they are non-collinear, so the three altitudes concur at the radical centre $H$.',
        ],
      },
      {
        id: 'pr-3',
        title: 'Orthocenter on the radical axis of cevian circles',
        difficulty: 'Medium',
        statement:
          'In acute $\\triangle ABC$, $D$ and $E$ are points on segments $BC$ and $CA$. Let $\\omega_1$ be the circle with diameter $AD$ and $\\omega_2$ the circle with diameter $BE$. Prove that the orthocenter $H$ lies on the radical axis of $\\omega_1$ and $\\omega_2$.',
        hints: [
          'Let $D_0$ and $E_0$ be the feet of the altitudes from $A$ and $B$.',
          'Verify that $D_0 \\in \\omega_1$ and $E_0 \\in \\omega_2$ using right angles.',
          'Compute $\\operatorname{Pow}(H, \\omega_1)$ and $\\operatorname{Pow}(H, \\omega_2)$ along the altitudes $AH$ and $BH$.',
        ],
        solution: [
          'Since $\\angle AD_0D = 90^\\circ$, the altitude foot $D_0$ lies on $\\omega_1$ (the circle with diameter $AD$). Thus $\\operatorname{Pow}(H, \\omega_1) = \\overline{HA}\\cdot\\overline{HD_0}$.',
          'Similarly, $E_0$ lies on $\\omega_2$ (with diameter $BE$), so $\\operatorname{Pow}(H, \\omega_2) = \\overline{HB}\\cdot\\overline{HE_0}$.',
          'Because $A, B, D_0, E_0$ lie on the circle with diameter $AB$, we have $\\overline{HA}\\cdot\\overline{HD_0} = \\overline{HB}\\cdot\\overline{HE_0}$. Hence $H$ lies on the radical axis of $\\omega_1$ and $\\omega_2$.',
        ],
      },
      {
        id: 'pr-4',
        title: 'Common internal tangents of three mutually tangent circles',
        difficulty: 'Medium',
        statement:
          'Three circles $\\omega_1, \\omega_2, \\omega_3$ are pairwise externally tangent at $T_{12}, T_{23}, T_{31}$. Prove that their three common internal tangents concur at the incenter of $\\triangle O_1O_2O_3$ (equivalently, the circumcenter of $\\triangle T_{12}T_{23}T_{31}$).',
        hints: [
          'Each common internal tangent is the radical axis of a pair of circles.',
          'Use the radical centre theorem to prove the three tangents concur at a point $K$.',
          'Compare the tangent lengths $KT_{12}, KT_{23}, KT_{31}$ and their perpendicularity to the sides of $\\triangle O_1O_2O_3$.',
        ],
        solution: [
          'The common internal tangent at $T_{12}$ is the radical axis $\\ell_{12}$, and similarly for $\\ell_{23}$ and $\\ell_{31}$.',
          'The centres $O_1, O_2, O_3$ form a non-degenerate triangle with side lengths $r_1 + r_2$, $r_2 + r_3$, and $r_3 + r_1$, so the three radical axes concur at the radical centre $K$.',
          'Since $KT_{12}, KT_{23}, KT_{31}$ are tangents from $K$ to $\\omega_1, \\omega_2, \\omega_3$, all three have equal length $\\sqrt{\\operatorname{Pow}(K, \\omega_i)}$. Thus $K$ is the circumcenter of $\\triangle T_{12}T_{23}T_{31}$.',
          'Moreover, $KT_{12} \\perp O_1O_2$, $KT_{23} \\perp O_2O_3$, and $KT_{31} \\perp O_3O_1$, so $K$ is equidistant from the three sides of $\\triangle O_1O_2O_3$ and lies inside it—making $K$ the incenter of $\\triangle O_1O_2O_3$.',
        ],
      },
      {
        id: 'pr-5',
        title: 'Invariant radical-axis intersection on a line',
        difficulty: 'Hard',
        statement:
          'Points $A, B, C, D$ lie in that order on a line. Let $\\omega_1$ be any circle through $A, C$ and $\\omega_2$ any circle through $B, D$, intersecting at $X$ and $Y$. Prove that the intersection $K = XY \\cap AD$ depends only on $A, B, C, D$, not on the choice of $\\omega_1, \\omega_2$.',
        hints: [
          'Use the radical axis $XY$ to equate $\\operatorname{Pow}(K, \\omega_1)$ and $\\operatorname{Pow}(K, \\omega_2)$.',
          'Assign real coordinates $a < b < c < d$ along line $AD$ and $k$ to $K$.',
          'Expand $(a - k)(c - k) = (b - k)(d - k)$ and watch $k^2$ cancel.',
        ],
        solution: [
          'Since $XY$ is the radical axis of $\\omega_1$ and $\\omega_2$, $\\operatorname{Pow}(K, \\omega_1) = \\operatorname{Pow}(K, \\omega_2)$, i.e. $\\overline{KA}\\cdot\\overline{KC} = \\overline{KB}\\cdot\\overline{KD}$.',
          'With real coordinates $a < b < c < d$ for $A, B, C, D$ and $k$ for $K$, we get $(a - k)(c - k) = (b - k)(d - k)$.',
          'Cancelling $k^2$ gives $k(a + c - b - d) = ac - bd$.',
          'Because $a < b$ and $c < d$, we have $a + c < b + d$ strictly, so $a + c - b - d \\neq 0$. Hence $k = \\dfrac{ac - bd}{a + c - b - d}$ is always a unique finite point determined solely by $A, B, C, D$. (If $\\omega_1, \\omega_2$ are tangent at a single point, their common tangent plays the role of $XY$ and still meets $AD$ at the same point $K$.)',
        ],
      },
      {
        id: 'pr-6',
        title: 'Tangent at $A$ is parallel to the antiparallel chord $EF$',
        difficulty: 'Hard',
        statement:
          'In $\\triangle ABC$, a circle $\\omega$ passes through $B$ and $C$, cutting line $AC$ again at $E$ and line $AB$ again at $F$ (with $A, E, F$ distinct). Prove that the tangent $AT$ to $(ABC)$ at $A$ is parallel to line $EF$. (Equivalently, $\\operatorname{Pow}(A, \\omega) = \\overline{AE}\\cdot\\overline{AC} = \\overline{AF}\\cdot\\overline{AB}$.)',
        hints: [
          'Use the tangent-chord theorem on $(ABC)$ to compute $\\measuredangle(AT, AC)$.',
          'Use cyclic quad $BCEF$ and collinearity to compute $\\measuredangle(EF, EA)$.',
          'Compare the two directed angles and conclude $\\measuredangle(AT, EF) = 0$.',
        ],
        solution: [
          'By the tangent-chord theorem on $(ABC)$, $\\measuredangle(AT, AC) = \\measuredangle(BA, BC)$.',
          'Because $B, C, E, F$ lie on $\\omega$ and $A, F, B$ and $A, E, C$ are collinear, $\\measuredangle(EF, EA) = \\measuredangle(EF, EC) = \\measuredangle(BF, BC) = \\measuredangle(BA, BC)$.',
          'Therefore $\\measuredangle(AT, AE) = \\measuredangle(AT, AC) = \\measuredangle(EF, EA) = \\measuredangle(EF, AE)$ (lines $EA$ and $AE$ coincide modulo $\\pi$).',
          'Hence $\\measuredangle(AT, EF) = \\measuredangle(AT, AE) + \\measuredangle(AE, EF) = \\measuredangle(EF, AE) - \\measuredangle(EF, AE) = 0$, so $AT \\parallel EF$. (In particular, taking $\\omega$ to be the circle on diameter $BC$ shows the tangent to $(ABC)$ at $A$ is parallel to the orthic side $EF$.)',
        ],
      },
    ],
    goDeeper: {
      heading: 'Go deeper: coaxal pencils & Hermitian subtraction',
      summary:
        'When each circle is stored as a normalized Hermitian matrix $H$ with $a = 1$, the matrix difference $H_1 - H_2$ has $a = 0$ and is literally the radical axis.',
      links: [
        {
          label: 'Basics 06: Coaxal Pencils',
          description: 'See elliptic, parabolic, and hyperbolic pencils generated by two circles.',
          target: { kind: 'basic', basicId: 'coaxal-pencils' },
        },
        {
          label: 'Section 2.1: Radical Axes & Pencils',
          description: 'Drag circle families and watch the orthogonal pencil react.',
          target: { kind: 'subsection', subsectionId: 'pencil-trichotomy' },
        },
      ],
    },
  },
  {
    id: 'homothety-spiral',
    stage: 'transformations',
    order: '4',
    navLabel: 'Homothety & spiral similarity',
    title: 'Homothety and spiral similarity',
    summary:
      'Combine scaling and rotation around a single centre $S$ to link tangent circles, parallel segments, and Miquel-type points effortlessly.',
    goals: [
      'Spot homothety centres between two circles (external and internal).',
      'Apply Monge’s theorem to three circles.',
      'Find and exploit the twin spiral similarity centre $S \\in (PAC) \\cap (PBD)$.',
    ],
    prerequisites: ['Module 1 (Angle chasing & cyclics)', 'Similar triangles'],
    lesson: [
      {
        heading: 'Homothety of circles',
        body: [
          'A homothety $\\mathcal{H}(S, k)$ maps every point $X$ to $S + k(X - S)$. It preserves angles and sends every line to a parallel line.',
          'Any two non-congruent circles $\\omega_1(O_1, r_1)$ and $\\omega_2(O_2, r_2)$ are linked by a positive homothety ($k = r_2/r_1$) and a negative homothety ($k = -r_2/r_1$). If two circles are tangent at $T$, then $T$ is one of those two homothety centres.',
        ],
      },
      {
        heading: 'Spiral similarity & its twin',
        body: [
          'A spiral similarity centered at $S$ scales by $k > 0$ and rotates by angle $\\theta$. In complex numbers, $f(z) = S + \\lambda(z - S)$ with $\\lambda = k e^{i\\theta}$.',
          'For any two segments $AB$ and $CD$ not forming a translation ($\\overrightarrow{AB} \\neq \\overrightarrow{CD}$), there is a unique centre $S$ sending $(A, B) \\mapsto (C, D)$. It automatically gives a twin spiral similarity sending $(A, C) \\mapsto (B, D)$, and lies on $(PAC) \\cap (PBD)$ where $P = AB \\cap CD$.',
        ],
      },
    ],
    linkedLabId: 'lab-homothety-spiral',
    linkedLabLabel: 'Open Guided Lab 3: Homothety & spiral similarity',
    workedExample: {
      title: 'Twin spiral similarity',
      statement:
        'Suppose $S$ is the centre of a spiral similarity sending segment $AB$ to segment $CD$ (so $\\triangle SAB \\sim \\triangle SCD$ directly, with $S$ distinct from $A, B, C, D$). Prove that $S$ is also the centre of a spiral similarity sending $AC$ to $BD$.',
      steps: [
        'Write $\\triangle SAB \\sim \\triangle SCD$ as equal ratios $SC/SA = SD/SB$ and equal directed angles $\\measuredangle(SA, SC) = \\measuredangle(SB, SD)$.',
        'Rearrange the ratio to $SB/SA = SD/SC$.',
        'Subtract $\\measuredangle(SC, SB)$ from $\\measuredangle(SA, SC) = \\measuredangle(SB, SD)$ to obtain $\\measuredangle(SA, SB) = \\measuredangle(SC, SD)$.',
        'Hence $\\triangle SAC \\sim \\triangle SBD$ directly, so the spiral similarity centred at $S$ with ratio $SB/SA$ and angle $\\measuredangle(SA, SB)$ sends $A \\mapsto B$ and $C \\mapsto D$.',
      ],
    },
    problems: [
      {
        id: 'hs-1',
        title: 'Euler line ratio $OH : OG$',
        difficulty: 'Easy',
        statement:
          'In $\\triangle ABC$ with centroid $G$, circumcenter $O$, and orthocenter $H$, prove using a homothety centred at $G$ that $O, G, H$ are collinear and $\\overrightarrow{GH} = -2\\overrightarrow{GO}$.',
        hints: [
          'Apply $\\mathcal{H}(G, -1/2)$ to the vertices $A, B, C$.',
          'Track where the altitudes of $\\triangle ABC$ map under this homothety.',
          'The orthocenter of the medial triangle $\\triangle M_AM_BM_C$ is the circumcenter $O$ of $\\triangle ABC$.',
        ],
        solution: [
          'The homothety $\\mathcal{H}(G, -1/2)$ maps $A, B, C$ to the midpoints $M_A, M_B, M_C$ of the opposite sides.',
          'Each altitude maps to a line through a midpoint perpendicular to the opposite side—i.e., a perpendicular bisector of $\\triangle ABC$.',
          'Hence $\\mathcal{H}(G, -1/2)$ maps the orthocenter $H$ to the circumcenter $O$, giving $\\overrightarrow{GO} = -\\frac{1}{2}\\overrightarrow{GH}$, or $\\overrightarrow{GH} = -2\\overrightarrow{GO}$.',
        ],
      },
      {
        id: 'hs-2',
        title: 'Tangent circles and parallel tangents',
        difficulty: 'Easy',
        statement:
          'Circles $\\omega_1$ and $\\omega_2$ are internally tangent at $T$. A chord $TA$ of $\\omega_2$ cuts $\\omega_1$ at $B$ (with $A, B, T$ distinct). Prove that the tangent to $\\omega_1$ at $B$ is parallel to the tangent to $\\omega_2$ at $A$.',
        hints: [
          'Identify the positive homothety taking $\\omega_1$ to $\\omega_2$.',
          'Locate the image of $B$ under this homothety.',
          'Homotheties send tangent lines to parallel tangent lines.',
        ],
        solution: [
          'Because $\\omega_1$ and $\\omega_2$ are internally tangent at $T$, the positive homothety $\\mathcal{H}(T, r_2/r_1)$ maps $\\omega_1$ onto $\\omega_2$.',
          'Ray $TB$ maps to itself, so the second intersection $B \\in \\omega_1$ maps to the second intersection $A \\in \\omega_2$.',
          'Therefore the tangent to $\\omega_1$ at $B$ maps to the tangent to $\\omega_2$ at $A$, so the two tangents are parallel. (The same proof works for external tangency with a negative homothety.)',
        ],
      },
      {
        id: 'hs-3',
        title: 'Nine-point centre via homothety',
        difficulty: 'Medium',
        statement:
          'Prove that the nine-point circle $\\omega_9$ of $\\triangle ABC$ has radius $R/2$ and centre $N$ equal to the midpoint of $OH$.',
        hints: [
          'Apply $\\mathcal{H}(G, -1/2)$ to $(ABC)$ to get the medial circle $(M_AM_BM_C)$.',
          'Use $\\overrightarrow{GH} = -2\\overrightarrow{GO}$ to show its centre equals the midpoint of $OH$.',
          'Verify $\\mathcal{H}(H, 1/2)$ maps $(ABC)$ to the exact same circle, carrying the altitude-foot reflections to $D, E, F$.',
        ],
        solution: [
          'By $\\mathcal{H}(G, -1/2)$, the circumcircle $(ABC)$ (centre $O$, radius $R$) maps to the medial circle $(M_AM_BM_C)$ of radius $R/2$ and centre $N_1$ with $\\overrightarrow{GN_1} = -\\frac{1}{2}\\overrightarrow{GO}$.',
          'Since $\\overrightarrow{GH} = -2\\overrightarrow{GO}$, we get $\\overrightarrow{GN_1} = \\frac{1}{4}\\overrightarrow{GH} = \\frac{1}{2}(\\overrightarrow{GO} + \\overrightarrow{GH})$, so $N_1$ is the midpoint of $OH$.',
          'Meanwhile, $\\mathcal{H}(H, 1/2)$ maps $(ABC)$ to the circle centred at the midpoint of $OH$ with radius $R/2$, sending $A, B, C$ to the midpoints of $HA, HB, HC$ and sending the reflections $H_A, H_B, H_C \\in (ABC)$ to the altitude feet $D, E, F$. Thus both circles coincide with $\\omega_9$.',
        ],
      },
      {
        id: 'hs-4',
        title: 'Monge’s theorem',
        difficulty: 'Medium',
        statement:
          'Three circles $\\omega_1, \\omega_2, \\omega_3$ have pairwise distinct radii and no two are concentric. Let $X_{12}, X_{23}, X_{31}$ be their three external homothety centres. Prove that $X_{12}, X_{23}, X_{31}$ are collinear.',
        hints: [
          'Compose the positive homothety $\\mathcal{H}_1 : \\omega_1 \\to \\omega_2$ with $\\mathcal{H}_2 : \\omega_2 \\to \\omega_3$.',
          'Find the ratio of $\\mathcal{H}_2 \\circ \\mathcal{H}_1$ and verify it is not $1$.',
          'Observe that line $X_{12}X_{23}$ is mapped to itself by both $\\mathcal{H}_1$ and $\\mathcal{H}_2$, so its fixed point must lie on that line.',
        ],
        solution: [
          'Let $\\mathcal{H}_1 = \\mathcal{H}(X_{12}, r_2/r_1)$ map $\\omega_1 \\to \\omega_2$, and let $\\mathcal{H}_2 = \\mathcal{H}(X_{23}, r_3/r_2)$ map $\\omega_2 \\to \\omega_3$.',
          'Their composition $\\mathcal{H}_2 \\circ \\mathcal{H}_1$ is a positive homothety mapping $\\omega_1 \\to \\omega_3$ with ratio $(r_3/r_2)(r_2/r_1) = r_3/r_1 \\neq 1$, so its centre is $X_{31}$.',
          'Since $\\mathcal{H}_1$ and $\\mathcal{H}_2$ each send the line $X_{12}X_{23}$ to itself, so does their composition. Hence the unique fixed point $X_{31}$ lies on line $X_{12}X_{23}$. (If $X_{12} = X_{23}$, all three coincide trivially.)',
        ],
      },
      {
        id: 'hs-5',
        title: 'Spiral centre of a cyclic quadrilateral',
        difficulty: 'Hard',
        statement:
          'In a cyclic quadrilateral $ABCD$ with $AB \\nparallel CD$ and $AD \\nparallel BC$, let $P = AB \\cap CD$. Let $M$ be the second intersection of $(PAD)$ and $(PBC)$. Prove that $M$ is the centre of the spiral similarity sending $(A, B) \\mapsto (D, C)$.',
        hints: [
          'Show $\\measuredangle(MA, MD) = \\measuredangle(MB, MC)$ using $(PAD)$ and $(PBC)$.',
          'Show $\\measuredangle(MA, AB) = \\measuredangle(MD, DC)$ using collinearity of $(P, A, B)$ and $(P, D, C)$.',
          'Conclude direct similarity $\\triangle MAB \\sim \\triangle MDC$.',
        ],
        solution: [
          'From $(PAD)$ and collinearity of $(P, A, B)$ and $(P, D, C)$, we have $\\measuredangle(MA, MD) = \\measuredangle(PA, PD) = \\measuredangle(PB, PC)$.',
          'From $(PBC)$, $\\measuredangle(PB, PC) = \\measuredangle(MB, MC)$, so $\\measuredangle(MA, MD) = \\measuredangle(MB, MC)$.',
          'For the second angle, $\\measuredangle(MA, AB) = \\measuredangle(MA, AP) = \\measuredangle(MD, DP) = \\measuredangle(MD, DC)$ (using $M, P, A, D$ concyclic).',
          'Thus $\\triangle MAB \\sim \\triangle MDC$ directly, so $M$ is the spiral similarity centre sending $(A, B) \\mapsto (D, C)$.',
        ],
      },
      {
        id: 'hs-6',
        title: 'Mixtilinear chord through arc midpoint',
        difficulty: 'Hard',
        statement:
          'In $\\triangle ABC$, a circle $\\omega$ is tangent to sides $AB, AC$ at $D, E$ and internally tangent to $(ABC)$ at $T$. Prove that line $TD$ meets $(ABC)$ again at the midpoint of arc $AB$ not containing $C$.',
        hints: [
          'Consider the positive homothety $\\mathcal{H}$ centred at $T$ sending $\\omega$ onto $(ABC)$.',
          'Find the image of the tangent line $AB$ at $D$.',
          'Identify the point on $(ABC)$ whose tangent is parallel to $AB$ on the side of $\\omega$.',
        ],
        solution: [
          'Let $\\mathcal{H}$ be the positive homothety centred at $T$ sending $\\omega$ onto $(ABC)$.',
          'Because $AB$ is tangent to $\\omega$ at $D$, its image $\\mathcal{H}(AB)$ is a line parallel to $AB$ tangent to $(ABC)$ at $D\' = \\mathcal{H}(D)$.',
          'Since $\\omega$ touches side $AB$ from the $C$-side, the ray from the centre of $\\omega$ to $D$ points away from $C$, so the parallel tangent touches $(ABC)$ at the midpoint of arc $AB$ not containing $C$.',
          'By definition of homothety, $T, D, D\'$ are collinear.',
        ],
      },
    ],
    goDeeper: {
      heading: 'Go deeper: Möbius normal forms & loxodromic maps',
      summary:
        'A spiral similarity $f(z) = S + \\lambda(z - S)$ is the affine special case of a loxodromic Möbius map with one fixed point locked at $\\infty$.',
      links: [
        {
          label: 'Basics 03: Möbius vs Inversion',
          description: 'See why spiral similarities preserve oriented angle sign.',
          target: { kind: 'basic', basicId: 'mobius-vs-inversion' },
        },
        {
          label: 'Section 4.1: Spiral Similarity & Conjugacy',
          description: 'Explore elliptic, hyperbolic, loxodromic, and parabolic normal forms.',
          target: { kind: 'subsection', subsectionId: 'fixed-point-classes' },
        },
      ],
    },
  },
  {
    id: 'inversion-basics',
    stage: 'transformations',
    order: '3',
    navLabel: 'Inversion basics',
    title: 'Inversion basics',
    summary:
      'Master the four rules of circle inversion: what happens to lines, circles, angles, and distances when you flip the plane inside out.',
    goals: [
      'Apply the definition $OX \\cdot OX\' = R^2$ and recognize fixed points.',
      'Know all four circle/line mapping rules without hesitation.',
      'Use the distance formula $A\'B\' = R^2 \\cdot AB / (OA \\cdot OB)$ accurately.',
    ],
    prerequisites: ['Module 1 (Angle chasing & cyclics)', 'Module 2 (Power of a point)'],
    lesson: [
      {
        heading: 'The four mapping rules',
        body: [
          'Inversion in $\\Gamma(O, R)$ maps $X \\neq O$ to $X\'$ on ray $OX$ with $OX \\cdot OX\' = R^2$, and swaps $O \\leftrightarrow \\infty$.',
          '1. Line through $O$ $\\leftrightarrow$ itself.  2. Line not through $O$ $\\leftrightarrow$ circle through $O$.  3. Circle not through $O$ $\\leftrightarrow$ circle not through $O$.  4. Points on $\\Gamma$ stay fixed; circles orthogonal to $\\Gamma$ stay fixed as sets.',
        ],
      },
      {
        heading: 'Angles and distances',
        body: [
          'Inversion preserves angle magnitudes and reverses orientation: $\\measuredangle(\\gamma_1\', \\gamma_2\') = -\\measuredangle(\\gamma_1, \\gamma_2)$ at every finite intersection $P \\neq O$. In particular, tangency is always preserved.',
          'For any $A, B \\neq O$, similar triangles $\\triangle OAB \\sim \\triangle OB\'A\'$ give $A\'B\' = \\dfrac{R^2 \\cdot AB}{OA \\cdot OB}$.',
        ],
      },
    ],
    linkedLabId: 'lab-inversion-choice',
    linkedLabLabel: 'Open Guided Lab 2: Inversion centre & radius',
    workedExample: {
      title: 'Ptolemy’s inequality (and theorem) in three lines',
      statement:
        'For any four points $A, B, C, D$ in the plane, prove that $AB \\cdot CD + BC \\cdot AD \\ge AC \\cdot BD$, with equality if and only if $A, B, C, D$ lie on a circle or line in that order.',
      steps: [
        'If $D$ coincides with $A, B,$ or $C$, equality holds trivially. Otherwise invert in a circle centred at $D$ of radius $R = 1$, mapping $A, B, C \\mapsto A\', B\', C\'$.',
        'By the triangle inequality, $A\'B\' + B\'C\' \\ge A\'C\'$, with equality iff $B\'$ lies on segment $A\'C\'$.',
        'Substitute $A\'B\' = AB/(DA\\cdot DB)$, $B\'C\' = BC/(DB\\cdot DC)$, and $A\'C\' = AC/(DA\\cdot DC)$.',
        'Multiply through by $DA\\cdot DB\\cdot DC > 0$ to obtain $AB\\cdot CD + BC\\cdot AD \\ge AC\\cdot BD$. Equality holds iff $B\'$ lies on segment $A\'C\'$, i.e. iff $A, B, C, D$ lie in that cyclic order on a circle or line.',
      ],
    },
    problems: [
      {
        id: 'ib-1',
        title: 'Fixed circle condition',
        difficulty: 'Easy',
        statement:
          'A circle $\\omega$ passes through two distinct points $P$ and $P\'$ that are inverses of each other with respect to $\\Gamma(O, R)$. Prove that $\\omega$ is orthogonal to $\\Gamma$.',
        hints: [
          'Compute $\\operatorname{Pow}(O, \\omega)$ using the collinear triple $(O, P, P\')$.',
          'Show $\\operatorname{Pow}(O, \\omega) = OP \\cdot OP\' = R^2 > 0$.',
          'Let $OT$ be a tangent from $O$ to $\\omega$ and verify $T \\in \\Gamma$.',
        ],
        solution: [
          'Because $O, P, P\'$ lie on a ray from $O$ and $OP \\cdot OP\' = R^2$, we have $\\operatorname{Pow}(O, \\omega) = R^2 > 0$.',
          'Hence $O$ lies outside $\\omega$, and the tangent length from $O$ to $\\omega$ is $R$.',
          'Let $T \\in \\omega$ be a tangency point from $O$. Then $OT = R$, so $T \\in \\Gamma$, and $OT$ is perpendicular to the radius of $\\omega$ at $T$. Thus $\\omega \\perp \\Gamma$.',
        ],
      },
      {
        id: 'ib-2',
        title: 'Image of the centre of a circle',
        difficulty: 'Easy',
        statement:
          'Circle $\\omega(C, r)$ ($r > 0$) does not pass through $O$. Under inversion in $\\Gamma(O, R)$, prove that the image $C\'$ of $C$ is never the centre of $\\omega\'$.',
        hints: [
          'Let line $OC$ cut $\\omega$ at $X$ and $Y$.',
          'Explain why $X\'Y\'$ must be a diameter of $\\omega\'$.',
          'Compare the midpoint $\\frac{1}{2}\\left(\\frac{R^2}{d-r} + \\frac{R^2}{d+r}\\right)$ with $\\frac{R^2}{d}$.',
        ],
        solution: [
          'Line $OC$ is fixed by inversion and meets $\\omega$ orthogonally at $X$ and $Y$, at signed positions $d - r$ and $d + r$ along line $OC$ (where $d = OC \\neq r$).',
          'By conformality, $\\omega\'$ meets line $OC$ orthogonally at $X\'$ and $Y\'$, so $X\'Y\'$ is a diameter of $\\omega\'$.',
          'The centre of $\\omega\'$ is the midpoint of $X\'Y\'$, at signed position $\\frac{1}{2}\\left(\\frac{R^2}{d-r} + \\frac{R^2}{d+r}\\right) = \\frac{R^2 d}{d^2 - r^2}$.',
          'If $r > 0$ and $d > 0$, then $\\frac{R^2 d}{d^2 - r^2} \\neq \\frac{R^2}{d} = OC\'$ (since $d^2 - r^2 < d^2$). If $d = 0$, then $O = C$ so $C\' = \\infty$, while $\\omega\'$ is concentric with $\\omega$ and has finite centre $O$.',
        ],
      },
      {
        id: 'ib-3',
        title: 'Fixing two disjoint circles simultaneously',
        difficulty: 'Medium',
        statement:
          'Two disjoint circles $\\omega_1, \\omega_2$ are given, and $O$ is a point on their radical axis lying outside both. Set $R = \\sqrt{\\operatorname{Pow}(O, \\omega_1)}$. Prove that inversion in $\\Gamma(O, R)$ fixes both $\\omega_1$ and $\\omega_2$ as sets.',
        hints: [
          'Because $O$ is on the radical axis, compare $R$ with the tangent length from $O$ to $\\omega_2$.',
          'Show $\\Gamma(O, R)$ is orthogonal to both $\\omega_1$ and $\\omega_2$.',
          'Use the rule that circles orthogonal to the inversion circle map to themselves.',
        ],
        solution: [
          'Since $O$ lies on the radical axis outside both circles, the tangent lengths from $O$ to $\\omega_1$ and $\\omega_2$ are both equal to $R$.',
          'Therefore $\\Gamma(O, R)$ meets both $\\omega_1$ and $\\omega_2$ orthogonally (at their respective tangency points from $O$).',
          'Any circle orthogonal to $\\Gamma(O, R)$ is mapped to itself by inversion in $\\Gamma$, so both $\\omega_1$ and $\\omega_2$ stay fixed setwise (their inner and outer arcs swap).',
        ],
      },
      {
        id: 'ib-4',
        title: 'Three circles through a common point',
        difficulty: 'Medium',
        statement:
          'Three circles $\\omega_1, \\omega_2, \\omega_3$ all pass through $O$ and meet pairwise again at three distinct points $A, B, C$. Prove that the angles between the circles at $O$ equal the angles of $\\triangle A\'B\'C\'$, where $A\', B\', C\'$ are the images of $A, B, C$ under inversion at $O$.',
        hints: [
          'Invert in any circle centred at $O$.',
          'Identify the images of $\\omega_1, \\omega_2, \\omega_3$ as straight lines $\\ell_1, \\ell_2, \\ell_3$.',
          'Explain why each line $\\ell_i$ is parallel to the tangent to $\\omega_i$ at $O$.',
        ],
        solution: [
          'Under inversion at $O$, each circle $\\omega_i$ through $O$ maps to a straight line $\\ell_i$ not through $O$, perpendicular to the diameter of $\\omega_i$ through $O$.',
          'The tangent to $\\omega_i$ at $O$ is also perpendicular to that diameter, so $\\ell_i$ is parallel to the tangent to $\\omega_i$ at $O$.',
          'The pairwise intersections $A\', B\', C\'$ of $\\ell_1, \\ell_2, \\ell_3$ form $\\triangle A\'B\'C\'$, whose angles match the angles between the lines $\\ell_i$—and hence the angles between the circles $\\omega_i$ at $O$.',
        ],
      },
      {
        id: 'ib-5',
        title: 'Tangent circles in a Pappus chain',
        difficulty: 'Medium',
        statement:
          'Two circles $\\omega_1, \\omega_2$ are internally tangent at $T$. Two smaller circles $\\gamma_1, \\gamma_2$ are each tangent to both $\\omega_1$ and $\\omega_2$ and externally tangent to each other at $P$. Prove that under inversion at $T$, the circles $\\gamma_1\', \\gamma_2\'$ are congruent and $P\'$ lies on the midline between $\\omega_1\'$ and $\\omega_2\'$.',
        hints: [
          'Invert in a circle centred at $T$.',
          'What do $\\omega_1$ and $\\omega_2$ become?',
          'Compare the diameters of $\\gamma_1\'$ and $\\gamma_2\'$ with the distance between those two parallel lines.',
        ],
        solution: [
          'Inverting at $T$ sends $\\omega_1$ and $\\omega_2$ to two parallel lines $\\ell_1$ and $\\ell_2$, separated by some distance $h > 0$.',
          'Since $\\gamma_1$ and $\\gamma_2$ do not pass through $T$ and are tangent to both $\\omega_1, \\omega_2$, their images $\\gamma_1\'$ and $\\gamma_2\'$ are circles trapped between $\\ell_1$ and $\\ell_2$ and tangent to both.',
          'Each circle therefore has diameter $h$ (radius $h/2$), so they are congruent and their centres lie on the midline parallel to $\\ell_1, \\ell_2$. Their tangency point $P\'$ is the midpoint of the segment joining those centres, so $P\'$ lies on that midline.',
        ],
      },
      {
        id: 'ib-6',
        title: 'Inversion preserves absolute cross-ratio',
        difficulty: 'Hard',
        statement:
          'Let $A, B, C, D$ be four distinct points not equal to $O$. Invert at $O$ with radius $R$, obtaining $A\', B\', C\', D\'$. Prove algebraically that $\\dfrac{A\'B\' \\cdot C\'D\'}{A\'D\' \\cdot B\'C\'} = \\dfrac{AB \\cdot CD}{AD \\cdot BC}$.',
        hints: [
          'Apply the inversion distance formula to all four segments.',
          'Collect the powers of $R^2$ and the products $OA \\cdot OB \\cdot OC \\cdot OD$.',
          'Note that in $\\mathbb{C}$, inversion actually conjugates the complex cross-ratio: $\\lambda \\mapsto \\bar{\\lambda}$, preserving both $|\\lambda|$ and reality.',
        ],
        solution: [
          'Substituting $X\'Y\' = R^2 \\cdot XY / (OX \\cdot OY)$ into all four lengths yields:',
          '$\\dfrac{A\'B\' \\cdot C\'D\'}{A\'D\' \\cdot B\'C\'} = \\dfrac{\\frac{R^2 AB}{OA\\cdot OB} \\cdot \\frac{R^2 CD}{OC\\cdot OD}}{\\frac{R^2 AD}{OA\\cdot OD} \\cdot \\frac{R^2 BC}{OB\\cdot OC}} = \\dfrac{AB \\cdot CD}{AD \\cdot BC}$.',
          'Every factor of $R^2$ and every distance from $O$ cancels cleanly. (In complex coordinates, inversion sends $\\lambda \\mapsto \\bar{\\lambda}$, so both $|\\lambda|$ and the concyclicity condition $\\lambda \\in \\mathbb{R}$ are preserved.)',
        ],
      },
    ],
    goDeeper: {
      heading: 'Go deeper: inversion as anti-holomorphic reflection',
      summary:
        'In the Hermitian matrix model, inversion across a cline $\\Gamma$ is the single matrix formula $H \\mapsto \\Gamma \\bar{H} \\Gamma$, unifying line reflections and circle inversions.',
      links: [
        {
          label: 'Basics 02: Clines',
          description: 'Understand why circles and lines obey the same four rules.',
          target: { kind: 'basic', basicId: 'clines' },
        },
        {
          label: 'Section 1.2: Conformal Angles',
          description: 'Compare orientation-preserving Möbius maps with orientation-reversing inversions.',
          target: { kind: 'subsection', subsectionId: 'conformal-angles' },
        },
      ],
    },
  },
];
