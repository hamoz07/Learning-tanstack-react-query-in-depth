import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface DeletePostParams {
  id: number;
  pageNumber?: number;
}

const BASE_URL = import.meta.env.VITE_API_URL;

const deletePost = async ({ id }: DeletePostParams) => {
  const deleteRequest = await axios.delete(`${BASE_URL}
/posts/${id}`);
  return deleteRequest.data;
};

const useRemovePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePost,
    onSuccess: (_data, variables) => {
      if (variables.pageNumber) {
        console.log("Invalidating posts for page number:", variables);
        queryClient.invalidateQueries({
          queryKey: ["posts", "all", variables.pageNumber],
          exact: true,
        });
      } else {
        queryClient.invalidateQueries({ queryKey: ["posts"] });
      }
    },
    onError: (error) => {
      console.error("Error deleting post:", error);
    }
  });
};

export default useRemovePost;