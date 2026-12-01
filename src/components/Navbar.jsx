import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="flex justify-center py-3 bg-ink border-b border-gold/40 sticky top-0 z-40">
      <Link to="/">
        <img src={logo} alt="Aurea by A&A" className="h-20 md:h-24 w-auto object-contain" />
      </Link>
    </nav>
  );
}