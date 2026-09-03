import { Box, Alert } from "@mui/material";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";

import Form from "../components/Form";
import Item from "../components/Item";
import { useApp } from "../ThemeApp";

const api = import.meta.env.VITE_API;

export default function Home() {
  const { showForm, setGlobalMsg } = useApp();
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await fetch(`${api}/content/posts`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return res.json();
    },
  });

  const remove = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`${api}/content/posts/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });
      const previous = queryClient.getQueryData(["posts"]);
      queryClient.setQueryData(["posts"], (old = []) =>
        old.filter((item) => item.id !== id)
      );
      setGlobalMsg("A post deleted!");
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["posts"], context.previous);
      }
      setGlobalMsg("Failed to delete post");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const add = (content, name) => {
    queryClient.setQueryData(["posts"], (posts = []) => {
      const id = Math.max(...posts.map((item) => item.id), 0) + 1;
      return [
        {
          id,
          content,
          name,
          created: new Date(),
          user: { name },
        },
        ...posts,
      ];
    });
    setGlobalMsg("An item has been added");
  };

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
      {showForm && <Form add={add} />}
      {data.map((item) => {
        return <Item key={item.id} item={item} remove={remove.mutate} />;
      })}
    </Box>
  );
}
