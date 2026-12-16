import type { PropsWithChildren } from 'react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router';
import useHero from './useHero';
import { getHeroAction } from '../actions/get-heroe.action';
import type { Hero } from '../types/heroe.interface';

vi.mock('../actions/get-heroe.action', () => ({
    getHeroAction: vi.fn(),
}));

const mockGetHeroAction = vi.mocked(getHeroAction);

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false,
        }
    }
});

const customProvider = (initialPath = '/heroes/clark-kent') => {
    return ({children}:PropsWithChildren) => (
        <QueryClientProvider client={queryClient}>
            <MemoryRouter initialEntries={[initialPath]}>
                <Routes>
                    <Route path="/heroes/:idSlug" element={children} />
                    <Route path="*" element={children} />
                </Routes>
            </MemoryRouter>
        </QueryClientProvider>
    );
};

describe('useHero', () => {

    beforeEach(() => {
        vi.clearAllMocks();
        queryClient.clear();
    });

    test('should return the initial state (isLoading)', () => {
        mockGetHeroAction.mockReturnValue(new Promise(() => {}));

        const {result} = renderHook(() => useHero(), {
            wrapper: customProvider(),
        });

        expect(result.current.isLoading).toBeTruthy();
        expect(result.current.isError).toBeFalsy();
        expect(result.current.data).toBeUndefined();
    });

    test('should return success state with hero data', async () => {
        const mockHero = {
            id: '1',
            name: 'Clark Kent',
            slug: 'clark-kent',
            image: 'http://localhost:3000/images/1.jpeg',
        } as Hero;

        mockGetHeroAction.mockResolvedValue(mockHero);

        const {result} = renderHook(() => useHero(), {
            wrapper: customProvider(),
        });

        await waitFor(() => {
            expect(result.current.isSuccess).toBeTruthy();
        });

        expect(result.current.data).toStrictEqual(mockHero);
        expect(mockGetHeroAction).toHaveBeenCalledTimes(1);
        expect(mockGetHeroAction).toHaveBeenCalledWith('clark-kent');
    });

    test('should return error state when the hero is not found', async () => {
        const mockError = new Error('Hero not found');
        mockGetHeroAction.mockRejectedValue(mockError);

        const {result} = renderHook(() => useHero(), {
            wrapper: customProvider('/heroes/unknown-hero'),
        });

        await waitFor(() => {
            expect(result.current.isError).toBeTruthy();
        });

        expect(result.current.error).toBe(mockError);
        expect(result.current.data).toBeUndefined();
        expect(mockGetHeroAction).toHaveBeenCalledWith('unknown-hero');
    });

    test('should call getHeroAction with empty string when there is no idSlug', async () => {
        mockGetHeroAction.mockRejectedValue(new Error('Not found'));

        const {result} = renderHook(() => useHero(), {
            wrapper: customProvider('/'),
        });

        await waitFor(() => {
            expect(result.current.isError).toBeTruthy();
        });

        expect(mockGetHeroAction).toHaveBeenCalledWith('');
    });
});
