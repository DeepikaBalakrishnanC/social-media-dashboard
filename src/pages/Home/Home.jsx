import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Post from "../../components/Post/Post";
import Header from "../../components/Header/Header";
import Button from "../../components/common/Button/Button";
import Card from "../../components/common/Card/Card";
import posts from "../../data/mockData";
import { fetchPosts } from "../../utils/api";
import styles from "./Home.module.css";

function Home({ searchTerm, onSearchChange }) {
  const [feedPosts, setFeedPosts] = useState(posts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newPost, setNewPost] = useState("");

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const apiPosts = await fetchPosts();
        setFeedPosts(apiPosts);
        setError("");
      } catch {
        setError("Unable to load API posts. Showing local data.");
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const filteredPosts = useMemo(
    () =>
      feedPosts.filter(
        (post) =>
          post.author.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.content.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [feedPosts, searchTerm]
  );

  const handleCreatePost = () => {
    if (!newPost.trim()) return;
    const createdPost = {
      id: Date.now(),
      author: {
        name: "You",
        avatar: "https://i.pravatar.cc/150?img=32",
      },
      time: "Just now",
      content: newPost.trim(),
      image: "",
      likes: 0,
      comments: [],
    };
    setFeedPosts((currentPosts) => [createdPost, ...currentPosts]);
    setNewPost("");
  };

  return (
    <div>
      <Header
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
      />

      <main className={styles.main}>
        <Card className={styles.composer}>
          <h3>Create Post</h3>
          <textarea
            value={newPost}
            onChange={(event) => setNewPost(event.target.value)}
            placeholder="What's on your mind?"
          />
          <div className={styles.rowSpread}>
            <Link to="/profiles">
              <Button variant="secondary">Browse people</Button>
            </Link>
            <Button onClick={handleCreatePost}>Publish</Button>
          </div>
        </Card>

        {loading ? <p>Loading feed...</p> : null}
        {error ? <p>{error}</p> : null}
        {!loading &&
          filteredPosts.map((post) => (
            <Post
              key={post.id}
              post={post}
            />
          ))}
        {!loading && !filteredPosts.length ? <p>No posts found.</p> : null}

      </main>

    </div>
  );
}

export default Home;