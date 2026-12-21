/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SECTIONS, THEOREMS, type TheoremId } from './content/theorems';
import { useStudioState } from './hooks/useStudioState';
import { MathText } from './components/MathText';
import { TheoremNotes } from './components/TheoremNotes';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentSection =
    SECTIONS.find((s) => s.id === state.activeSection) ?? SECTIONS[0];
  const currentTheorem = THEOREMS[state.activeTheorem];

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

  const renderActiveLab = (id: TheoremId) => {
    switch (id) {
      case 'cr-reality-cline':
        return <CrossRatioLab {...sharedProps} />;
      case 'oriented-angle-conformal':
        return <ConformalAngleLab {...sharedProps} />;
      case 'coaxal-pencil-trichotomy':
        return <CoaxalPencilLab {...sharedProps} />;
      case 'steiner-porism-inversion':
        return <SteinerPorismLab {...sharedProps} />;
      case 'schwarz-reflection-principle':
        return <SchwarzReflectionLab {...sharedProps} />;
      case 'mobius-normal-forms':
        return <MobiusFormsLab {...sharedProps} />;
      case 'miquel-bundle-lift':
        return <MiquelBundleLab {...sharedProps} />;
    }
  };

  const handleSelectSection = (sectionId: (typeof SECTIONS)[number]['id']) => {
    const sec = SECTIONS.find((s) => s.id === sectionId);
    if (!sec) return;
    selectTheorem(sec.id, sec.theorems[0]);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#0F172A]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#D8E0EA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              goHome();
              setMobileMenuOpen(false);
            }}
            className="font-display text-lg font-semibold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cline Studio
          </button>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium"
            aria-label="Core geometry sections"
          >
            {SECTIONS.map((sec) => {
              const active = !state.showHome && sec.id === state.activeSection;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSelectSection(sec.id)}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#1D4ED8] text-[#0F172A]'
                      : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {sec.navLabel}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => (state.showHome ? handleSelectSection('cline-cross-ratio') : goHome())}
              className="hidden md:inline-flex items-center px-4 py-2 text-xs font-medium text-white bg-[#0F172A] rounded-lg hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {state.showHome ? 'Start lab' : 'Overview'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D8E0EA] text-[#0F172A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-[#E6ECF3] bg-white px-4 py-3 flex flex-col gap-1"
            aria-label="Mobile geometry sections"
          >
            <button
              type="button"
              onClick={() => {
                goHome();
                setMobileMenuOpen(false);
              }}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] cursor-pointer ${
                state.showHome ? 'bg-[#EFF6FF] text-[#1D4ED8]' : 'text-[#334155]'
              }`}
            >
              Overview
            </button>
            {SECTIONS.map((sec) => {
              const active = !state.showHome && sec.id === state.activeSection;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSelectSection(sec.id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] cursor-pointer ${
                    active ? 'bg-[#EFF6FF] text-[#1D4ED8]' : 'text-[#334155]'
                  }`}
                >
                  {sec.navLabel}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {state.showHome ? (
          <HomeHero onStartSection={handleSelectSection} />
        ) : (
          <>
            {/* Clean Page Header: one central concept per page */}
            <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-1.5 max-w-[74ch]">
                <div className="text-xs text-[#64748B]">
                  <span>{currentSection.navLabel}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <MathText text="$\widehat{\mathbb{C}} = \mathbb{C} \cup \{\infty\}$" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight">
                  {currentTheorem.title}
                </h1>
                <p className="text-sm text-[#475569] leading-relaxed">
                  <MathText text={currentSection.scope} />
                </p>
              </div>

              {currentSection.theorems.length > 1 && (
                <div
                  className="inline-flex items-center gap-1 p-1 bg-[#E6ECF3] rounded-lg self-start md:self-auto shrink-0"
                  role="tablist"
                  aria-label="Concepts in this section"
                >
                  {currentSection.theorems.map((tId) => {
                    const t = THEOREMS[tId];
                    const active = tId === state.activeTheorem;
                    return (
                      <button
                        key={tId}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => selectTheorem(currentSection.id, tId)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                          active
                            ? 'bg-white text-[#0F172A] shadow-sm'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        {t.shortLabel}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Active unified canvas stage */}
            {renderActiveLab(state.activeTheorem)}

            {/* In-depth math-typeset theorem explanation */}
            <TheoremNotes theorem={currentTheorem} degenerate={state.degenerate} />
          </>
        )}
      </main>

      <footer className="border-t border-[#D8E0EA] bg-white mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>Inversive &amp; Möbius Geometry Studio</span>
          <span>
            <MathText text="Unified model: $\operatorname{Herm}_2(\mathbb{C})$ under $\operatorname{PGL}_2(\mathbb{C}) \rtimes \mathbb{Z}_2$" />
          </span>
        </div>
      </footer>
    </div>
  );
}
