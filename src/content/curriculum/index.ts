import { MODULES_1_TO_4 } from './modules1to4';
import { MODULES_5_TO_8 } from './modules5to8';
import {
  CURRICULUM_STAGES,
  GUIDED_LABS,
  type CurriculumModule,
  type ModuleId,
} from './types';

export * from './types';

const MODULE_SEQUENCE: ModuleId[] = [
  'angle-chasing',
  'power-radical-axes',
  'inversion-basics',
  'homothety-spiral',
  'choosing-centre',
  'poles-polars-harmonic',
  'sqrt-bc-inversion',
  'mixed-problems',
];

const ALL_MODULES = [...MODULES_1_TO_4, ...MODULES_5_TO_8];

export const CURRICULUM_MODULES: CurriculumModule[] = MODULE_SEQUENCE.map((id, idx) => {
  const found = ALL_MODULES.find((m) => m.id === id);
  if (!found) {
    throw new Error(`Missing curriculum module: ${id}`);
  }
  return { ...found, order: String(idx + 1) };
});

export function findModuleById(id: ModuleId): CurriculumModule {
  return CURRICULUM_MODULES.find((m) => m.id === id) ?? CURRICULUM_MODULES[0];
}

export { CURRICULUM_STAGES, GUIDED_LABS };
