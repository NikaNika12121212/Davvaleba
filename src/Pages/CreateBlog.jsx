import { useContext, useState } from "react";
import { BlogContext } from "../Context/BlogContextConfig";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const { addBlog } = useContext(BlogContext);

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBlog = {
      id: Date.now(),
      title,
      description,
    };

    addBlog(newBlog);

    navigate("/");
  };

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "40px" }}>Create new blog</h1>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          width: "400px",
          margin: "40px auto",
        }}
      >
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        rows="10"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Create</button>
      </form>
    </div>
  );
}