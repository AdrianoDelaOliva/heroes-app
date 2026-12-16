import { NavigationMenuItem, NavigationMenuLink, NavigationMenu, NavigationMenuList } from "@/components/ui/navigation-menu"
import { Link, useLocation } from "react-router"

const linkStyles =
  "hover:bg-slate-300 focus:bg-slate-300 data-active:bg-slate-300 data-active:hover:bg-slate-300 data-active:focus:bg-slate-300 data-active:font-semibold duration-300";

const CustomMenu = () => {

    const { pathname } = useLocation();

    const isActive = (path:string) => {
        return pathname === path;
    };

  return (
    <NavigationMenu className="mb-8">
        <NavigationMenuList className="flex gap-2 ">
            {/* Home */}
            <NavigationMenuItem>
              <NavigationMenuLink    
                render={<Link to="/" />}
                active={isActive('/')}
                className={linkStyles}
                >
                Inicio
              </NavigationMenuLink>
            </NavigationMenuItem>
            {/* Search */}
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link to="/search" />}
                active={isActive('/search')}
                className={linkStyles}
                >
                Buscar superhéroes
              </NavigationMenuLink>
            </NavigationMenuItem>

        </NavigationMenuList>
    </NavigationMenu>
  )
}

export default CustomMenu
