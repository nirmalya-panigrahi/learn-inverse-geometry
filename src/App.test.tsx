import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Inverse geometry integration', () => {
  it('Blue Pill: renders Inverse geometry brand, sidebar navigation, and hero demo', () => {
    render(<App />);
    expect(screen.getAllByText('Inverse geometry').length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole('heading', { name: /Circles and lines are the same shape\./i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /Course navigation/i })).toBeInTheDocument();

    const tiltSlider = screen.getByLabelText(/Tilt the circle toward/i);
    fireEvent.change(tiltSlider, { target: { value: '90' } });
    expect(screen.getByText(/Flat view: Line \(a = 0\)/i)).toBeInTheDocument();
  });

  it('Blue Pill: steps through dedicated Basics pages with interactive demos', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Start the basics/i }));
    expect(
      screen.getByRole('heading', { name: /What is the Extended Complex Plane\?/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Next basic idea/i }));
    expect(
      screen.getByRole('heading', { name: /Why Lines and Circles Are the Same Shape/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Next basic idea/i }));
    expect(
      screen.getByRole('heading', { name: /One Tiny Equation for Every Circle and Line/i }),
    ).toBeInTheDocument();
    const aSlider = screen.getByLabelText(/Leading coefficient a/i);
    fireEvent.change(aSlider, { target: { value: '0' } });
    expect(screen.getByText(/Straight line \(a = 0\)/i)).toBeInTheDocument();
  });

  it('Blue Pill: navigates subsections in the sidebar and toggles Olympiad worked proofs', async () => {
    const user = userEvent.setup();
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /Course navigation/i });

    // Open 1.2 Conformal angles -> Ptolemy's Theorem proof
    await user.click(within(nav).getByRole('button', { name: /1\.2\s*Conformal angles/i }));
    expect(
      screen.getByRole('heading', { name: /Ptolemy’s Theorem & Equality Case via Inversion/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Show proof/i }));
    expect(screen.getByText(/Multiply through by/i)).toBeInTheDocument();

    // Open 2.3 Steiner & Pappus
    await user.click(within(nav).getByRole('button', { name: /2\.3\s*Steiner & Pappus/i }));
    expect(
      screen.getByRole('heading', { name: /Pappus Chain Theorem in the Arbelos/i }),
    ).toBeInTheDocument();

    // Expand 3. Reflection -> Feuerbach's Theorem
    await user.click(within(nav).getByRole('button', { name: /3\.\s*Reflection/i }));
    await user.click(within(nav).getByRole('button', { name: /3\.1\s*Schwarz reflection/i }));
    expect(
      screen.getByRole('heading', { name: /Feuerbach’s Theorem via Inversion at Midpoint M/i }),
    ).toBeInTheDocument();

    // Expand 5. Olympiad Engines -> Miquel
    await user.click(within(nav).getByRole('button', { name: /5\.\s*Olympiad Engines/i }));
    await user.click(within(nav).getByRole('button', { name: /5\.1\s*Miquel 6-circle lift/i }));
    expect(
      screen.getAllByRole('heading', { name: /Miquel’s Six-Circle Theorem/i }).length,
    ).toBeGreaterThanOrEqual(2);
  });

  it('Blue Pill: toggles Matrix inspector, view modes, and Coaxal pencil family presets', async () => {
    const user = userEvent.setup();
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /Course navigation/i });

    await user.click(within(nav).getByRole('button', { name: /1\.1\s*Cross-ratio reality/i }));
    await user.click(screen.getByRole('button', { name: 'Matrix' }));
    expect(screen.getByText(/Hermitian & Riemann Sphere Representation/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Sphere' }));
    expect(
      screen.queryByLabelText(/Cross-ratio extended complex plane canvas/i),
    ).not.toBeInTheDocument();

    await user.click(within(nav).getByRole('button', { name: /2\.1\s*Pencil trichotomy/i }));
    await user.click(screen.getByRole('button', { name: 'Parabolic' }));
    expect(screen.getByText(/Parabolic \(tangent\)/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Hyperbolic' }));
    expect(screen.getByText(/Hyperbolic \(non-intersecting\)/i)).toBeInTheDocument();
  });

  it('Red Pill: pushing degenerate limit to 100% triggers limit banner and parabolic preset loads at tau = 4', async () => {
    const user = userEvent.setup();
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /Course navigation/i });

    await user.click(within(nav).getByRole('button', { name: /1\.1\s*Cross-ratio reality/i }));
    const slider = screen.getByLabelText(/Degenerate limit/i);
    fireEvent.change(slider, { target: { value: '1' } });
    expect(screen.getByText(/Limit reached/i)).toBeInTheDocument();

    await user.click(within(nav).getByRole('button', { name: /4\.\s*Möbius Forms/i }));
    await user.click(within(nav).getByRole('button', { name: /4\.2\s*Parabolic limit/i }));
    expect(screen.getAllByText(/Parabolic limit/i).length).toBeGreaterThanOrEqual(1);
  });

  it('Red Pill: mobile sidebar drawer opens cleanly and switches to a basic concept page', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Open navigation menu/i }));
    const navs = screen.getAllByRole('navigation', { name: /Course navigation/i });
    expect(navs.length).toBe(2);
    await user.click(within(navs[1]).getByRole('button', { name: /04\s*Cross-ratio/i }));
    expect(
      screen.getByRole('heading', { name: /Cross-Ratio: A Four-Point Circle Detector/i }),
    ).toBeInTheDocument();
  });
});
