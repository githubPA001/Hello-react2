import { Alert, Box, Button, TextField } from "@mui/material";
import Item from "../components/Item";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useApp } from "../ThemeApp";

const api = import.meta.env.VITE_API;

export default function Comments() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setGlobalMsg } = useApp();
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["comments", id],
    queryFn: async () => {
      const res = await fetch(`${api}/content/posts/${id}`);
      if (!res.ok) {
        throw new Error(`Http ${res.status}`);
      }
      return res.json();
    },
  });

  const removePost = useMutation({
    mutationFn: async (postId) => {
      const res = await fetch(`${api}/content/posts/${postId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setGlobalMsg("A post deleted!");
      navigate("/");
    },
    onError: () => {
      setGlobalMsg("Failed to delete post");
    },
  });

  const removeComment = useMutation({
    mutationFn: async (commentId) => {
      const res = await fetch(`${api}/content/comments/${commentId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
    },
    onMutate: async (commentId) => {
      await queryClient.cancelQueries({ queryKey: ["comments", id] });
      const previous = queryClient.getQueryData(["comments", id]);
      queryClient.setQueryData(["comments", id], (old) => {
        if (!old) return old;
        return {
          ...old,
          comments: old.comments.filter((c) => c.id !== commentId),
        };
      });
      setGlobalMsg("A comment deleted!");
      return { previous };
    },
    onError: (_err, _commentId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["comments", id], context.previous);
      }
      setGlobalMsg("Failed to delete comment");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", id] });
    },
  });

  if (isError) {
    return (
      <Box>
        <Alert severity="warning">Cannot fetch data / {error.message}</Alert>
      </Box>
    );
  }

  if (isLoading) {
    return <Box sx={{ textAlign: "center" }}>Loading ..</Box>;
  }

  return (
    <Box>
      <Item primary item={data} remove={removePost.mutate} />
      {data.comments.map((comment) => {
        return (
          <Item
            comment
            key={comment.id}
            item={comment}
            remove={removeComment.mutate}
          />
        );
      })}
      <form>
        <Box
          sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 3, mb: 3 }}
        >
          <TextField multiline placeholder="Your comment" />
          <Button type="submit" variant="contained" color="primary">
            Reply
          </Button>
        </Box>
      </form>
    </Box>
  );
}
