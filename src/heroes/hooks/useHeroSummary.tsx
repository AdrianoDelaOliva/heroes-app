import { useQuery } from "@tanstack/react-query";
import { getSummaryAction } from "../actions/get-summary.action";

const useHeroSummary = () => {
    return useQuery({
        queryKey: ['summary'],
        queryFn: getSummaryAction,
        staleTime: 1000 * 60 * 5,
    });
    
}

export default useHeroSummary
