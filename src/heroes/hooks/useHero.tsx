import { useQuery } from "@tanstack/react-query";
import { getHeroAction } from "../actions/get-heroe.action";
import { useParams } from "react-router";

const useHero = () => {

    const { idSlug = '' } = useParams();
  return useQuery({
      queryKey: ['hero', idSlug],
      queryFn: () => getHeroAction(idSlug),
      retry:false,
    });
}

export default useHero