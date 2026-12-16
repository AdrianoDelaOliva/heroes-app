import { heroApi } from "../api/hero.api"
import type { Hero } from "../types/heroe.interface"

const BASE_URL = import.meta.env.VITE_API_URL

export const getHeroAction = async(idSlug:string) => {

    const { data:hero } = await heroApi.get<Hero>(`/${idSlug}`);

    return {
        ...hero,
        image: `${BASE_URL}/images/${hero.image}`
    }

}