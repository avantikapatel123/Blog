import { useLikePost } from "../hooks/useLikePost";

const PostCard = ({ post }) => {
  const { mutate } = useLikePost();

  return (
    <div className="card">
      <h2>{post.title}</h2>

      <p>
        <strong>Author:</strong> {post.author}
      </p>

      <p>{post.description}</p>

      <button onClick={() => mutate(post)}>
        ❤️ {post.likes}
      </button>
    </div>
  );
};

export default PostCard;