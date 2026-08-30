import { useQuery, useQueryClient,type UseQueryResult} from "@tanstack/react-query"
import axios, { AxiosError } from "axios"
import type { poststypes } from "../types/PostsTypes";
const BASE_URL = import.meta.env.VITE_API_URL;
export const getPost = async (id: string): Promise<poststypes> => {
  const response = await axios.get<poststypes>(`${BASE_URL}
/posts/${id}`)
  return response.data;
}

export const useGetPost = (id: string,type: string,key: string): UseQueryResult<poststypes, AxiosError> => {
    const client = useQueryClient();

    let getCashedData: poststypes[] | undefined;

    if(type === "paginate") {
      getCashedData = client.getQueryData<poststypes[]>(["posts", "all", +key]);
    }else if(type === "search") {
      getCashedData = client.getQueryData<poststypes[]>(["posts",{"query": key}]);
    }

  return useQuery({ 
    queryKey: ["post", { id: +id}], 
    queryFn: () => getPost(id),
    initialData:() =>{
        if(getCashedData){
            const post: poststypes | undefined = getCashedData.find((post) => post.id === +id);
            if(!post) {
                throw new Error("Post not found in cache");
            }
            return post;
        }
        return undefined;
    }
  })
}

export default useGetPost