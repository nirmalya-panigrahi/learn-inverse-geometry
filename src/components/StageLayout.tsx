import React from 'react';
import type { StudioGlobalState } from '../hooks/useStudioState';
import { CanvasToolbar } from './CanvasToolbar';
import { HermitianInspector, type HermitianEntry } from './HermitianInspector';
import {
  RiemannSphereView,
  type SphereClineOverlay,
  type SpherePointOverlay,
} from './RiemannSphereView';

interface StageLayoutProps {
  studio: StudioGlobalState;
  degenerateLabel: string;
  onViewMode: (m: StudioGlobalState['viewMode']) => void;
  onPoleTilt: (phi: number) => void;
  onToggleOrientation: () => void;
  onToggleHermitian: () => void;
  onRotateSphere: (yaw: number, pitch: number) => void;
  onDegenerate: (v: number) => void;
  onReset: () => void;
  planeCanvas: React.ReactNode;
  controls: React.ReactNode;
  sphereClines: SphereClineOverlay[];
  spherePoints: SpherePointOverlay[];
  showSpherePlanes?: boolean;
  hermitianEntries: HermitianEntry[];
  statusBanner?: React.ReactNode;
}

export const StageLayout: React.FC<StageLayoutProps> = ({
  studio,
  degenerateLabel,
  onViewMode,
  onPoleTilt,
  onToggleOrientation,
  onToggleHermitian,
  onRotateSphere,
  onDegenerate,
  onReset,
  planeCanvas,
  controls,
  sphereClines,
  spherePoints,
  showSpherePlanes = false,
  hermitianEntries,
  statusBanner,
}) => {
  return (
    <div className="bg-white border border-[#D8E0EA] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <CanvasToolbar
        viewMode={studio.viewMode}
        onViewMode={onViewMode}
        poleTilt={studio.poleTilt}
        onPoleTilt={onPoleTilt}
        showOrientation={studio.showOrientation}
        onToggleOrientation={onToggleOrientation}
        showHermitian={studio.showHermitian}
        onToggleHermitian={onToggleHermitian}
        onReset={onReset}
        degenerateLabel={degenerateLabel}
        degenerate={studio.degenerate}
        onDegenerate={onDegenerate}
      />

      {statusBanner && (
        <div className="px-4 py-2.5 sm:px-6 bg-[#FFFBEB] border-b border-[#FDE68A] text-xs text-[#92400E] flex items-center justify-between gap-2">
          {statusBanner}
        </div>
      )}

      {/* Main split: interactive canvas area + right control deck */}
      <div className="grid grid-cols-1 xl:grid-cols-12 items-stretch">
        <div className="xl:col-span-9 min-h-[380px] sm:min-h-[440px] flex flex-col">
          {studio.viewMode === '2d' && (
            <div className="flex-1 bg-white relative">{planeCanvas}</div>
          )}

          {studio.viewMode === 'sphere' && (
            <div className="flex-1 min-h-[380px] sm:min-h-[440px] relative">
              <RiemannSphereView
                clines={sphereClines}
                points={spherePoints}
                yaw={studio.sphereYaw}
                pitch={studio.spherePitch}
                onRotate={onRotateSphere}
                showPlanes={showSpherePlanes}
              />
            </div>
          )}

          {studio.viewMode === 'split' && (
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#D8E0EA]">
              <div className="lg:col-span-7 bg-white relative flex items-center justify-center min-h-[320px]">
                {planeCanvas}
              </div>
              <div className="lg:col-span-5 bg-[#F8FAFC] relative min-h-[280px] lg:min-h-full">
                <RiemannSphereView
                  clines={sphereClines}
                  points={spherePoints}
                  yaw={studio.sphereYaw}
                  pitch={studio.spherePitch}
                  onRotate={onRotateSphere}
                  showPlanes={showSpherePlanes}
                />
              </div>
            </div>
          )}
        </div>

        {/* Side control & live invariant deck */}
        <aside className="xl:col-span-3 border-t xl:border-t-0 xl:border-l border-[#D8E0EA] bg-[#F8FAFC] p-4 sm:p-5 flex flex-col gap-5">
          {controls}
        </aside>
      </div>

      {studio.showHermitian && (
        <HermitianInspector entries={hermitianEntries} onClose={onToggleHermitian} />
      )}
    </div>
  );
};
