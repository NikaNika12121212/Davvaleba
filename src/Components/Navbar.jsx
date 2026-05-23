import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        padding: "20px",
        borderBottom: "1px solid gray",
      }}
    >
      <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
        Blogs
      </Link>
      <Link to="/create" style={{ textDecoration: "none", color: "inherit" }}>
        Create
      </Link>
    </nav>
  );
}