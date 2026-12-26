import {createClientEnv} from '@nfq/next-envs';

import {envs} from 'GlobalShared/configs/envs';

/**
 * The values of the declared browser variables (`NEXT_PUBLIC_…`) for client code, typed from the declaration in `GlobalShared/configs/envs`.
 * `withEnv` in `next.config.js` hands them to the bundle at build time, so the values are the ones of the build.
 *
 * @example
 * ```ts
 * import {processEnv} from 'ClientConfigs/env';
 *
 * const url = new URL('/contact', processEnv.NEXT_PUBLIC_BASE_URL);
 * ```
 */
export const processEnv = createClientEnv(envs);