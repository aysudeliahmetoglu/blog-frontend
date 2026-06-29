import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { getPosts } from "../api/posts";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logoutUser } = useAuth();

  useEffect(() => {
    getPosts()
      .then((res) => setPosts(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.heading}>Blog</h1>
        <div style={styles.nav}>
          {user ? (
            <>
              <span style={styles.username}>👋 {user.username}</span>
              <Link to="/new" style={styles.button}>+ Yeni Yazı</Link>
              <button onClick={logoutUser} style={styles.logout}>Çıkış</button>
            </>
          ) : (
            <Link to="/login" style={styles.button}>Giriş Yap</Link>
          )}
        </div>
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
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  heading: { margin: 0, fontSize: 32 },
  nav: { display: "flex", alignItems: "center", gap: 12 },
  username: { fontSize: 14, color: "#666" },
  button: {
    background: "#1a1a1a",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: 8,
    textDecoration: "none",
    fontSize: 14,
  },
  logout: {
    background: "none",
    border: "1px solid #ddd",
    padding: "10px 16px",
    borderRadius: 8,
    fontSize: 14,
    cursor: "pointer",
    color: "#666",
  },
};