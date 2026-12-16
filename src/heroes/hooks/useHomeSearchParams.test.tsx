import type { PropsWithChildren } from 'react';
import { describe, expect, test } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { useHomeSearchParams } from './useHomeSearchParams';

const routerWrapper = (initialPath = '/') => {
    return ({children}:PropsWithChildren) => (
        <MemoryRouter initialEntries={[initialPath]}>{children}</MemoryRouter>
    );
};

describe('useHomeSearchParams', () => {

    test('should return default values when there are no search params', () => {
        const {result} = renderHook(() => useHomeSearchParams(), {
            wrapper: routerWrapper(),
        });

        expect(result.current.selectedTab).toBe('all');
        expect(result.current.page).toBe(1);
        expect(result.current.limit).toBe(6);
        expect(result.current.category).toBe('all');
    });

    test('should read tab, page and limit from the url', () => {
        const {result} = renderHook(() => useHomeSearchParams(), {
            wrapper: routerWrapper('/?tab=heroes&page=3&limit=10'),
        });

        expect(result.current.selectedTab).toBe('heroes');
        expect(result.current.page).toBe(3);
        expect(result.current.limit).toBe(10);
        expect(result.current.category).toBe('hero');
    });

    test('should map villains tab to villain category', () => {
        const {result} = renderHook(() => useHomeSearchParams(), {
            wrapper: routerWrapper('/?tab=villains'),
        });

        expect(result.current.selectedTab).toBe('villains');
        expect(result.current.category).toBe('villain');
    });

    test('should return empty category for favorites tab', () => {
        const {result} = renderHook(() => useHomeSearchParams(), {
            wrapper: routerWrapper('/?tab=favorites'),
        });

        expect(result.current.selectedTab).toBe('favorites');
        expect(result.current.category).toBe('');
    });

    test('should fallback to "all" when tab is invalid', () => {
        const {result} = renderHook(() => useHomeSearchParams(), {
            wrapper: routerWrapper('/?tab=abc'),
        });

        expect(result.current.selectedTab).toBe('all');
        expect(result.current.category).toBe('all');
    });

    test('should fallback to default page and limit when they are not numbers', () => {
        const {result} = renderHook(() => useHomeSearchParams(), {
            wrapper: routerWrapper('/?page=abc&limit=xyz'),
        });

        expect(result.current.page).toBe(1);
        expect(result.current.limit).toBe(6);
    });

    test('setTab should change the tab and reset page to 1', () => {
        const {result} = renderHook(() => useHomeSearchParams(), {
            wrapper: routerWrapper('/?tab=all&page=4'),
        });

        expect(result.current.page).toBe(4);

        act(() => {
            result.current.setTab('villains');
        });

        expect(result.current.selectedTab).toBe('villains');
        expect(result.current.category).toBe('villain');
        expect(result.current.page).toBe(1);
    });
});
