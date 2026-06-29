import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createPost } from "../api/posts";

export default function NewPost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "", author: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createPost(form);
      navigate("/");
    } catch (err) {
      alert("Hata: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.back}>← Geri</Link>
      <h1 style={styles.heading}>Yeni Yazı</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input name="title" placeholder="Başlık" value={form.title}
          onChange={handleChange} required style={styles.input} />
        <input name="author" placeholder="Yazar" value={form.author}
          onChange={handleChange} style={styles.input} />
        <textarea name="content" placeholder="İçerik..." value={form.content}
          onChange={handleChange} required style={styles.textarea} />
        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? "Kaydediliyor..." : "Yayınla"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: 720, margin: "0 auto", padding: "40px 20px" },
  back: { color: "#888", textDecoration: "none", fontSize: 14 },
  heading: { margin: "16px 0 32px", fontSize: 28 },
  form: { display: "flex", flexDirection: "column", gap: 16 },
  input: { padding: "12px 16px", borderRadius: 8, border: "1px solid #ddd", fontSize: 15 },
  textarea: { padding: "12px 16px", borderRadius: 8, border: "1px solid #ddd", fontSize: 15, minHeight: 200, resize: "vertical" },
  button: { background: "#1a1a1a", color: "#fff", border: "none", padding: "12px 24px", borderRadius: 8, fontSize: 15, cursor: "pointer" },
};