import { useQuery, useQueryClient,type UseQueryResult} from "@tanstack/react-query"
import axios, { AxiosError } from "axios"
import type { AddCommentData, PostComment } from "../types/PostsTypes";

export const getComments = async (postId: string,signal: AbortSignal): Promise<AddCommentData[]> => {
  const response = await axios.get<AddCommentData[]>(`http://localhost:3005/comments?postId=${postId}&_sort=id&_order=desc`, { signal })
  return response.data;
}

export const useGetComments = (postId: string): UseQueryResult<AddCommentData[]> => {
  const postNumber = +postId;
  return useQuery({ 
    queryFn: ({ signal }) => getComments(postId, signal),
    queryKey: ["comments", {postId: postNumber}],
    staleTime: 1000 * 10,
    refetchInterval: 1000 * 60 * 2,
    refetchOnWindowFocus: true,
    enabled: !!postId && !isNaN(postNumber),
  })
  
}

export default useGetComments