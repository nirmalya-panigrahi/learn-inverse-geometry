import { useCallback, useState } from 'react';
import type { SectionId, TheoremId } from '../content/theorems';

export type ViewMode = '2d' | 'sphere' | 'split';

export interface StudioGlobalState {
  showHome: boolean;
  activeSection: SectionId;
  activeTheorem: TheoremId;
  viewMode: ViewMode;
  poleTilt: number; // radians, rotates S^2 so infinity pole moves
  showOrientation: boolean;
  showHermitian: boolean;
  sphereYaw: number;
  spherePitch: number;
  degenerate: number; // 0..1 scrubber value reset per theorem
}

export function useStudioState() {
  const [state, setState] = useState<StudioGlobalState>({
    showHome: true,
    activeSection: 'cline-cross-ratio',
    activeTheorem: 'cr-reality-cline',
    viewMode: 'split',
    poleTilt: 0,
    showOrientation: true,
    showHermitian: false,
    sphereYaw: 0.62,
    spherePitch: 0.34,
    degenerate: 0,
  });

  const goHome = useCallback(() => {
    setState((prev) => ({ ...prev, showHome: true }));
  }, []);

  const selectTheorem = useCallback((sectionId: SectionId, theoremId: TheoremId) => {
    setState((prev) => ({
      ...prev,
      showHome: false,
      activeSection: sectionId,
      activeTheorem: theoremId,
      degenerate: 0,
      poleTilt: 0,
    }));
  }, []);

  const setViewMode = useCallback((viewMode: ViewMode) => {
    setState((prev) => ({ ...prev, viewMode }));
  }, []);

  const setPoleTilt = useCallback((poleTilt: number) => {
    setState((prev) => ({ ...prev, poleTilt }));
  }, []);

  const toggleOrientation = useCallback(() => {
    setState((prev) => ({ ...prev, showOrientation: !prev.showOrientation }));
  }, []);

  const toggleHermitian = useCallback(() => {
    setState((prev) => ({ ...prev, showHermitian: !prev.showHermitian }));
  }, []);

  const setSphereAngles = useCallback((yaw: number, pitch: number) => {
    const clampedPitch = Math.max(-1.35, Math.min(1.35, pitch));
    setState((prev) => ({ ...prev, sphereYaw: yaw, spherePitch: clampedPitch }));
  }, []);

  const setDegenerate = useCallback((degenerate: number) => {
    const clamped = Math.max(0, Math.min(1, degenerate));
    setState((prev) => ({ ...prev, degenerate: clamped }));
  }, []);

  const resetView = useCallback(() => {
    setState((prev) => ({
      ...prev,
      poleTilt: 0,
      sphereYaw: 0.62,
      spherePitch: 0.34,
      degenerate: 0,
    }));
  }, []);

  return {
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
  };
}
