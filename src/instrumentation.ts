import {validateEnv} from '@nfq/next-envs';

import {envs} from 'GlobalShared/configs/envs';

/**
 * Validates the environment against the declaration once when the server starts, before the first request is handled.
 * A missing or wrong variable stops the server with one error that lists every problem, so a broken configuration fails at start and not at first use.
 *
 * @throws {AggregateError} If at least one declared variable is missing or has a value that is not allowed.
 */
export const register = () => {
    validateEnv(envs);
};