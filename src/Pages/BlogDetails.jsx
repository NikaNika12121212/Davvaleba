import { useContext } from "react";
import { BlogContext } from "../Context/BlogContextConfig";
import { useParams, Link } from "react-router-dom";
import "./BlogDetails.css";

export default function BlogDetails() {
  const { blogs } = useContext(BlogContext);

  const { id } = useParams();

  const blog = blogs.find((item) => item.id === Number(id));

  if (!blog) {
    return (
      <div className="blog-details-container">
        <h1>Blog not found</h1>
      </div>
    );
  }

  return (
    <div className="blog-details-container">
      <div className="blog-details-header">
        <Link to="/">
          <button className="back-button">← Back</button>
        </Link>
      </div>
      <div className="blog-details-content">
        <h1>{blog.title}</h1>
        <p>{blog.description}</p>
      </div>
    </div>
  );
}