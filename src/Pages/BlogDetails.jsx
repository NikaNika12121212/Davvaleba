import { useContext } from "react";
import { BlogContext } from "../Context/BlogContextConfig";
import { useParams, Link } from "react-router-dom";

export default function BlogDetails() {
  const { blogs } = useContext(BlogContext);

  const { id } = useParams();

  const blog = blogs.find((item) => item.id === Number(id));

  if (!blog) {
    return <h1>Blog not found</h1>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">
        <button>Back</button>
      </Link>

      <h1>{blog.title}</h1>

      <p>{blog.description}</p>
    </div>
  );
}