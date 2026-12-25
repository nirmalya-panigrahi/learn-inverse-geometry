export type BasicId =
  | 'extended-plane'
  | 'clines'
  | 'hermitian-matrix'
  | 'cross-ratio'
  | 'mobius-vs-inversion'
  | 'coaxal-pencils';

export interface BasicPageContent {
  id: BasicId;
  order: string;
  navLabel: string;
  title: string;
  symbolTex: string;
  oneLineIdea: string;
  explanation: string[];
  keyTakeaway: string;
  tryItPrompt: string;
  nextBasicId?: BasicId;
  jumpSectionId?:
    | 'cline-cross-ratio'
    | 'orthogonality-coaxal-pencils'
    | 'inversion-reductions-symmetry'
    | 'mobius-conjugacy-fixed-points'
    | 'olympiad-configuration-engines';
}

export const BASIC_PAGES: BasicPageContent[] = [
  {
    id: 'extended-plane',
    order: '01',
    navLabel: 'Extended plane',
    title: 'What is the Extended Complex Plane?',
    symbolTex: '\\widehat{\\mathbb{C}} = \\mathbb{C} \\cup \\{\\infty\\}',
    oneLineIdea: 'Take the flat number plane, bend it around a globe, and call the North Pole infinity.',
    explanation: [
      'Normally, complex numbers $z = x + iy$ live on a flat sheet that goes on forever in every direction. That makes talking about “where a very long line goes” awkward.',
      'To fix this, place a unit sphere $\\mathbb{S}^2$ centered at the origin and draw a straight ray from the North Pole $N = (0, 0, 1)$ through any flat point $z$ on the table. Where the ray hits the sphere is $z$’s home on the globe.',
      'As $z$ walks farther away in *any* direction—east, north, or diagonally—its dot on the sphere creeps closer to the exact same North Pole $N$. So we add just one single point $\\infty$ to the plane and call the sphere $\\widehat{\\mathbb{C}}$.',
    ],
    keyTakeaway: 'On the Riemann sphere $\\mathbb{S}^2$, $\\infty$ is an ordinary point just like $0$ or $1$.',
    tryItPrompt: 'Drag the distance slider to push $z$ away from $0$ and watch its lifted point approach $N(\\infty)$.',
    nextBasicId: 'clines',
  },
  {
    id: 'clines',
    order: '02',
    navLabel: 'Lines as circles',
    title: 'Why Lines and Circles Are the Same Shape',
    symbolTex: '\\text{Cline} = \\{\\text{circles}\\} \\cup \\{\\text{lines through } \\infty\\}',
    oneLineIdea: 'A straight line is simply a circle on the sphere that happens to pass through the North Pole.',
    explanation: [
      'Slice the Riemann sphere with any flat plane in 3D space. The cut always makes a perfect circle on the sphere.',
      'If that circle *misses* the North Pole $N(\\infty)$, shining a ray from $N$ casts a finite circle onto the flat table. If the circle *touches* $N(\\infty)$, the point at the pole shoots out to infinity, so the shadow unrolls into a perfectly straight line.',
      'Geometers use one short word—**cline** (short for *circle or line*)—so we never need separate theorems for lines and circles.',
    ],
    keyTakeaway: 'Every straight line is a closed circle passing through $\\infty$.',
    tryItPrompt: 'Slide the tilt angle toward $90^\\circ$ until the circle hits $N(\\infty)$ and straightens into a line.',
    nextBasicId: 'hermitian-matrix',
  },
  {
    id: 'hermitian-matrix',
    order: '03',
    navLabel: 'Hermitian matrix',
    title: 'One Tiny Equation for Every Circle and Line',
    symbolTex: 'H = \\begin{pmatrix} a & \\bar{b} \\\\ b & c \\end{pmatrix}',
    oneLineIdea: 'A $2\\times 2$ grid of numbers stores any circle or line without ever dividing by zero.',
    explanation: [
      'Normally you write a circle as $(x-h)^2 + (y-k)^2 = r^2$ and a line as $px + qy = d$. They look completely different, so switching between them feels clumsy.',
      'In complex numbers, **every** circle and **every** line fits inside one equation: $a|z|^2 + bz + \\bar{b}\\bar{z} + c = 0$, where $a, c$ are real numbers and $b$ is a complex number.',
      'If $a \\neq 0$, the equation draws a circle with center $-\\bar{b}/a$. When $a$ reaches $0$, the $|z|^2$ term vanishes and the exact same equation smoothly draws a straight line!',
    ],
    keyTakeaway: 'Non-zero $a$ gives a circle; setting $a = 0$ gives a line—no separate formula needed.',
    tryItPrompt: 'Drag $a$ down to $0$ and watch the curved circle flatten smoothly into a straight line.',
    nextBasicId: 'cross-ratio',
  },
  {
    id: 'cross-ratio',
    order: '04',
    navLabel: 'Cross-ratio',
    title: 'Cross-Ratio: A Four-Point Circle Detector',
    symbolTex: '(z_1, z_2; z_3, z_4) = \\frac{(z_1 - z_3)(z_2 - z_4)}{(z_1 - z_4)(z_2 - z_3)}',
    oneLineIdea: 'Feed four points into one fraction; if the imaginary part is $0$, they share a circle or line.',
    explanation: [
      'In triangle geometry, proving four points are concyclic usually takes a chain of angle chases. The **cross-ratio** replaces the whole chase with one number $\\lambda = (z_1, z_2; z_3, z_4)$.',
      'Every Möbius transformation preserves the cross-ratio $\\lambda = (z_1, z_2; z_3, z_4)$ exactly. A circle inversion conjugates it instead—sending $\\lambda \\mapsto \\bar{\\lambda}$. Because a real number equals its own conjugate ($\\bar{\\lambda} = \\lambda$), real cross-ratios stay real under inversion, while non-real cross-ratios flip the sign of their imaginary part.',
      'If $\\lambda$ is a purely real number ($\\operatorname{Im}\\lambda = 0$), all four points are guaranteed to lie on one cline (either one circle or one straight line). If $\\lambda = -1$, the quadruple is called **harmonic**—the most famous special case in Olympiads.',
    ],
    keyTakeaway: '$\\operatorname{Im}(z_1, z_2; z_3, z_4) = 0 \\iff z_1, z_2, z_3, z_4$ lie on one circle or line.',
    tryItPrompt: 'Slide $z_4$ around and watch $\\operatorname{Im}(\\lambda)$ hit $0$ exactly when $z_4$ lands on the circle.',
    nextBasicId: 'mobius-vs-inversion',
  },
  {
    id: 'mobius-vs-inversion',
    order: '05',
    navLabel: 'Möbius vs inversion',
    title: 'Angles Stay the Same—Only Left and Right Can Flip',
    symbolTex: '\\theta_{\\text{Möbius}} = +\\theta, \\qquad \\theta_{\\text{inversion}} = -\\theta',
    oneLineIdea: 'Möbius maps keep clockwise/counterclockwise direction; inversions flip it like a mirror.',
    explanation: [
      'When two curves cross, they meet at an angle $\\theta$. Both **Möbius maps** ($z \\mapsto \\frac{az+b}{cz+d}$) and **circle inversions** ($z \\mapsto O + \\frac{R^2}{\\bar{z}-\\bar{O}}$) preserve the *size* $|\\theta|$ of every angle.',
      'The difference is handedness: a Möbius map slides and spins shapes on the sphere smoothly, so a counterclockwise turn stays counterclockwise. An inversion acts like a reflection in a curved mirror, turning every counterclockwise turn clockwise.',
      'In particular, if two circles cross at $90^\\circ$ (orthogonal) or kiss at $0^\\circ$ (tangent), they stay orthogonal or tangent after *any* combination of Möbius maps and inversions.',
    ],
    keyTakeaway: 'Magnitude $|\\theta|$ always survives; check whether your map is a mirror before writing directed angles.',
    tryItPrompt: 'Toggle between Möbius and Inversion to see the green $+\\theta$ wedge mirror into a red $-\\theta$ wedge.',
    nextBasicId: 'coaxal-pencils',
  },
  {
    id: 'coaxal-pencils',
    order: '06',
    navLabel: 'Coaxal pencils',
    title: 'Coaxal Pencils & the Radical Axis',
    symbolTex: 'H(\\lambda) = (1 - \\lambda)H_1 + \\lambda H_2',
    oneLineIdea: 'Blending two circle equations gives a whole family of circles sharing one straight line.',
    explanation: [
      'Pick any two circles $H_1$ and $H_2$. If you average their Hermitian equations using a slider $\\lambda$, every blend $H(\\lambda) = (1 - \\lambda)H_1 + \\lambda H_2$ draws a brand-new circle belonging to the same **coaxal pencil**.',
      'At one special value of $\\lambda$, the $|z|^2$ terms cancel out ($a = 0$). That single straight member is the **radical axis**—the exact set of points having equal power to both circles.',
      'Depending on whether $H_1$ and $H_2$ cross, kiss, or miss each other, the pencil is **elliptic** (2 shared points), **parabolic** (1 tangent point), or **hyperbolic** (no shared points, but 2 hidden limiting points $p, p^*$).',
    ],
    keyTakeaway: 'The radical axis is simply the unique straight line inside the family $H(\\lambda)$.',
    tryItPrompt: 'Scrub $\\lambda$ between $0$ and $1$ and notice the exact moment the circle flattens into the amber radical axis.',
    jumpSectionId: 'cline-cross-ratio',
  },
];
