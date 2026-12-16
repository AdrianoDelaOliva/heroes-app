import { useRef } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter } from "lucide-react"
import { useSearchParams } from "react-router"
import { Slider } from "@/components/ui/slider"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion"
const SearchControls = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);

  const activeAccordion = searchParams.get('active-accordion') ?? '';
  const selectedStrength = Number(searchParams.get('strength') ?? '0');
  const setQueryParams = (name:string, value:string) => {
    setSearchParams(prev => {
        prev.set(name, value.trim());
        return prev;
    });
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) =>{
    if ( event.key === 'Enter') {
      const value = inputRef.current?.value ?? '';
      setQueryParams('name', value);
    };
  };

  return (
    <>
        <div className="flex flex-col lg:flex-row gap-4 mb-8">

            {/* Search */}
            <div className="relative flex-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 " />
            <Input 
            ref={inputRef}
            placeholder="Busca tus personajes favoritos" className="pl-12 h-12 text-lg bg-white" 
            onKeyDown={handleKeyDown}
            defaultValue={searchParams.get('name')?.trim() ?? ''}
            />
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
            <Button variant={ activeAccordion === 'advance-filters' ? 'default' : "outline"} className="h-12 "
            onClick={() => {
              if (activeAccordion === 'advance-filters') {
                setQueryParams('active-accordion', '');
                return;
              };
              setQueryParams('active-accordion', 'advance-filters');
            }}
            >
              <Filter className="h-4 w-4 mr-2" />
                Filtros
            </Button>
            </div>
        </div>

        {/* Advance Filter */}
        <Accordion value={[activeAccordion]} 
          data-testid="accordion"
        >
          <AccordionItem value="advance-filters">
          {/* <AccordionTrigger>Filtros avanzados</AccordionTrigger> */}
          <AccordionContent>
              <div className="bg-white rounded-lg p-6 mb-8 shadow-sm border">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Filtros avanzados</h3>
                </div>
              
                <div className="mt-4">
                  <label className="text-sm font-medium">Fuerza mínima: {selectedStrength}/10</label>
                  <div className="relative flex w-full touch-none select-none items-center mt-2">
                      <Slider defaultValue={[selectedStrength]} 
                      onValueChange={value => {
                        const strength = Array.isArray(value) ? value[0] : value;
                        setQueryParams('strength', String(strength));
                      }}
                      max={10} step={1} />
                  </div>
                </div>
              </div>
          </AccordionContent>
          </AccordionItem>
        </Accordion>
    </>
    
  )
}

export default SearchControls
