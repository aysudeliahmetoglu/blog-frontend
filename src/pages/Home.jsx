import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { getPosts } from "../api/posts";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts()
      .then((res) => setPosts(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.heading}>Blog</h1>
        <Link to="/new" style={styles.button}>+ Yeni Yazı</Link>
      </div>
      {loading ? (
        <p>Yükleniyor...</p>
      ) : posts.length === 0 ? (
        <p>Henüz yazı yok.</p>
      ) : (
        posts.map((post) => <PostCard key={post._id} post={post} />)
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 720, margin: "0 auto", padding: "40px 20px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 },
  heading: { margin: 0, fontSize: 32 },
  button: {
    background: "#1a1a1a", color: "#fff", padding: "10px 20px",
    borderRadius: 8, textDecoration: "none", fontSize: 14,
  },
};