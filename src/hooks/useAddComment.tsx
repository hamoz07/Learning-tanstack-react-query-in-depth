import { useMutation, useQueryClient, type UseMutationResult } from "@tanstack/react-query"
import axios, { AxiosError } from "axios"
import type { PostComment, AddCommentData } from "../types/PostsTypes";

const BASE_URL = import.meta.env.VITE_API_URL;

export const AddComment = async (data: PostComment): Promise<AddCommentData> => {
  const response = await axios.post<AddCommentData>(`${BASE_URL}
/comments`, data)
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