import { useMutation, useQueryClient, type UseMutationResult } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import type { poststypes, updateRate } from "../types/PostsTypes";

const updateRate = async (data: updateRate): Promise<poststypes> => {
    const response = await axios.patch<poststypes>(`http://localhost:3005/posts/${data.postId}`, { topRate: data.topRate });
    return response.data;
}

const useUpdateRate = (): UseMutationResult<poststypes, AxiosError, updateRate> => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateRate,
        onMutate: async (data) => {
            await queryClient.cancelQueries({ queryKey: ["posts"], exact: false });
            const used = ["posts", "all", data.pageNumber]
            const prevComments = queryClient.getQueryData<poststypes[]>(used);

            queryClient.setQueryData<poststypes[]>(used,
                (oldPosts: poststypes[] | undefined) => oldPosts?.map(
                    (post) => post.id === data.postId ? { ...post, topRate: data.topRate } : post
                ) || []
            );

            return () => {
                queryClient.setQueryData<poststypes[]>(used, prevComments);
            }

        },
        onError: (error, data, rollback) => {
            if (rollback) {
                rollback();
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"], 
                refetchType: "none"
             });
        },
    });
}

export default useUpdateRate;