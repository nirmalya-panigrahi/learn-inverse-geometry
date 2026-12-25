import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MathText } from './components/MathText';
import App from './App';

describe('Inverse geometry integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
  });
  it('Blue Pill: renders Inverse geometry brand, 8 modules, 5 labs, and hero tilt demo', () => {
    render(<App />);
    expect(screen.getAllByText('Inverse geometry').length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole('heading', { name: /Circles and lines are the same shape\./i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Eight-module curriculum/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Five guided interactive labs/i })).toBeInTheDocument();

    const tiltSlider = screen.getByLabelText(/Tilt the circle toward/i);
    fireEvent.change(tiltSlider, { target: { value: '90' } });
    expect(screen.getByText(/Flat view: Line \(a = 0\)/i)).toBeInTheDocument();
  });

  it('Blue Pill: navigates curriculum modules, reveals 3 layered hints, toggles solutions, and expands Go deeper', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Start Module 1/i }));
    expect(
      screen.getByRole('heading', { name: /Angle chasing and cyclic quadrilaterals/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Practice problems \(6\)/i)).toBeInTheDocument();

    // Progressive 3 layered hints on first problem
    await user.click(screen.getAllByRole('button', { name: /Show hint 1 of 3/i })[0]);
    expect(screen.getByText(/Hint 1:/i)).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: /Show hint 2 of 3/i })[0]);
    expect(screen.getByText(/Hint 2:/i)).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: /Show hint 3 of 3/i })[0]);
    expect(screen.getByText(/Hint 3:/i)).toBeInTheDocument();
    expect(screen.getByText(/All 3 hints revealed/i)).toBeInTheDocument();

    // Hidden solution toggle
    await user.click(screen.getAllByRole('button', { name: /Show solution/i })[0]);
    expect(screen.getByText(/both claims hold trivially/i)).toBeInTheDocument();

    // Optional Go deeper panel
    await user.click(screen.getByRole('button', { name: /Go deeper: cross-ratios/i }));
    expect(screen.getByRole('button', { name: /Basics 04: Cross-Ratio/i })).toBeInTheDocument();

    // Navigate to Module 6 via sidebar
    const nav = screen.getByRole('navigation', { name: /Course navigation/i });
    await user.click(within(nav).getByRole('button', { name: /6\s*√bc inversion/i }));
    expect(screen.getByText(/Module 6 of 8/i)).toBeInTheDocument();
  });

  it('Blue Pill: opens all 5 guided labs and verifies predict feedback & degenerate warnings', async () => {
    const user = userEvent.setup();
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /Course navigation/i });

    // Lab 1: Inversion choice
    await user.click(within(nav).getByRole('button', { name: /L1\s*Inversion centre & radius/i }));
    expect(screen.getByText(/Guided Lab 1/i)).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: /It becomes a straight line not passing through/i }),
    );
    expect(screen.getByText(/Spot on\./i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Snap O onto ω/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/opens into a straight line/i);

    // Lab 2: sqrt(bc) inversion
    await user.click(within(nav).getByRole('button', { name: /L2\s*√bc inversion/i }));
    expect(screen.getByText(/Guided Lab 2/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Test b = c/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/Isosceles case/i);

    // Lab 3: Power & radical axes
    await user.click(within(nav).getByRole('button', { name: /L3\s*Power & radical axes/i }));
    expect(screen.getByText(/Guided Lab 3/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Collinear centres/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/collinear/i);

    // Lab 4: Poles & polars
    await user.click(within(nav).getByRole('button', { name: /L4\s*Poles & polars/i }));
    expect(screen.getByText(/Guided Lab 4/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /P at O/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/line at infinity/i);

    // Lab 5: Homothety & spiral
    await user.click(within(nav).getByRole('button', { name: /L5\s*Homothety & spiral/i }));
    expect(screen.getByText(/Guided Lab 5/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'translation' }));
    expect(screen.getByRole('status')).toHaveTextContent(/pure translation/i);
  });

  it('Blue Pill: accesses projective primers and sphere/matrix subsections under Go deeper', async () => {
    const user = userEvent.setup();
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /Course navigation/i });

    await user.click(within(nav).getByRole('button', { name: /Go deeper \(Projective & Sphere\)/i }));
    await user.click(within(nav).getByRole('button', { name: /01\s*Extended plane/i }));
    expect(
      screen.getByRole('heading', { name: /What is the Extended Complex Plane\?/i }),
    ).toBeInTheDocument();

    // Expand section 1 & check Matrix inspector + degenerate limit banner
    await user.click(within(nav).getByRole('button', { name: /1\.\s*Clines & Cross-Ratio/i }));
    await user.click(within(nav).getByRole('button', { name: /1\.1\s*Cross-ratio reality/i }));
    await user.click(screen.getByRole('button', { name: 'Matrix' }));
    expect(screen.getByText(/Hermitian & Riemann Sphere Representation/i)).toBeInTheDocument();

    const slider = screen.getByLabelText(/Degenerate limit/i);
    fireEvent.change(slider, { target: { value: '1' } });
    expect(screen.getByText(/Limit reached/i)).toBeInTheDocument();

    // Expand section 3 -> Feuerbach corrected proof
    await user.click(within(nav).getByRole('button', { name: /3\.\s*Reflection/i }));
    await user.click(within(nav).getByRole('button', { name: /3\.1\s*Schwarz reflection/i }));
    expect(
      screen.getByRole('heading', { name: /Feuerbach’s Theorem via Inversion at Midpoint M/i }),
    ).toBeInTheDocument();
  });

  it('Red Pill: mobile sidebar drawer opens cleanly and switches to a Go deeper basic page', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Open navigation menu/i }));
    const navs = screen.getAllByRole('navigation', { name: /Course navigation/i });
    expect(navs.length).toBe(2);
    await user.click(
      within(navs[1]).getByRole('button', { name: /Go deeper \(Projective & Sphere\)/i }),
    );
    await user.click(within(navs[1]).getByRole('button', { name: /04\s*Cross-ratio/i }));
    expect(
      screen.getByRole('heading', { name: /Cross-Ratio: A Four-Point Circle Detector/i }),
    ).toBeInTheDocument();
  });

  it('renders MathText bold and italic formatting while keeping math asterisks intact', () => {
    const { container } = render(
      <MathText text="**General case $b \neq c$:** invert $A^*$ into *two* circles." />,
    );
    expect(container.querySelector('strong')).toBeTruthy();
    expect(container.querySelector('strong')?.textContent).toContain('General case');
    expect(container.querySelector('em')?.textContent).toBe('two');
    expect(container.textContent).not.toContain('**');
    expect(container.querySelectorAll('.katex').length).toBeGreaterThanOrEqual(2);
  });

  it('restores a module route from URL hash on mount and ignores unknown hashes', () => {
    window.location.hash = '#/module/sqrt-bc-inversion';
    const { unmount } = render(<App />);
    expect(screen.getByText(/Module 6 of 8/i)).toBeInTheDocument();
    unmount();

    window.location.hash = '#/module/does-not-exist';
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Circles and lines are the same shape\./i }),
    ).toBeInTheDocument();
  });

  it('persists solved problem progress in localStorage and shows it on the home card', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Start Module 1/i }));
    const markBtn = screen.getAllByRole('button', { name: /Mark solved/i })[0];
    await user.click(markBtn);

    expect(screen.getByText(/1 \/ 6 solved/i)).toBeInTheDocument();
    expect(window.localStorage.getItem('inverse-geometry:solved-v1')).toContain('"ac-1"');

    // Navigate back home via brand button and confirm solved count appears on card
    await user.click(screen.getAllByRole('button', { name: 'Inverse geometry' })[0]);
    expect(screen.getByText(/1 \/ 6 solved/i)).toBeInTheDocument();
  });

  it('renders slider labels cleanly without escaped backslashes or smashed words', async () => {
    const user = userEvent.setup();
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /Course navigation/i });

    await user.click(within(nav).getByRole('button', { name: /L1\s*Inversion centre & radius/i }));
    const lab1Label = document.querySelector('label[for="lab1-omega-r"]');
    expect(lab1Label?.querySelector('.katex')).toBeTruthy();
    expect(lab1Label?.querySelector('.katex-error')).toBeNull();
    expect(lab1Label?.querySelector('.katex-html')?.textContent).toBe('r(ω)');

    await user.click(within(nav).getByRole('button', { name: /Go deeper \(Projective & Sphere\)/i }));
    await user.click(within(nav).getByRole('button', { name: /4\.\s*Möbius/i }));
    await user.click(within(nav).getByRole('button', { name: /4\.1\s*Fixed-point classes/i }));
    const logModLabel = document.querySelector('label[for="mobius-logmod"]');
    expect(logModLabel?.querySelector('.katex')).toBeTruthy();
    expect(logModLabel?.querySelector('.katex-error')).toBeNull();
    expect(logModLabel?.querySelector('.katex-html')?.textContent).toBe('ln∣λ∣');

    const argLabel = document.querySelector('label[for="mobius-arg"]');
    expect(argLabel?.querySelector('.katex')).toBeTruthy();
    expect(argLabel?.querySelector('.katex-error')).toBeNull();
    expect(argLabel?.querySelector('.katex-html')?.textContent).toBe('argλ');
  });
});
