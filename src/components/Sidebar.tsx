import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Home, X } from 'lucide-react';
import { BASIC_PAGES, type BasicId } from '../content/basics';
import {
  CURRICULUM_MODULES,
  CURRICULUM_STAGES,
  GUIDED_LABS,
  type GuidedLabId,
  type ModuleId,
} from '../content/curriculum';
import { MAJOR_SECTIONS } from '../content/subsections';
import type { SectionId } from '../content/theorems';

export type ActiveRoute =
  | { kind: 'home' }
  | { kind: 'module'; moduleId: ModuleId }
  | { kind: 'lab'; labId: GuidedLabId }
  | { kind: 'basic'; basicId: BasicId }
  | { kind: 'subsection'; subsectionId: string };

interface SidebarProps {
  route: ActiveRoute;
  onNavigate: (r: ActiveRoute) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  route,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}) => {
  const [modulesOpen, setModulesOpen] = useState(true);
  const [labsOpen, setLabsOpen] = useState(true);
  const [deeperOpen, setDeeperOpen] = useState(false);
  const [openSections, setOpenSections] = useState<Record<SectionId, boolean>>({
    'cline-cross-ratio': false,
    'orthogonality-coaxal-pencils': false,
    'inversion-reductions-symmetry': false,
    'mobius-conjugacy-fixed-points': false,
    'olympiad-configuration-engines': false,
  });

  const isInDeeper = route.kind === 'basic' || route.kind === 'subsection';
  const showDeeper = deeperOpen || isInDeeper;

  const toggleSection = (id: SectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const go = (next: ActiveRoute) => {
    onNavigate(next);
    onCloseMobile();
  };

  const content = (
    <div className="flex flex-col h-full bg-white">
      {/* Brand header */}
      <div className="px-5 h-16 flex items-center justify-between border-b border-[#E6ECF3] shrink-0">
        <button
          type="button"
          onClick={() => go({ kind: 'home' })}
          className="font-display text-lg font-semibold tracking-tight text-[#0F172A] cursor-pointer whitespace-nowrap"
        >
          Inverse geometry
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable navigation tree */}
      <nav
        aria-label="Course navigation"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        {/* Overview */}
        <div>
          <button
            type="button"
            onClick={() => go({ kind: 'home' })}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[38px] ${
              route.kind === 'home'
                ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">Overview</span>
          </button>
        </div>

        {/* 8-Module Curriculum */}
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setModulesOpen((v) => !v)}
            aria-expanded={modulesOpen}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors cursor-pointer min-h-[36px]"
          >
            <span>Curriculum (8 Modules)</span>
            {modulesOpen ? (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
          </button>
          {modulesOpen && (
            <div className="space-y-3 pl-1 pt-1">
              {CURRICULUM_STAGES.map((stage) => {
                const stageModules = CURRICULUM_MODULES.filter(
                  (m) => m.stage === stage.id,
                );
                if (stageModules.length === 0) return null;
                return (
                  <div key={stage.id} className="space-y-0.5">
                    <div className="px-2.5 pt-1 pb-0.5 text-[11px] font-medium text-[#64748B]">
                      {stage.partLabel} · {stage.title}
                    </div>
                    <ul className="space-y-0.5">
                      {stageModules.map((mod) => {
                        const active =
                          route.kind === 'module' && route.moduleId === mod.id;
                        return (
                          <li key={mod.id}>
                            <button
                              type="button"
                              onClick={() => go({ kind: 'module', moduleId: mod.id })}
                              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-[13px] transition-colors cursor-pointer min-h-[36px] ${
                                active
                                  ? 'bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                                  : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                              }`}
                            >
                              <span className="font-mono text-[11px] tabular-nums opacity-70 shrink-0 w-3.5">
                                {mod.order}
                              </span>
                              <span className="truncate">{mod.navLabel}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 5 Guided Interactive Labs */}
        <div className="space-y-1 border-t border-[#EDF2F7] pt-4">
          <button
            type="button"
            onClick={() => setLabsOpen((v) => !v)}
            aria-expanded={labsOpen}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors cursor-pointer min-h-[36px]"
          >
            <span>Guided Labs (5)</span>
            {labsOpen ? (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
          </button>
          {labsOpen && (
            <ul className="space-y-0.5 pl-1">
              {GUIDED_LABS.map((lab) => {
                const active = route.kind === 'lab' && route.labId === lab.id;
                return (
                  <li key={lab.id}>
                    <button
                      type="button"
                      onClick={() => go({ kind: 'lab', labId: lab.id })}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-[13px] transition-colors cursor-pointer min-h-[36px] ${
                        active
                          ? 'bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                          : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                      }`}
                    >
                      <span className="font-mono text-[11px] tabular-nums opacity-70 shrink-0">
                        {lab.order}
                      </span>
                      <span className="truncate flex-1">{lab.navLabel}</span>
                      <span className="text-[10.5px] font-mono text-[#94A3B8] shrink-0">
                        {lab.pairedWith.replace('Modules ', 'M').replace('Module ', 'M')}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Optional Go Deeper: Projective, Hermitian, PGL2, Sphere */}
        <div className="space-y-1 border-t border-[#EDF2F7] pt-4">
          <button
            type="button"
            onClick={() => setDeeperOpen((v) => !v)}
            aria-expanded={showDeeper}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors cursor-pointer min-h-[36px]"
          >
            <span>Go deeper (Projective &amp; Sphere)</span>
            {showDeeper ? (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
          </button>

          {showDeeper && (
            <div className="space-y-3 pt-1 pl-1">
              {/* Projective Basics primers */}
              <div className="space-y-0.5">
                <div className="px-2.5 pt-1 pb-0.5 text-[11px] font-medium text-[#64748B]">
                  Projective primers
                </div>
                <ul className="space-y-0.5">
                  {BASIC_PAGES.map((b) => {
                    const active = route.kind === 'basic' && route.basicId === b.id;
                    return (
                      <li key={b.id}>
                        <button
                          type="button"
                          onClick={() => go({ kind: 'basic', basicId: b.id })}
                          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-[13px] transition-colors cursor-pointer min-h-[36px] ${
                            active
                              ? 'bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                              : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                          }`}
                        >
                          <span className="font-mono text-[11px] tabular-nums opacity-70 shrink-0">
                            {b.order}
                          </span>
                          <span className="truncate">{b.navLabel}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* 5 Advanced Projective & Sphere sections */}
              <div className="space-y-0.5">
                <div className="px-2.5 pt-1 pb-0.5 text-[11px] font-medium text-[#64748B]">
                  Sphere &amp; matrix labs
                </div>
                {MAJOR_SECTIONS.map((sec) => {
                  const expanded =
                    openSections[sec.id] ||
                    (route.kind === 'subsection' &&
                      sec.subsections.some((s) => s.id === route.subsectionId));
                  return (
                    <div key={sec.id} className="space-y-0.5">
                      <button
                        type="button"
                        onClick={() => toggleSection(sec.id)}
                        aria-expanded={expanded}
                        className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-[13px] font-medium text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors cursor-pointer min-h-[36px]"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-[11px] text-[#64748B] tabular-nums shrink-0">
                            {sec.code}.
                          </span>
                          <span className="truncate">{sec.navLabel}</span>
                        </span>
                        {expanded ? (
                          <ChevronDown className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                      {expanded && (
                        <ul className="space-y-0.5 pl-4">
                          {sec.subsections.map((sub) => {
                            const active =
                              route.kind === 'subsection' && route.subsectionId === sub.id;
                            return (
                              <li key={sub.id}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    go({ kind: 'subsection', subsectionId: sub.id })
                                  }
                                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left text-[12px] transition-colors cursor-pointer min-h-[32px] ${
                                    active
                                      ? 'bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                                  }`}
                                >
                                  <span className="font-mono text-[10px] tabular-nums opacity-70 shrink-0">
                                    {sub.code}
                                  </span>
                                  <span className="truncate">{sub.navLabel}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[272px] shrink-0 border-r border-[#D8E0EA] bg-white sticky top-0 h-screen">
        {content}
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Dismiss navigation backdrop"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#0F172A]/30 backdrop-blur-[1px] cursor-pointer"
          />
          <aside className="relative w-[284px] max-w-[85vw] h-full border-r border-[#D8E0EA] shadow-xl z-10">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
