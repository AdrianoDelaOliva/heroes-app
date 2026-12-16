import { beforeEach, describe, expect, test, vi } from "vitest";
import SearchPage from "./SearchPage";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { searchHeroesAction } from "@/heroes/actions/search-heroes.action";
import type { Hero } from "@/heroes/types/heroe.interface";


vi.mock('@/heroes/actions/search-heroes.action');
const mockSearchHeroesAction = vi.mocked(searchHeroesAction);

vi.mock('@/components/custom/CustomJumbotron', () => ({
    default: () => <div data-testid="custom-jumbotron"></div>
    
}));

vi.mock('./ui/SearchControls', () => ({
    default: () => <div data-testid="search-controls"></div>
}))

vi.mock('@/heroes/components/HeroGrid', () => ({
    default: ({ heroes }: { heroes: Hero[] }) => (
        <div data-testid="hero-grid">
            {
                heroes.map((hero) => (
                    <div key={hero.id}>{hero.name}</div>
                ))
            }
        </div>
    ),
}))

const queryClient = new QueryClient();

const renderSearchPage = (initialEntries: string[] = ['/']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <QueryClientProvider client={queryClient}>
                    <SearchPage/>
            </QueryClientProvider>
        </MemoryRouter>
    )
}


describe('SearchPage', () => {

    beforeEach(() => {
        vi.clearAllMocks();
        queryClient.clear();
    })

    test('should render searchPage with default values', () => {
        const {container} = renderSearchPage();
        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: '',
            strength: '',
        });
        expect(container).toMatchSnapshot();
    });

    test('should call search action with name parameter', () => {
        const {container} = renderSearchPage(['/search?name=superman']);
        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: 'superman',
            strength: '',
        });

        expect(container).toMatchSnapshot();
    });

    test('should call search action with strength parameter', () => {
        const {container} = renderSearchPage(['/search?strength=6']);
        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: '',
            strength: '6',
        });

        expect(container).toMatchSnapshot();
    });

    test('should call search action with name and strength parameter', () => {
        const {container} = renderSearchPage(['/search?strength=8&name=batman']);
        
        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: 'batman',
            strength: '8',
        });

        expect(container).toMatchSnapshot();
    });

    test('should render HeroGrid with search results', async () => {

        const mockHeroes = [
            { id: '1', name:'Clark Kent'} as unknown as Hero,
            { id: '2', name:'Bruce Wayne'} as unknown as Hero,
        ];

        mockSearchHeroesAction.mockResolvedValue(mockHeroes);

        renderSearchPage(['/search?name=superman']);

        const heroGrid = await screen.findByTestId('hero-grid');

        expect(heroGrid.textContent).toContain('Clark Kent');
        expect(heroGrid.textContent).toContain('Bruce Wayne');
    });
})