import { useNavigate, useSearchParams } from "react-router-dom";
import useGetPost from "../hooks/useGetpost";
import { Button, Form } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useAddComment } from "../hooks/useAddComment";
import useGetComments from "../hooks/useGetComments";
import { QueryClient } from "@tanstack/react-query";

const Info = () => {
  const queryClient = new QueryClient();
  const [minLoading, setMinLoading] = useState(false);
  const [gettingRefetched, setIsRefetching] = useState(false);
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id") as string;
  const type = searchParams.get("type") as string;
  const key = searchParams.get("key") as string;
  const { data, isLoading, isError } = useGetPost(id, type, key);
  const draftKey = `comment_draft_${id}`;
  const [comment, setComment] = useState<string>(() => {
    const savedDraft = localStorage.getItem(draftKey);
    return savedDraft ? savedDraft : "";
  });
  const { mutate: addComment, isPending: isCommentPending } = useAddComment();
  const navigate = useNavigate();
  const { data: commentsData, isLoading: isCommentsLoading, isRefetching } = useGetComments(id);


  useEffect(() => {
    if (comment.trim().length > 0) {
      localStorage.setItem(draftKey, comment);
    } else {
      localStorage.removeItem(draftKey);
    }
  }, [comment, draftKey]);

  useEffect(() => {
    if (isRefetching) {
      setIsRefetching(true);
    } else if (isCommentsLoading) {
      setMinLoading(true);
    } else {
      const timer = setTimeout(() => {
        setMinLoading(false);
        setIsRefetching(false);
      }, 800);

      return () => clearTimeout(timer);
    }

  }, [isCommentsLoading, isRefetching]);

  if (isLoading) {
    return <p>Loading...</p>
  }
  if (isError) {
    return <p>Error fetching post data</p>
  }

  const showLoading = isCommentsLoading || minLoading;

  const handleBackNav = () => {
    navigate(-1);
    queryClient.invalidateQueries({ queryKey: ["posts"] });
  }

  const addCommentclickHandler = () => {
    if (!comment.trim()) return;
    addComment(
      { postId: +id, body: comment }, {
      onSuccess: () => {
        localStorage.removeItem(draftKey);
        setComment("");
      }, onError: (error) => {
        console.error("Error adding comment:", error);
      }
    }
    )
  }

  return (
    <div>
      <button onClick={handleBackNav}>
        Go Back
      </button>
      <h4>Title: {data?.title}</h4>
      <p>Status: {data?.status}</p>
      <p>Top Rate: {Boolean(data?.topRate).toString()}</p>
      <p>Body: {data?.body}</p>
      <hr />
      <h4 className="mb-2">Comments:</h4>
      <Form>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label>add a Comment</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button className="mt-2" disabled={isCommentPending} onClick={addCommentclickHandler}>
            {isCommentPending ? "Submitting..." : "Submit"}
          </Button>
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label>Comments List</Form.Label>
          {gettingRefetched ? (<p>updating comments...</p>) :
            showLoading
              ? (
                <p>Loading comments...</p>
              ) : commentsData && commentsData.length > 0 ? (
                <ul>
                  {commentsData?.map((comment) => (
                    <li key={comment.id}>{comment.body}</li>
                  ))}
                </ul>
              ) : (
                <p>No comments yet.</p>
              )}
        </Form.Group>
      </Form>
    </div>
  );
};

export default Info;
