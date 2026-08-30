import { useQuery, type UseQueryResult } from "@tanstack/react-query"
import axios from "axios"
import type { poststypes } from "../types/PostsTypes";

const BASE_URL = import.meta.env.VITE_API_URL;

const getSeachResults = async ({ q }: { q: string }): Promise<poststypes[]> => {
    const response = await axios.get<poststypes[]>(`${BASE_URL}
/posts?search=${q}`)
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