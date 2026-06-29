const LIMIT = 5;

const BASE_URL = "http://localhost:3001/posts";

export const fetchPosts = async ({ pageParam = 1 }) => {
  const response = await fetch(
    `${BASE_URL}?_page=${pageParam}&_per_page=${LIMIT}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const data = await response.json();
  const posts = Array.isArray(data) ? data : data.data;

  return {
    posts,
    nextPage: Array.isArray(data)
      ? posts.length === LIMIT
        ? pageParam + 1
        : undefined
      : data.next,
  };
};

export const likePost = async (post) => {
  const response = await fetch(`${BASE_URL}/${post.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      likes: post.likes + 1,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to like post");
  }

  return response.json();
};
