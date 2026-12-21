import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Inversive & Möbius Geometry Studio integration', () => {
  it('Blue Pill: renders Hero Primer home page with interactive sphere-to-line demo and glossary', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Circles and lines are the same shape\./i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Six terms you need before diving in/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Flat view: Circle/i)).toBeInTheDocument();

    const tiltSlider = screen.getByLabelText(/Tilt the circle toward/i);
    fireEvent.change(tiltSlider, { target: { value: '90' } });
    expect(screen.getByText(/Flat view: Line \(a = 0\)/i)).toBeInTheDocument();
  });

  it('Blue Pill: enters Cross-Ratio lab from hero CTA and returns via Overview', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Start with Clines/i }));
    expect(
      screen.getByRole('heading', { name: /Cross-Ratio Reality & Cline Classification/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Cross-ratio extended complex plane canvas/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Overview' }));
    expect(
      screen.getByRole('heading', { name: /Circles and lines are the same shape\./i }),
    ).toBeInTheDocument();
  });

  it('Blue Pill: navigates across all 5 sections and switches sub-concept tabs', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Clines' }));
    await user.click(screen.getByRole('tab', { name: /Conformal Angles/i }));
    expect(
      screen.getByRole('heading', { name: /Conformal Angle Preservation & Orientation Flip/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Pencils' }));
    expect(
      screen.getByRole('heading', { name: /Coaxal Pencil Classification & Limiting Points/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Steiner Porism/i }));
    expect(
      screen.getByRole('heading', { name: /Steiner Chain Closure via Concentric Reduction/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reflection' }));
    expect(
      screen.getByRole('heading', { name: /Reflection Across Clines & Symmetric Pairs/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Möbius' }));
    expect(
      screen.getByRole('heading', { name: /Fixed-Point Classification & Canonical Conjugacy/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'parabolic' }));
    expect(screen.getAllByText(/Parabolic limit/i).length).toBeGreaterThanOrEqual(1);

    await user.click(screen.getByRole('button', { name: 'Miquel' }));
    expect(
      screen.getByRole('heading', { name: /Miquel Configuration & Stereographic Bundle Lift/i }),
    ).toBeInTheDocument();
  });

  it('Blue Pill: toggles view modes and Hermitian matrix inspector', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Clines' }));
    await user.click(screen.getByRole('button', { name: 'Matrix' }));
    expect(screen.getByText(/Hermitian & Riemann Sphere Representation/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Sphere' }));
    expect(
      screen.queryByLabelText(/Cross-ratio extended complex plane canvas/i),
    ).not.toBeInTheDocument();
    expect(
      screen.getByLabelText(/Interactive Riemann sphere stereographic projection/i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Plane' }));
    expect(
      screen.getByLabelText(/Cross-ratio extended complex plane canvas/i),
    ).toBeInTheDocument();
  });

  it('Red Pill: pushing degenerate limit to 100% activates the z_4 = infinity limit banner', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Clines' }));
    const slider = screen.getByLabelText(/Degenerate limit/i);
    fireEvent.change(slider, { target: { value: '1' } });
    expect(screen.getByText(/Limit reached/i)).toBeInTheDocument();
  });

  it('Red Pill: mobile navigation drawer opens and switches sections cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);
    const menuBtn = screen.getByRole('button', { name: /Open navigation menu/i });
    await user.click(menuBtn);
    const mobileNav = screen.getByRole('navigation', { name: /Mobile geometry sections/i });
    expect(mobileNav).toBeInTheDocument();
    const btns = mobileNav.querySelectorAll('button');
    await user.click(btns[4]); // Möbius (index shifted by Overview)
    expect(
      screen.getByRole('heading', { name: /Fixed-Point Classification & Canonical Conjugacy/i }),
    ).toBeInTheDocument();
  });

  it('Blue Pill: verifies Hermitian sphere plane equation, angle presets, and cross-ratio gauge', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Clines' }));

    expect(screen.getByText(/Real-line order gauge/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Harmonic/i }));
    expect(screen.getByText(/Harmonic bundle/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Matrix' }));
    expect(screen.getByText(/Hermitian & Riemann Sphere Representation/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Conformal Angles/i }));
    await user.click(screen.getByRole('button', { name: '90°' }));
    expect(screen.getAllByText(/90\.0°/i).length).toBeGreaterThanOrEqual(1);
  });

  it('Red Pill: verifies Coaxal Pencil family transitions and cross-ratio coincidence rank drop', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Clines' }));

    await user.click(screen.getByRole('button', { name: /Coincide z₁=z₂/i }));
    expect(screen.getByText(/Coincident failure mode/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Pencils' }));
    await user.click(screen.getByRole('button', { name: 'Parabolic' }));
    expect(screen.getByText(/Parabolic \(tangent\)/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Hyperbolic' }));
    expect(screen.getByText(/Hyperbolic \(non-intersecting\)/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Elliptic' }));
    expect(screen.getByText(/Elliptic \(intersecting\)/i)).toBeInTheDocument();
  });
});
