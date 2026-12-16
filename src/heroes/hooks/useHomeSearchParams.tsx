import { useMemo } from 'react';
import { useSearchParams } from 'react-router';

const VALID_TABS = ['all', 'favorites', 'heroes', 'villains'] as const;
type Tab = (typeof VALID_TABS)[number]; //el tipo de cualquier elemento de valid_tabs
type CategoryTab = Exclude<Tab, 'favorites'>; 

const TAB_TO_CATEGORY: Record<CategoryTab, string> = {
  all: 'all',
  heroes: 'hero',
  villains: 'villain',
};
export const useHomeSearchParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

    const activeTab = searchParams.get('tab') ?? 'all';
    const page = searchParams.get('page') ?? '1';
    const limit = searchParams.get('limit') ?? '6';

  const selectedTab = useMemo<Tab>(() => {
    return VALID_TABS.includes(activeTab as Tab) ? (activeTab as Tab) : 'all';
  }, [activeTab]);

  const setTab = (tab: Tab ) => {
    setSearchParams((prev) => {
      prev.set('tab', tab);
      prev.set('page', '1'); // al cambiar de tab, vuelve a la página 1
      return prev;
    });
  };
    const category = selectedTab === 'favorites' ? '' : TAB_TO_CATEGORY[selectedTab];
  return {
    selectedTab,
    page: Number(page) || 1,
    limit: Number(limit) || 6,
    setTab,
    category: category,
  };
};