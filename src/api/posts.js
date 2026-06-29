import axios from "axios";

const API = axios.create({ baseURL: "https://blog-backend-ojk6.onrender.com/api" });

export const getPosts = () => API.get("/posts");
export const getPost = (id) => API.get(`/posts/${id}`);
export const createPost = (data) => API.post("/posts", data);
export const deletePost = (id) => API.delete(`/posts/${id}`);