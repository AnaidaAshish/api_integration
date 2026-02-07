import { useEffect, useState } from "react";
import "./App.css";
import Client from "./components/axios.js";
const App = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getPosts = async () => {
    try {
      setLoading(true);
      const response = await Client.get("?_limit=10");
      console.log(response);
      setPosts(response.data);
    } catch (error) {
      console.log("error", error);
      setError("Failed to fetch posts.");
    } finally {
      setLoading(false);
    }
  };

  const addPost = async (title, body) => {
    try {
      const response = await Client.post("", {
        title,
        body,
      });
      setPosts((prev) => [...prev, response.data]);
      setTitle("");
      setBody("");
    } catch (error) {
      setError("Failed to add post.");
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    addPost(title, body);
  };

  useEffect(() => {
    getPosts();
  }, []);
  return (
    <div style={{ padding: "20px" }}>
      <h2>All Posts 📫</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <button type="submit">Add Post</button>
      </form>
      {loading && <h1>Loading.....</h1>}
      {posts?.map((post) => {
        return (
          <div
            key={post.id}
            style={{
              margin: "15px 0",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
            }}
          >
            <h2>{post?.title}</h2>
            <p>{post?.body}</p>
          </div>
        );
      })}
    </div>
  );
};

export default App;
