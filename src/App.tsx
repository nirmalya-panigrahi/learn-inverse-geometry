/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { BASIC_PAGES } from './content/basics';
import {
  findSubsectionById,
  MAJOR_SECTIONS,
} from './content/subsections';
import { THEOREMS, type TheoremId } from './content/theorems';
import { useStudioState } from './hooks/useStudioState';
import { MathText } from './components/MathText';
import { OlympiadExampleCard } from './components/OlympiadExampleCard';
import { Sidebar, type ActiveRoute } from './components/Sidebar';
import { TheoremNotes } from './components/TheoremNotes';
import { BasicConceptPage } from './pages/BasicConceptPage';
import { HomeHero } from './pages/HomeHero';
import { CrossRatioLab } from './pages/CrossRatioLab';
import { ConformalAngleLab } from './pages/ConformalAngleLab';
import { CoaxalPencilLab } from './pages/CoaxalPencilLab';
import { SteinerPorismLab } from './pages/SteinerPorismLab';
import { SchwarzReflectionLab } from './pages/SchwarzReflectionLab';
import { MobiusFormsLab } from './pages/MobiusFormsLab';
import { MiquelBundleLab } from './pages/MiquelBundleLab';

export default function App() {
  const {
    state,
    goHome,
    selectTheorem,
    setViewMode,
    setPoleTilt,
    toggleOrientation,
    toggleHermitian,
    setSphereAngles,
    setDegenerate,
    resetView,
  } = useStudioState();
  const [route, setRoute] = useState<ActiveRoute>({ kind: 'home' });
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (next: ActiveRoute) => {
    setRoute(next);
    if (next.kind === 'home') {
      goHome();
    } else if (next.kind === 'subsection') {
      const sub = findSubsectionById(next.subsectionId);
      selectTheorem(sub.sectionId, sub.labTheoremId);
      if (sub.presetMode === 'parabolic') {
        setDegenerate(1);
      }
    }
    window.scrollTo?.({ top: 0, behavior: 'auto' });
  };

  const handleStartSection = (sectionId: (typeof MAJOR_SECTIONS)[number]['id']) => {
    const sec = MAJOR_SECTIONS.find((s) => s.id === sectionId);
    if (!sec || sec.subsections.length === 0) return;
    navigate({ kind: 'subsection', subsectionId: sec.subsections[0].id });
  };

  const activeSubsection =
    route.kind === 'subsection' ? findSubsectionById(route.subsectionId) : null;
  const activeBasic =
    route.kind === 'basic'
      ? (BASIC_PAGES.find((b) => b.id === route.basicId) ?? BASIC_PAGES[0])
      : null;
  const currentTheorem = THEOREMS[activeSubsection?.labTheoremId ?? state.activeTheorem];
  const currentMajor = activeSubsection
    ? (MAJOR_SECTIONS.find((s) => s.id === activeSubsection.sectionId) ?? MAJOR_SECTIONS[0])
    : MAJOR_SECTIONS[0];

  const sharedProps = {
    studio: state,
    onViewMode: setViewMode,
    onPoleTilt: setPoleTilt,
    onToggleOrientation: toggleOrientation,
    onToggleHermitian: toggleHermitian,
    onRotateSphere: setSphereAngles,
    onDegenerate: setDegenerate,
    onReset: resetView,
    degenerateLabel: currentTheorem.degenerateLabel,
  };

  const renderActiveLab = (id: TheoremId, keySuffix: string) => {
    switch (id) {
      case 'cr-reality-cline':
        return <CrossRatioLab key={keySuffix} {...sharedProps} />;
      case 'oriented-angle-conformal':
        return <ConformalAngleLab key={keySuffix} {...sharedProps} />;
      case 'coaxal-pencil-trichotomy':
        return <CoaxalPencilLab key={keySuffix} {...sharedProps} />;
      case 'steiner-porism-inversion':
        return <SteinerPorismLab key={keySuffix} {...sharedProps} />;
      case 'schwarz-reflection-principle':
        return <SchwarzReflectionLab key={keySuffix} {...sharedProps} />;
      case 'mobius-normal-forms':
        return <MobiusFormsLab key={keySuffix} {...sharedProps} />;
      case 'miquel-bundle-lift':
        return <MiquelBundleLab key={keySuffix} {...sharedProps} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F7F9FC] text-[#0F172A]">
      {/* Persistent left side navigation bar */}
      <Sidebar
        route={route}
        onNavigate={navigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile-only compact header for opening sidebar drawer */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-4 bg-white/95 backdrop-blur border-b border-[#D8E0EA] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate({ kind: 'home' })}
            className="font-display text-base font-semibold tracking-tight text-[#0F172A] cursor-pointer whitespace-nowrap"
          >
            Inverse geometry
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D8E0EA] text-[#0F172A] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </header>

        <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
          {route.kind === 'home' && (
            <HomeHero
              onSelectBasic={(basicId) => navigate({ kind: 'basic', basicId })}
              onSelectSubsection={(subsectionId) =>
                navigate({ kind: 'subsection', subsectionId })
              }
            />
          )}

          {route.kind === 'basic' && activeBasic && (
            <BasicConceptPage
              page={activeBasic}
              onSelectBasic={(basicId) => navigate({ kind: 'basic', basicId })}
              onStartSection={handleStartSection}
            />
          )}

          {route.kind === 'subsection' && activeSubsection && (
            <>
              <div className="mb-6 space-y-1.5 max-w-[76ch]">
                <div className="text-xs text-[#64748B]">
                  <span>
                    {currentMajor.code}. {currentMajor.navLabel}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="font-mono tabular-nums">{activeSubsection.code}</span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight">
                  <MathText text={activeSubsection.title} />
                </h1>
                <p className="text-sm text-[#475569] leading-relaxed">
                  <MathText text={activeSubsection.subtitle} />
                </p>
              </div>

              {renderActiveLab(activeSubsection.labTheoremId, `lab-${activeSubsection.id}`)}

              {/* Real worked Olympiad example dedicated to this subsection */}
              <OlympiadExampleCard
                key={`ex-${activeSubsection.id}`}
                example={activeSubsection.olympiadExample}
              />

              {/* Full theorem notes */}
              <TheoremNotes theorem={currentTheorem} degenerate={state.degenerate} />
            </>
          )}
        </main>

        <footer className="border-t border-[#D8E0EA] bg-white mt-12">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
            <span>Inverse geometry</span>
            <span>
              <MathText text="Unified model: $\operatorname{Herm}_2(\mathbb{C})$ under $\operatorname{PGL}_2(\mathbb{C}) \rtimes \mathbb{Z}_2$" />
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
