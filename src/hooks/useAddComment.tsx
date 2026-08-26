import { useMutation, useQuery, useQueryClient, type UseMutationResult, type UseQueryResult } from "@tanstack/react-query"
import axios, { AxiosError } from "axios"
import type { PostComment, AddCommentData } from "../types/PostsTypes";


export const AddComment = async (data: PostComment): Promise<AddCommentData> => {
  const response = await axios.post<AddCommentData>(`http://localhost:3005/comments`, data)
  return response.data;
}

export const useAddComment = (): UseMutationResult<AddCommentData, AxiosError, PostComment> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: AddComment, // Expects PostComment passed to mutate()
    onSuccess: (newComment) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", { postId: newComment.postId }],
      });
    },
  }
  )
}

export default useAddComment