import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getPost, deletePost } from "../api/posts";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    getPost(id).then((res) => setPost(res.data));
  }, [id]);

  const handleDelete = async () => {
    if (confirm("Bu yazıyı silmek istiyor musun?")) {
      await deletePost(id);
      navigate("/");
    }
  };

  if (!post) return <p style={{ padding: 40 }}>Yükleniyor...</p>;

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.back}>← Geri</Link>
      <h1 style={styles.title}>{post.title}</h1>
      <p style={styles.meta}>
        {post.author} · {new Date(post.createdAt).toLocaleDateString("tr-TR")}
      </p>
      <p style={styles.content}>{post.content}</p>
      <button onClick={handleDelete} style={styles.deleteBtn}>Yazıyı Sil</button>
    </div>
  );
}

const styles = {
  container: { maxWidth: 720, margin: "0 auto", padding: "40px 20px" },
  back: { color: "#888", textDecoration: "none", fontSize: 14 },
  title: { fontSize: 32, margin: "16px 0 8px" },
  meta: { color: "#888", fontSize: 13, marginBottom: 32 },
  content: { lineHeight: 1.8, fontSize: 17, color: "#333" },
  deleteBtn: {
    marginTop: 40, background: "#e53e3e", color: "#fff",
    border: "none", padding: "10px 20px", borderRadius: 8,
    cursor: "pointer", fontSize: 14,
  },
};