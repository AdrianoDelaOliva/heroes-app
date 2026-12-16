import { describe, expect, test, vi } from "vitest";
import { appRouter } from "./app.router";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider, useParams } from "react-router";

vi.mock('@/heroes/pages/home/HomePage', () => {
    const HomePage = () => <div data-testid="home-page"></div>;
    return { default: HomePage };
});

vi.mock('@/heroes/layouts/HeroesLayout', () => {
    const HeroesLayout = () => <div data-testid="heroes-layout">
        <Outlet/>
    </div>;
    return { default: HeroesLayout };
});

vi.mock('@/heroes/pages/hero/HeroPage', () => {
    const Heropage = () => {
        const {idSlug = ''} = useParams()
        
        return (
            <div data-testid="hero-page">
                HeroPage - {idSlug}
            </div>
        )
    };
    return { default: Heropage}
});

vi.mock('@/heroes/pages/search/SearchPage', () => ({
    default: () => <div data-testid="search-page"></div>
}));

describe ('appRouter', () => {
    test('should be configured as expected', () => {

        expect(appRouter.routes).toMatchSnapshot();
    });

    test('should render homePage at root path', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/'],
        });

        render(<RouterProvider router={router}/>);
        
        expect(screen.getByTestId('home-page')).toBeDefined();
    });
    
    test('should render heroPage at /heroes/:idSlug path', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/heroes/superman'],
        });

        render(<RouterProvider router={router}/>);
        
        expect(screen.getByTestId('hero-page').innerHTML).toContain('superman');
    });

    test('should render search page at /search path', async() => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/search'],
        });

        render(<RouterProvider router={router}/>);
        
        expect( await screen.findByTestId('search-page')).toBeDefined();
        
    });

    test('should redirect to homePage for unknown routes', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/other-page'],
        });

        render(<RouterProvider router={router}/>);
        
        expect(screen.getByTestId('home-page')).toBeDefined();
    });

})