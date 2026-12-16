import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";

import AdminLayouts from "@/admin/layouts/AdminLayouts";
import AdminPages from "@/admin/pages/AdminPages";
import HeroesLayout from "@/heroes/layouts/HeroesLayout";
import HeroPage from "@/heroes/pages/hero/HeroPage";
import HomePage from "@/heroes/pages/home/HomePage";

// import SearchPage from "@/heroes/pages/search/SearchPage";

const SearchPage = lazy(() => import('@/heroes/pages/search/SearchPage'));

export const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <HeroesLayout/>,
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: 'heroes/:idSlug',
                element: <HeroPage/>
            },
            {
                path: 'search',
                element: <SearchPage/>,
            },
        ],
    },
    {
        path:'/admin',
        element: <AdminLayouts/>,
        children: [
            {
                index: true,
                element: <AdminPages/>
            },
        ],
    },
    {
        path:'*',
        element: <Navigate to="/"/>
    },
]);