import type {EnvDeclaration} from '@nfq/next-envs';

/**
 * Every environment variable of the project, server and browser, in one declaration; the only place a variable is added.
 * Browser variables start with `NEXT_PUBLIC_`: Next.js writes their values into the bundle at build time, so nothing secret belongs there.
 * `ServerConfigs/env` exposes all of them to server code and `ClientConfigs/env` the `NEXT_PUBLIC_` ones to browser code.
 */
export const envs = {
    FEATURE_ENV: {
        allowed: ['dev', 'live', 'stage', 'test'],
        required: false
    },
    MONGODB_URI: true,
    NEXT_PUBLIC_BASE_URL: true,
    PAYLOAD_DEV_PASS: true,
    PAYLOAD_DEV_USER: true,
    PAYLOAD_SECRET: true
} as const satisfies EnvDeclaration;