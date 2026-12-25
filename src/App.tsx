/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { BASIC_PAGES, type BasicId } from './content/basics';
import {
  CURRICULUM_MODULES,
  findModuleById,
  GUIDED_LABS,
  type GoDeeperLink,
  type GuidedLabId,
  type ModuleId,
} from './content/curriculum';
import {
  findSubsectionById,
  MAJOR_SECTIONS,
} from './content/subsections';
import { THEOREMS, type TheoremId } from './content/theorems';
import { useProgress } from './hooks/useProgress';
import { useStudioState } from './hooks/useStudioState';
import { MathText } from './components/MathText';
import { OlympiadExampleCard } from './components/OlympiadExampleCard';
import { Sidebar, type ActiveRoute } from './components/Sidebar';
import { TheoremNotes } from './components/TheoremNotes';
import { BasicConceptPage } from './pages/BasicConceptPage';
import { CurriculumModulePage } from './pages/CurriculumModulePage';
import { HomeHero } from './pages/HomeHero';
import { CrossRatioLab } from './pages/CrossRatioLab';
import { ConformalAngleLab } from './pages/ConformalAngleLab';
import { CoaxalPencilLab } from './pages/CoaxalPencilLab';
import { SteinerPorismLab } from './pages/SteinerPorismLab';
import { SchwarzReflectionLab } from './pages/SchwarzReflectionLab';
import { MobiusFormsLab } from './pages/MobiusFormsLab';
import { MiquelBundleLab } from './pages/MiquelBundleLab';
import { InversionChoiceLab } from './pages/InversionChoiceLab';
import { SqrtBcInversionLab } from './pages/SqrtBcInversionLab';
import { PowerRadicalAxisLab } from './pages/PowerRadicalAxisLab';
import { PolesPolarsLab } from './pages/PolesPolarsLab';
import { HomothetySpiralLab } from './pages/HomothetySpiralLab';

function routeToHash(r: ActiveRoute): string {
  switch (r.kind) {
    case 'home':
      return '';
    case 'module':
      return `#/module/${r.moduleId}`;
    case 'lab':
      return `#/lab/${r.labId}`;
    case 'basic':
      return `#/basic/${r.basicId}`;
    case 'subsection':
      return `#/section/${r.subsectionId}`;
  }
}

function parseHashToRoute(rawHash: string): ActiveRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { kind: 'home' };
  const [kind, id] = cleaned.split('/');
  if (!id) return { kind: 'home' };

  if (kind === 'module' && CURRICULUM_MODULES.some((m) => m.id === id)) {
    return { kind: 'module', moduleId: id as ModuleId };
  }
  if (kind === 'lab' && GUIDED_LABS.some((l) => l.id === id)) {
    return { kind: 'lab', labId: id as GuidedLabId };
  }
  if (kind === 'basic' && BASIC_PAGES.some((b) => b.id === id)) {
    return { kind: 'basic', basicId: id as BasicId };
  }
  if (
    kind === 'section' &&
    MAJOR_SECTIONS.some((s) => s.subsections.some((sub) => sub.id === id))
  ) {
    return { kind: 'subsection', subsectionId: id };
  }
  return { kind: 'home' };
}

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
  const { solvedIds, toggleSolved } = useProgress();
  const [route, setRoute] = useState<ActiveRoute>(() =>
    typeof window !== 'undefined' ? parseHashToRoute(window.location.hash) : { kind: 'home' },
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const applyRouteState = useCallback(
    (next: ActiveRoute) => {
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
    },
    [goHome, selectTheorem, setDegenerate],
  );

  // Sync studio theorem state if the page loads directly on a subsection hash
  useEffect(() => {
    if (route.kind === 'subsection') {
      const sub = findSubsectionById(route.subsectionId);
      selectTheorem(sub.sectionId, sub.labTheoremId);
      if (sub.presetMode === 'parabolic') {
        setDegenerate(1);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashToRoute(window.location.hash);
      applyRouteState(parsed);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [applyRouteState]);

  const navigate = (next: ActiveRoute) => {
    applyRouteState(next);
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      if (targetHash) {
        window.location.hash = targetHash;
      } else if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  };

  const handleStartSection = (sectionId: (typeof MAJOR_SECTIONS)[number]['id']) => {
    const sec = MAJOR_SECTIONS.find((s) => s.id === sectionId);
    if (!sec || sec.subsections.length === 0) return;
    navigate({ kind: 'subsection', subsectionId: sec.subsections[0].id });
  };

  const handleGoDeeper = (target: GoDeeperLink['target']) => {
    if (target.kind === 'basic') {
      navigate({ kind: 'basic', basicId: target.basicId });
    } else {
      navigate({ kind: 'subsection', subsectionId: target.subsectionId });
    }
  };

  const activeSubsection =
    route.kind === 'subsection' ? findSubsectionById(route.subsectionId) : null;
  const activeBasic =
    route.kind === 'basic'
      ? (BASIC_PAGES.find((b) => b.id === route.basicId) ?? BASIC_PAGES[0])
      : null;
  const activeModule =
    route.kind === 'module' ? findModuleById(route.moduleId) : null;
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

  const renderGuidedLab = (id: GuidedLabId) => {
    switch (id) {
      case 'lab-inversion-choice':
        return <InversionChoiceLab key={id} />;
      case 'lab-sqrt-bc':
        return <SqrtBcInversionLab key={id} />;
      case 'lab-power-radical':
        return <PowerRadicalAxisLab key={id} />;
      case 'lab-poles-polars':
        return <PolesPolarsLab key={id} />;
      case 'lab-homothety-spiral':
        return <HomothetySpiralLab key={id} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F7F9FC] text-[#0F172A]">
      <Sidebar
        route={route}
        onNavigate={navigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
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
              onSelectModule={(moduleId) => navigate({ kind: 'module', moduleId })}
              onSelectLab={(labId) => navigate({ kind: 'lab', labId })}
              onSelectBasic={(basicId) => navigate({ kind: 'basic', basicId })}
              onSelectSubsection={(subsectionId) =>
                navigate({ kind: 'subsection', subsectionId })
              }
              solvedIds={solvedIds}
            />
          )}

          {route.kind === 'module' && activeModule && (
            <CurriculumModulePage
              key={activeModule.id}
              module={activeModule}
              onSelectModule={(moduleId) => navigate({ kind: 'module', moduleId })}
              onSelectLab={(labId) => navigate({ kind: 'lab', labId })}
              onGoDeeper={handleGoDeeper}
              solvedIds={solvedIds}
              onToggleSolved={toggleSolved}
            />
          )}

          {route.kind === 'lab' && renderGuidedLab(route.labId)}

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

              <OlympiadExampleCard
                key={`ex-${activeSubsection.id}`}
                example={activeSubsection.olympiadExample}
              />

              <TheoremNotes theorem={currentTheorem} degenerate={state.degenerate} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
