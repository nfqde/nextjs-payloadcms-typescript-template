import {createServerEnv} from '@nfq/next-envs';

import {envs} from 'GlobalShared/configs/envs';

/**
 * The values of every declared environment variable for server code, typed from the declaration in `GlobalShared/configs/envs`.
 * Server code reads variables only through this object; `instrumentation.ts` has checked them at server start.
 *
 * @example
 * ```ts
 * import {processEnv} from 'ServerConfigs/env';
 *
 * const url = new URL('/sitemap.xml', processEnv.NEXT_PUBLIC_BASE_URL);
 * ```
 */
export const processEnv = createServerEnv(envs);