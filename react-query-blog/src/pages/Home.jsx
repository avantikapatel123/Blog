import { useEffect } from "react";
import { usePosts } from "../hooks/usePosts";
import Loader from "../components/Loader";
import PostsList from "../components/PostsList";

const Home = () => {
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePosts();

  useEffect(() => {
    const handleScroll = () => {
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (bottom && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) return <Loader />;

  if (isError) return <h2>{error.message}</h2>;

  return (
    <div className="container">
      <h1>React Query Infinite Scroll</h1>

      <PostsList pages={data.pages} />

      {isFetchingNextPage && <Loader />}
    </div>
  );
};

export default Home;