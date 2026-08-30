import { useQuery, type UseQueryResult } from "@tanstack/react-query"
import axios from "axios"
import type { post_statustypes, poststypes } from "../types/PostsTypes";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getPosts = async ({ poststatus, pagination }: { poststatus: post_statustypes; pagination: number }): Promise<poststypes[]> => {
  if (poststatus === "all") {
    const response = await axios.get<poststypes[]>(`${BASE_URL}
/posts?_page=${pagination}&_limit=5`)
    return response.data;
  } else {
    const response = await axios.get<poststypes[]>(`${BASE_URL}
/posts?status=${poststatus}`)
    return response.data;
  }
}

const useGetPosts = ({ poststatus, pagination }: { poststatus: post_statustypes; pagination: number }): UseQueryResult<poststypes[]> => {
  return useQuery({ 
    queryKey: ["posts", poststatus, pagination], 
    queryFn: () => getPosts({ poststatus, pagination }),
    // placeholderData: keepPreviousData, // Keeps old data visible during page switch 
    staleTime: 1000 * 60,
    refetchInterval: 1000 * 60 * 2,
    refetchOnWindowFocus: true, 
    refetchIntervalInBackground: false, 
    enabled: !!poststatus // only run the query if poststatus is not empty,
  })
}
export default useGetPosts