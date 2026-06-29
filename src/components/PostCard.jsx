import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.title}>
        <Link to={`/posts/${post._id}`} style={styles.link}>
          {post.title}
        </Link>
      </h2>
      <p style={styles.meta}>
        {post.author} · {new Date(post.createdAt).toLocaleDateString("tr-TR")}
      </p>
      <p style={styles.excerpt}>
        {post.content.substring(0, 150)}...
      </p>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: "24px",
    marginBottom: 16,
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
  },
  title: { margin: "0 0 8px", fontSize: 20 },
  link: { color: "#1a1a1a", textDecoration: "none" },
  meta: { color: "#888", fontSize: 13, margin: "0 0 12px" },
  excerpt: { color: "#444", lineHeight: 1.6, margin: 0 },
};