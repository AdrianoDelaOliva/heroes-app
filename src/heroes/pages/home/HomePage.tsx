import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CustomJumbotron from "@/components/custom/CustomJumbotron"
import HeroStats from "@/heroes/components/HeroStats"
import HeroGrid from "@/heroes/components/HeroGrid"
import CustomPagination from "@/components/custom/CustomPagination"
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs"

import useHeroSummary from "@/heroes/hooks/useHeroSummary"
import useHeroPaginate from "@/heroes/hooks/useHeroPaginate"
import { useHomeSearchParams } from "@/heroes/hooks/useHomeSearchParams"
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext"
import { use } from "react"

export default function HomePage() {

  const { selectedTab, setTab, page, limit, category } = useHomeSearchParams();

  const { data: heroesResponse } = useHeroPaginate(page, limit, category);
  const { data:summary } = useHeroSummary();
  
  const { favoriteCount, favorites } = use(FavoriteHeroContext);
  return (
    <>
      <>
        {/* Header */}
        <CustomJumbotron title="Universo de Superhéroes" description="Descubre, explora y administra super héroes"/>
        
        <CustomBreadCrumbs currentPage=""/>
        {/* Stats Dashboard */}
        <HeroStats/>
        
        {/* Advanced Filters */}
        
        
        {/* Tabs */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 gap-1 group-data-horizontal/tabs:h-auto">
            <TabsTrigger value="all" className="cursor-pointer flex items-center gap-2"
            onClick={() => setTab('all')}
            >Personajes ({summary?.totalHeroes})</TabsTrigger>
            <TabsTrigger value="favorites" className="cursor-pointer flex items-center gap-2" disabled={favorites.length === 0}
            onClick={() => setTab('favorites')}
            >
              Favoritos ({favoriteCount})
            </TabsTrigger>
            <TabsTrigger value="heroes" className="cursor-pointer flex items-center gap-2"
            onClick={() => setTab('heroes')}
            >
              Héroes ({summary?.heroCount})</TabsTrigger>
            <TabsTrigger value="villains" className="cursor-pointer flex items-center gap-2"
            onClick={() => setTab('villains')}
            >
              Villanos ({summary?.villainCount})</TabsTrigger>
          </TabsList>

          <TabsContent value='all'>
            {/* Mostrar todos los personajes */}
            <HeroGrid heroes={heroesResponse?.heroes ?? []}/>
          </TabsContent>
          <TabsContent value='favorites'>
            {/* Mostrar todos los personajes favoritos*/}
            <HeroGrid heroes={favorites}/>
          </TabsContent>
          <TabsContent value='heroes'>
            {/* Mostrar todos los heroes */}
            <HeroGrid heroes={heroesResponse?.heroes ?? []}/>
          </TabsContent>
          <TabsContent value='villains'>
            {/* Mostrar todos los villanos */}
            <HeroGrid heroes={heroesResponse?.heroes ?? []}/>
          </TabsContent>
        </Tabs>

        {/* Pagination */}
        {
          selectedTab !== 'favorites' && (
            <CustomPagination totalPages={heroesResponse?.pages ?? 1 }/>
          ) 
        }
      </>
    </>
  )
}
