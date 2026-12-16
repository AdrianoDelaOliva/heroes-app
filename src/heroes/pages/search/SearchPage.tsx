import CustomJumbotron from "@/components/custom/CustomJumbotron"
import HeroStats from "@/heroes/components/HeroStats"
import SearchControls from "./ui/SearchControls"
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs"
import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"
import { searchHeroesAction } from "@/heroes/actions/search-heroes.action"
import HeroGrid from "@/heroes/components/HeroGrid"
import { EmptySearchState } from "@/heroes/layouts/EmptySearchState"

const SearchPage = () => {

  const [searchParams] = useSearchParams();

  const name = searchParams.get('name') ?? '';
  const strength = searchParams.get('strength') ?? ''; 
  const { data:heroes = [] } = useQuery({
    queryKey: ['heroes', 'search', { name, strength}],
    queryFn: () => searchHeroesAction({name, strength}),
    staleTime: 1000 * 60 * 5,
  })
  
  return (
    <>
      <CustomJumbotron title="Búsqueda de Héroes" description="Descubre, explora y administra super héroes"/>
      <CustomBreadCrumbs currentPage="Buscar superhéroes" 
        
      />
      {/* Stats Dashboard */}
      <HeroStats/>

      {/* Filter and search */}
      <SearchControls/>
      
      {(name === '' || heroes.length === 0) ? <EmptySearchState /> : <HeroGrid heroes={heroes}/> }
      

    </>


  )
}

export default SearchPage
