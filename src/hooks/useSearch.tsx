import { keepPreviousData, useQuery, type UseQueryResult } from "@tanstack/react-query"
import axios from "axios"
import type { poststypes } from "../types/PostsTypes";

const getSeachResults = async ({ q }: { q: string }): Promise<poststypes[]> => {
    const response = await axios.get<poststypes[]>(`http://localhost:3005/posts?q=${q}`)
    return response.data;
}

const useGetSearch = ({ q }: { q: string }): UseQueryResult<poststypes[]> => {
  return useQuery({ 
    queryKey: ["posts",{query:q}], 
    queryFn: () => getSeachResults({q}),
    staleTime: 1000 * 10 ,
    enabled: !!q
  })
}
export default useGetSearch