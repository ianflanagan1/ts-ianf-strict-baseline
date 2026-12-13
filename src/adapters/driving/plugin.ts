import type { ESLint } from 'eslint';
import { importsReachNothingImpure } from './importsReachNothingImpure.ts';
import { noConfiguration } from './noConfiguration.ts';
import { noEffects } from './noEffects.ts';
import { noUnusedResult } from './noUnusedResult.ts';

// The baseline's own rules, by the names the plugin registers.
export const rules = {
  'no-unused-result': noUnusedResult,
  'no-effects': noEffects,
  'no-configuration': noConfiguration,
  'imports-reach-nothing-impure': importsReachNothingImpure,
};

// The rules as an ESLint plugin, for a config that wants them without the baseline's roles, such as
// ts-preset-ianf-strict-2's, which registers it as `ts-ianf-strict-baseline`.
export const plugin: ESLint.Plugin = {
  // typescript-eslint 8 types rules against ESLint 9's RuleContext, which ESLint 10 changed; the rules run fine.
  // @ts-expect-error -- remove once typescript-eslint's rule types match ESLint 10.
  rules,
};
