/// <reference types="cypress" />

import type {AnyHook, HookValues, MountHookOptions} from './commands';
import type {ColorChainers} from '@nfq/colors/cypress';
import './commands';

declare global {
    namespace Cypress {
        interface Chainable {
            /**
             * Custom command to select DOM element by data-cy attribute.
             *
             * @example cy.getCy('greeting')
             */
            getCy(value: string): Chainable<JQuery>;
            /**
             * Mounts one hook and returns a getter for its values (synchronous, not a command).
             *
             * @example const counter = cy.mountHook(useCounter);
             */
            mountHook<T extends AnyHook>(
                hook: T,
                options?: MountHookOptions
            ): () => Chainable<HookValues<ReturnType<T>>>;
            /**
             * Mounts several interdependent hooks and returns a getter for their values (synchronous, not a command).
             *
             * @example const hooks = cy.mountHooks([useA, useB]);
             */
            mountHooks<T extends AnyHook[]>(
                hooks: [...T],
                options?: MountHookOptions
            ): () => Chainable<HookValues<{[K in keyof T]: T[K] extends AnyHook ? ReturnType<T[K]> : never}>>;
        }

        interface Chainer<Subject> extends ColorChainers<Subject> {
            /**
             * Custom Chai assertion that checks if given subject is an specific HTML element.
             *
             * @example
             * ```
             * expect('foo').to.be.an.htmlElement('button)
             * cy.wrap('foo').should('be.an.htmlElement', 'button')
             * ```
             */
            (chainer: 'be.an.htmlElement', value: string): Chainable<Subject>;
            /**
             * Custom Chai assertion that checks if given subject is an specific HTML element.
             *
             * @example
             * ```
             * expect('foo').to.not.be.an.htmlElement('button)
             * cy.wrap('foo').should('not.be.an.htmlElement', 'button')
             * ```
             */
            // eslint-disable-next-line @typescript-eslint/unified-signatures
            (chainer: 'not.be.an.htmlElement', value: string): Chainable<Subject>;
        }
    }
}