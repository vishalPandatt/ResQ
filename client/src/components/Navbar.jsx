
import { useState } from "react";
import { ShieldCheck, Menu, X } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Safety Guides", href: "#safety" },
    { name: "Disaster News", href: "#news" },
  ];

  return (
    <header className="navbar">
      <nav className="nav-container">
        <a href="/" className="nav-logo">
          <ShieldCheck size={30} />
          <span>Res<span>Q</span></span>
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a href="/login" className="login-link">Login</a>
          <a href="/register" className="nav-cta">Get Started</a>
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {isOpen && (
        <div className="mobile-menu">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="/login">Login</a>
          <a href="/register" className="nav-cta">Get Started</a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
