import type { PropsWithChildren } from 'react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import useHeroSummary from './useHeroSummary';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { getSummaryAction } from '../actions/get-summary.action';
import type { SummaryInformationResponse } from '../types/summary-information.response';

vi.mock('../actions/get-summary.action', () => ({
    getSummaryAction: vi.fn(),
}));

const mockGetSummaryAction = vi.mocked(getSummaryAction);

// Una sola instancia compartida para poder limpiarla en beforeEach
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false,
        }
    }
});

const tanStackCustomProvider = () => {
    return ({children}:PropsWithChildren) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

describe ('useHeroSummary', () => {

    beforeEach(() => {
        vi.clearAllMocks();
        queryClient.clear();
    });

    test('should return the initial state (isLoading)', () => {
        // Promesa que nunca se resuelve: el hook se queda en loading
        mockGetSummaryAction.mockReturnValue(new Promise(() => {}));

        const {result} = renderHook(() => useHeroSummary(), {
            wrapper: tanStackCustomProvider(),
        });

        expect(result.current.isLoading).toBeTruthy();
        expect(result.current.isError).toBeFalsy();
        expect(result.current.data).toBeUndefined();
    });

    test('should return success state with data when API call succeeds', async () => {
        const mockSummaryData = {
            totalHeroes: 10,
            strongestHero: {
                id: '1',
                name: 'Superman'
            },
            smartestHero: {
                id: '2',
                name: 'Batman'
            },
            heroCount: 18,
            villainCount: 7,
        } as SummaryInformationResponse;

        mockGetSummaryAction.mockResolvedValue(mockSummaryData);

        const {result} = renderHook(() => useHeroSummary(), {
            wrapper: tanStackCustomProvider(),
        });

        await waitFor(() => {
            expect(result.current.isSuccess).toBeTruthy();
        });

        expect(result.current.isLoading).toBeFalsy();
        expect(result.current.isError).toBeFalsy();
        expect(result.current.data).toStrictEqual(mockSummaryData);
        expect(mockGetSummaryAction).toHaveBeenCalledTimes(1);
    });

    test('should return error state when API call fails', async () => {
        const mockError = new Error('Failed to fetch summary');
        mockGetSummaryAction.mockRejectedValue(mockError);

        const {result} = renderHook(() => useHeroSummary(), {
            wrapper: tanStackCustomProvider(),
        });

        await waitFor(() => {
            expect(result.current.isError).toBeTruthy();
        });

        expect(result.current.isLoading).toBeFalsy();
        expect(result.current.error).toBe(mockError);
        expect(result.current.data).toBeUndefined();
        expect(mockGetSummaryAction).toHaveBeenCalledTimes(1);
    });
})
