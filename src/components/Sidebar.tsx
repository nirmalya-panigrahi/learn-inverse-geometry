import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Home, X } from 'lucide-react';
import { BASIC_PAGES, type BasicId } from '../content/basics';
import { MAJOR_SECTIONS } from '../content/subsections';
import type { SectionId } from '../content/theorems';

export type ActiveRoute =
  | { kind: 'home' }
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
  const [basicsOpen, setBasicsOpen] = useState(true);
  const [openSections, setOpenSections] = useState<Record<SectionId, boolean>>({
    'cline-cross-ratio': true,
    'orthogonality-coaxal-pencils': true,
    'inversion-reductions-symmetry': false,
    'mobius-conjugacy-fixed-points': false,
    'olympiad-configuration-engines': false,
  });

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
        {/* Overview link */}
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

        {/* Dedicated Basics pages */}
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setBasicsOpen((v) => !v)}
            aria-expanded={basicsOpen}
            className="w-full flex items-center justify-between px-3 py-1.5 text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer"
          >
            <span>Basics (Start Here)</span>
            {basicsOpen ? (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
          </button>
          {basicsOpen && (
            <ul className="space-y-0.5 pl-1">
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
          )}
        </div>

        {/* 5 Major sections broken into subsections */}
        <div className="space-y-1 border-t border-[#EDF2F7] pt-4">
          <div className="px-3 pb-1 text-xs font-semibold text-[#475569]">
            Core Sections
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
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-[13px] font-medium text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer min-h-[38px]"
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
                            className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left text-[12.5px] transition-colors cursor-pointer min-h-[34px] ${
                              active
                                ? 'bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                                : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                            }`}
                          >
                            <span className="font-mono text-[10.5px] tabular-nums opacity-70 shrink-0">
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
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop persistent left sidebar */}
      <aside className="hidden lg:block w-[268px] shrink-0 border-r border-[#D8E0EA] bg-white sticky top-0 h-screen">
        {content}
      </aside>

      {/* Mobile slide-over sidebar drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Dismiss navigation backdrop"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#0F172A]/30 backdrop-blur-[1px] cursor-pointer"
          />
          <aside className="relative w-[280px] max-w-[85vw] h-full border-r border-[#D8E0EA] shadow-xl z-10">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
