
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, Menu, X, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  
const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Safety Guides", href: "/#safety" },
  { name: "Disaster News", href: "/#news" },
];

const handleNavigation = (href) => {
  setIsOpen(false);

  if (href === "/") {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const sectionId = href.split("#")[1];

  if (window.location.pathname === "/") {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  } else {
    navigate(href);
  }
};


  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/");
  };

  return (
    <header className="navbar">
      <nav className="nav-container">
        <Link to="/" className="nav-logo">
          <ShieldCheck size={30} />
          <span>Res<span>Q</span></span>
        </Link>

        <div className="nav-links">
          {links.map((link) => (
        <button
            key={link.name}
            className="nav-section-link"
             onClick={() => handleNavigation(link.href)}
             >
            {link.name}
          </button>
        ))}
        </div>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <span className="nav-user">
                <User size={17} />
                {user?.name || "User"}
              </span>

              <button className="nav-logout" onClick={handleLogout}>
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-link">
                Login
              </Link>
              <Link to="/register" className="nav-cta">
                Get Started
              </Link>
            </>
          )}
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
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {isAuthenticated ? (
            <>
              <span className="nav-user">
                <User size={17} />
                {user?.name || "User"}
              </span>

              <button className="nav-logout" onClick={handleLogout}>
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsOpen(false)}>
                Login
              </Link>
              <Link
                to="/register"
                className="nav-cta"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;
