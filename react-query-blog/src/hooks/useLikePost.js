import { useMutation, useQueryClient } from "@tanstack/react-query";
import { likePost } from "../api/postsApi";

export const useLikePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: likePost,

    onMutate: async (post) => {
      // Stop ongoing fetches
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      // Snapshot previous data
      const previousPosts = queryClient.getQueryData(["posts"]);

      // Optimistically update cache
      queryClient.setQueryData(["posts"], (oldData) => {
        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            posts: page.posts.map((item) =>
              item.id === post.id
                ? { ...item, likes: item.likes + 1 }
                : item
            ),
          })),
        };
      });

      return { previousPosts };
    },

    onError: (error, post, context) => {
      queryClient.setQueryData(["posts"], context.previousPosts);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
};