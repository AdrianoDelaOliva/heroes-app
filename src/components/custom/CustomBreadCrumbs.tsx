import {Link} from "react-router"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Fragment } from "react/jsx-runtime";

interface Breadcrumb {
  label: string;
  to: string;
}

interface Props {
  currentPage: string;
  breadcrumbs?: Breadcrumb[];

}

export function CustomBreadCrumbs({currentPage, breadcrumbs = []}:Props) {

  return (
    <Breadcrumb className="mb-4">
      <BreadcrumbList>

        <BreadcrumbItem>
          <BreadcrumbLink render={<Link to="/">Inicio</Link>} />
        </BreadcrumbItem>
        

        {
          breadcrumbs.map(crumb => (
            <Fragment key={crumb.to}>
                    <BreadcrumbSeparator />
                  <BreadcrumbItem>

                    <BreadcrumbLink render={<Link to={crumb.to}>{crumb.label}</Link>} />
                  </BreadcrumbItem>
              
            </Fragment>
          ))
        }
        
        <BreadcrumbSeparator/>
        
        <BreadcrumbItem>
          <BreadcrumbPage className="cursor-pointer">{currentPage}</BreadcrumbPage>
        </BreadcrumbItem>

      </BreadcrumbList>
    </Breadcrumb>
  )
}
