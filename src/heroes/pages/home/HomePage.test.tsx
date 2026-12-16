import { beforeEach, describe, expect, test, vi } from "vitest";
import HomePage from "./HomePage";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import useHeroPaginate from "@/heroes/hooks/useHeroPaginate";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FavoriteHeroProvider } from "@/heroes/context/FavoriteHeroContext";

vi.mock('@/heroes/hooks/useHeroPaginate');

const mockUseHeroPaginate = vi.mocked(useHeroPaginate);

mockUseHeroPaginate.mockReturnValue({
    data: [],
    isLoading: false,
    isError: false,
    isSuccess: true,

} as unknown as ReturnType <typeof useHeroPaginate>);

const queryClient = new QueryClient();

const renderHomePage = (initialEntries: string[] = ['/']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <QueryClientProvider client={queryClient}>
                <FavoriteHeroProvider>
                    <HomePage/>
                </FavoriteHeroProvider>
            </QueryClientProvider>
        </MemoryRouter>
    )
}

describe('HomePage', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    })

    test('should render HomePage with default values', () => {
        const {container} = renderHomePage();
      
        expect(container).toMatchSnapshot();
    });

    test('should called useHeroPaginated with default values', () => {
        renderHomePage();

        expect(mockUseHeroPaginate).toHaveBeenCalledWith(1, 6, 'all');
    });

    test('should called useHeroPaginated with custom query params', () => {
        renderHomePage(['/?page=2&limit=10&tab=heroes']);

        expect(mockUseHeroPaginate).toHaveBeenCalledWith(2, 10, 'hero');
    });

    test('should called useHeroPaginated with default page and same limit on tab clicked', () => {
        renderHomePage(['/?page=2&limit=10&tab=favorites']);

        const [, , , villainsTab] = screen.getAllByRole('tab');

        fireEvent.click(villainsTab);

        expect(mockUseHeroPaginate).toHaveBeenCalledWith(1, 10, 'villain');
    });
})