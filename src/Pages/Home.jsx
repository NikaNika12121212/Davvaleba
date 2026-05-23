import { useContext } from "react";
import { BlogContext } from "../Context/BlogContextConfig";
import { Link } from "react-router-dom";

export default function Home() {
  const { blogs } = useContext(BlogContext);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        padding: "20px",
      }}
    >
      {blogs.map((blog) => (
        <div
          key={blog.id}
          style={{
            border: "1px solid black",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>{blog.title}</h2>

          <p>
            {blog.description.slice(0, 50)}
          </p>

          <Link to={`/blog/${blog.id}`}>
            <button>show more</button>
          </Link>
        </div>
      ))}
    </div>
  );
}