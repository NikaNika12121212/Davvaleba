import { useContext, useState } from "react";
import { BlogContext } from "../Context/BlogContextConfig";
import { useNavigate } from "react-router-dom";
import "./CreateBlog.css";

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
    <div className="create-blog-container">
      <div className="create-blog-card">
        <h1>Create New Blog</h1>
        <form onSubmit={handleSubmit} className="create-blog-form">
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              placeholder="Enter blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              placeholder="Enter blog description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="form-submit-btn">
            Create Blog
          </button>
        </form>
      </div>
    </div>
  );
}