/* eslint-disable no-underscore-dangle */
import 'cypress/react';

import type {ReactElement} from 'react';

import {observer} from 'mobx-react-lite';

import type {TestWrapperProps} from 'Tests/support/TestWrapper';

// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', {prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }

Cypress.Commands.addQuery('getCy', selector => {
    const getFn = cy.now('get', `[data-cy="${selector}"]`);

    if (typeof getFn !== 'function') {
        throw new Error(`getCy: ${selector} is not a valid selector`);
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return subject => getFn(subject);
});

/**
 * A Chai assertion utility for checking if an element is an HTML element with a specific tag name.
 * This function adds a custom assertion method `htmlElement` to Chai, allowing tests to verify
 * that the first element in an assertion array has the specified HTML tag.
 *
 * @param chai The Chai assertion library instance.
 *
 * @example
 * ```tsx
 * chai.use(isHtmlElement);
 * expect(document.querySelectorAll('div')).to.be.htmlElement('div');
 * ```
 */
const isHtmlElement = (chai: Chai.ChaiStatic) => {
    /**
     * Asserts that the first element in the assertion object is an HTML element of the specified tag.
     *
     * @param this    The Chai assertion context.
     * @param tagName The expected tag name to check against.
     *
     * @example
     * ```tsx
     * expect(document.querySelectorAll('button')).to.be.htmlElement('button');
     * ```
     */
    function assertHtmlElement(this: Chai.AssertionStatic, tagName: string) {
        this.assert(
            (this._obj as HTMLElement[])[0].tagName.toLowerCase() === tagName.toLowerCase(),
            `expected #{this} to be HtmlElement ${tagName.toLowerCase()}`,
            `expected #{this} to not be HtmlElement ${tagName.toLowerCase()}`,
            this._obj
        );
    }

    chai.Assertion.addMethod('htmlElement', assertHtmlElement);
};

chai.use(isHtmlElement);

/**
 * The `AnyHook` type describes every function that can be mounted as a hook.
 * It keeps the helpers generic, so the return type of the concrete hook flows through to the test.
 */
export type AnyHook = (...args: any[]) => any;

/**
 * The `HookValues` type describes the holder that receives the hook's return value on every render.
 * It starts as `null` until the hook has rendered once and is then updated with every rerender.
 */
export interface HookValues<T> {
    /**
     * The `current` property holds the latest return value of the mounted hook, or `null` before the first render.
     * Tests read it through the getter that the mount helpers return, so every read sees the latest render.
     */
    current: T | null;
}

/**
 * The `MountHookOptions` interface defines how the mount helpers render the hooks.
 * It covers MobX observation, a free wrapper around the hooks and the props for the `TestWrapper` that `cy.mount` adds.
 */
export interface MountHookOptions {
    /**
     * The `observe` property wraps the mounted hooks in `observer`, so hooks that read MobX stores rerender on store changes.
     * Leave it off for hooks that only use React state.
     */
    observe?: boolean;
    /**
     * The `wrapper` property receives the element that renders the hooks and returns the tree around it.
     * Use it for hooks that need a form or another provider, with all the props that component requires.
     *
     * @param hookElement The element that renders the hooks.
     * @returns The tree that contains the hook element.
     */
    wrapper?(hookElement: ReactElement): ReactElement;
    /**
     * The `wrapperProps` property is passed to the `TestWrapper` that `cy.mount` places around every mounted tree.
     * Use it for router parameters or other settings of the test environment.
     */
    wrapperProps?: TestWrapperProps;
}

let mountCount = 0;

/**
 * Mounts the render function in the test environment and registers its value holder under a unique alias.
 * It applies the observer and wrapper options and returns the getter that yields the holder with the hook's inferred type.
 * Both public helpers share it, so single and multiple hooks are mounted exactly the same way.
 *
 * @param render  The function that calls the hooks during render and returns their values.
 * @param options The mount options.
 * @returns A getter that yields the typed value holder.
 *
 * @example
 * ```tsx
 * const counter = mountRender(() => useCounter(), {});
 * ```
 */
const mountRender = <T,>(render: () => T, options: MountHookOptions) => {
    mountCount += 1;

    const alias = `hookValues${mountCount}`;
    const values: HookValues<T> = {current: null};

    /**
     * Renders the hooks and stores their latest values in the holder.
     * It renders nothing itself, so only the hooks' effects reach the page.
     *
     * @returns Nothing to render.
     *
     * @example
     * ```tsx
     * <MockComponent />
     * ```
     */
    const MockComponent = () => {
        values.current = render();

        return null;
    };

    const Rendered = options.observe ? observer(MockComponent) : MockComponent;
    const hookElement = <Rendered />;

    cy.mount(options.wrapper ? options.wrapper(hookElement) : hookElement, {wrapperProps: options.wrapperProps});
    cy.wrap(values, {log: false}).as(alias);

    return () => cy.get<HookValues<T>>(`@${alias}`);
};

/**
 * Mounts one hook in the test environment and returns a getter for its values.
 * The getter's type is inferred from the hook, so `its('current')` and the keys of the hook's return value are completed.
 * The hook is mounted immediately in the Cypress queue; no `then` chain is needed.
 *
 * @param hook    The hook function or an arrow that calls the hook with its arguments.
 * @param options The mount options: `observe`, `wrapper` and `wrapperProps`.
 * @returns A getter that yields the holder with the hook's latest return value.
 *
 * @example
 * ```tsx
 * cy.clock();
 *
 * const debounced = mountHook(() => useDebounce(callback, 500));
 *
 * debounced().invoke('current');
 * cy.tick(500);
 * cy.get('@callback').should('have.been.calledOnce');
 * ```
 */
export const mountHook = <T extends AnyHook>(hook: T, options: MountHookOptions = {}) => mountRender(
    () => hook() as ReturnType<T>,
    options
);

/**
 * Mounts several interdependent hooks together and returns a getter for their values.
 * The values are typed per position, so `its('current.1')` yields the second hook's return value with its own keys.
 * Use it only for hooks whose behaviour depends on each other, not to batch unrelated hooks.
 *
 * @param hooks   The hook functions in order, each one a hook or an arrow that calls it.
 * @param options The mount options: `observe`, `wrapper` and `wrapperProps`.
 * @returns A getter that yields the holder with the hooks' latest return values in input order.
 *
 * @example
 * ```tsx
 * const tooltip = mountHooks([() => useTooltipService(asset), useTooltipServiceData], {observe: true});
 *
 * tooltip().its('current.0').invoke('handleActivateTooltip', {evt: {clientX: 20, clientY: 20}});
 * tooltip().its('current.1').its('active').should('equal', true);
 * ```
 */
export const mountHooks = <T extends AnyHook[]>(hooks: [...T], options: MountHookOptions = {}) => mountRender(
    () => hooks.map(hook => hook() as unknown) as {[K in keyof T]: T[K] extends AnyHook ? ReturnType<T[K]> : never},
    options
);

cy.mountHook = mountHook;
cy.mountHooks = mountHooks;