import { Table, Form, ButtonGroup, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import useGetPosts, { getPosts } from "../hooks/useGetPosts";
import { useEffect, useState } from "react";
import type { post_statustypes, poststypes } from "../types/PostsTypes";
import useGetSearch from "../hooks/useSearch";
import { useQueryClient } from "@tanstack/react-query";
import useUpdateRate from "../hooks/useUpdateRate";
import useRemovePost from "../hooks/useRemovePost";

function PostsList({ selectedStatus, q }: { selectedStatus: post_statustypes; q: string }) {
  const [paginate, setPaginate] = useState<number>(1);
  const [minLoading, setMinLoading] = useState(false);
  const initClient = useQueryClient();
  const results = useGetSearch({ q });
  const posts = useGetPosts({ poststatus: selectedStatus, pagination: paginate });
  const { data, isLoading, isError , isStale, refetch, isRefetching } = posts;
  const updateRate = useUpdateRate();
  const {mutate: removePost} = useRemovePost()

  useEffect(() => {
    if (isLoading || results.isLoading) {
      setMinLoading(true);
    } else {
      const timer = setTimeout(() => {
        setMinLoading(false);
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [isLoading, results.isLoading]);

  useEffect(() => {
    const next = paginate + 1;
    if (next > 3) return;
    initClient.prefetchQuery({
      queryKey: ["posts", "all", next],
      queryFn: () => getPosts({ poststatus: "all", pagination: next }),
      staleTime: 1000 * 60,
    })
  },[paginate, initClient]);


  const showLoading = isLoading || results.isLoading || minLoading;
  const searchData = results.data;

  const updateHandler = (el: React.ChangeEvent<HTMLInputElement>,element:number) => {
    updateRate.mutate({ postId: element, topRate: el.target.checked, pageNumber: paginate });
  };

  return (
    <>
    {/* {q.length == 0 && isStale && 
      <Button variant="outline-primary" onClick={() => refetch()} className="mb-3 p-0">Refresh</Button>
    } */}
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Status</th>
          <th style={{ width: "10%" }}>Top Rate</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {showLoading ? (
          <tr>
            <td colSpan={5}>Loading...</td>
          </tr>
        ) : isError || results.isError ? (
          <tr>
            <td colSpan={5}>Something went wrong.</td>
          </tr>
        ) : !searchData || searchData.length === 0 ? (
          data?.map(({ id, title, status , topRate}) => (
            <tr key={id}>
              <td>{id}</td>
              <td>
                <Link to={`/info?id=${id}&type=paginate&key=${paginate}`}>{title}</Link>
              </td>
              <td>{status}</td>
              <td style={{ textAlign: "center" }}>
                <Form.Check type="switch" checked={topRate} onChange={(e) => updateHandler(e, id)} disabled={selectedStatus !== "all"} />
              </td>
              <td>
                <ButtonGroup aria-label="Basic example">
                  <Button variant="danger" onClick={() => removePost({ id, pageNumber: paginate })}>
                    Delete
                  </Button>
                </ButtonGroup>
              </td>
            </tr>
          ))
        ) : searchData.length > 0 && (
          searchData.map(({ id, title, status }) => (
            <tr key={id}>
              <td>{id}</td>
              <td>
                <Link to={`/info?id=${id}&type=search&key=${q}`}>{title}</Link>

              </td>
              <td>{status}</td>
              <td style={{ textAlign: "center" }}>
                <Form.Check type="switch" disabled={true} />
              </td>
              <td>
                <ButtonGroup aria-label="Basic example">
                  <Button variant="danger">Delete</Button>
                </ButtonGroup>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
        {/* static pagination */}
        {q.length == 0 && selectedStatus === "all" && (

        <div className="d-flex justify-content-center mt-3 gap-2">
        <Button onClick={() => setPaginate(1)}>1</Button>
        <Button onClick={() => setPaginate(2)}>2</Button>
        <Button onClick={() => setPaginate(3)}>3</Button>
        </div>
        )}
    </>
  );
}

export default PostsList;

