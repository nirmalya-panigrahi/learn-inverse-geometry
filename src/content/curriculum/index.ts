import { MODULES_1_TO_4 } from './modules1to4';
import { MODULES_5_TO_8 } from './modules5to8';
import { GUIDED_LABS, type CurriculumModule, type ModuleId } from './types';

export * from './types';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  ...MODULES_1_TO_4,
  ...MODULES_5_TO_8,
];

export function findModuleById(id: ModuleId): CurriculumModule {
  return CURRICULUM_MODULES.find((m) => m.id === id) ?? CURRICULUM_MODULES[0];
}

export { GUIDED_LABS };
