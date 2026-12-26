import {useReducer} from 'react';

import {useDebounce} from 'UI/hooks/useDebounce';

describe('useDebounce Hook', () => {
    it('should be a function', () => {
        expect(useDebounce, 'useDebounce').to.be.a('function');
    });

    it('gives an function back', () => {
        const func = cy.spy().as('debouncedFunction');
        const timeout = 500;
        const debounced = cy.mountHook(() => useDebounce(func, timeout));

        debounced().its('current').should('be.a', 'function');
    });

    it('delays the execution of the passed function by the specified timeout', () => {
        const func = cy.spy().as('debouncedFunction');
        const timeout = 500;

        cy.clock(0, ['setTimeout', 'clearTimeout']);

        const debounced = cy.mountHook(() => useDebounce(func, timeout));

        debounced().invoke('current');
        debounced().invoke('current');
        debounced().invoke('current');

        cy.tick(timeout - 1);
        cy.get('@debouncedFunction').should('not.have.been.called');

        cy.tick(1);
        cy.get('@debouncedFunction').should('have.been.calledOnce');
    });

    it('calls the updated function after rerendering', () => {
        let func = cy.spy().as('debouncedFunction');
        const updatedFunc = cy.spy().as('updatedDebouncedFunction');
        const timeout = 500;

        cy.clock(0, ['setTimeout', 'clearTimeout']);

        const hooks = cy.mountHooks([
            () => useDebounce(func, timeout),
            () => useReducer((renderCount: number) => renderCount + 1, 0)
        ]);

        hooks().its('current').its('1').its('1').then(rerender => {
            func = updatedFunc;

            rerender();
        });

        hooks().its('current').its('1').its('0').should('equal', 1);
        hooks().its('current').its('0').invoke('call', null);

        cy.get('@debouncedFunction').should('not.have.been.called');
        cy.get('@updatedDebouncedFunction').should('not.have.been.called');

        cy.tick(timeout);

        cy.get('@updatedDebouncedFunction').should('have.been.calledOnce');
        cy.get('@debouncedFunction').should('not.have.been.called');
    });

    it('uses the updated timeout after rerendering', () => {
        const func = cy.spy().as('debouncedFunction');
        let timeout = 500;
        const updatedTimeout = 100;

        cy.clock(0, ['setTimeout', 'clearTimeout']);

        const hooks = cy.mountHooks([
            () => useDebounce(func, timeout),
            () => useReducer((renderCount: number) => renderCount + 1, 0)
        ]);

        hooks().its('current').its('1').its('1').then(rerender => {
            timeout = updatedTimeout;

            rerender();
        });

        hooks().its('current').its('1').its('0').should('equal', 1);
        hooks().its('current').its('0').invoke('call', null);

        cy.tick(updatedTimeout - 1);
        cy.get('@debouncedFunction').should('not.have.been.called');

        cy.tick(1);
        cy.get('@debouncedFunction').should('have.been.calledOnce');
    });
});