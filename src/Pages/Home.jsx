import { useContext } from "react";
import { BlogContext } from "../Context/BlogContextConfig";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const { blogs } = useContext(BlogContext);

  return (
    <div className="home-container">
      {blogs.map((blog) => (
        <div key={blog.id} className="blog-card">
          <h2>{blog.title}</h2>
          <p>{blog.description.slice(0, 50)}...</p>
          <Link to={`/blog/${blog.id}`}>
            <button>Show More</button>
          </Link>
        </div>
      ))}
    </div>
  );
}