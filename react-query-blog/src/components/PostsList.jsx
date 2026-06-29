import PostCard from "./PostCard";

const PostsList = ({ pages }) => {
  return (
    <>
      {pages.map((page, index) => (
        <div key={index}>
          {page.posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ))}
    </>
  );
};

export default PostsList;