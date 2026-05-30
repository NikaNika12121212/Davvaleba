import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Blogs</Link>
      <Link to="/create">Create</Link>
    </nav>
  );
}