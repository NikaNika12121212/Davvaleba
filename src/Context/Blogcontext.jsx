import { useState } from "react";
import { BlogContext } from "./BlogContextConfig";


export default function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "First Blog",
      description: "This is first blog description",
    },
    {
      id: 2,
      title: "Second Blog",
      description: "This is second blog description",
    },
  ]);

  const addBlog = (newBlog) => {
    setBlogs([...blogs, newBlog]);
  };

  return (
    <BlogContext.Provider value={{ blogs, addBlog }}>
      {children}
    </BlogContext.Provider>
  );
}