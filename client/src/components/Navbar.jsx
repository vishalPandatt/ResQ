
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Menu,
  X,
  LogOut,
  User,
  ChevronDown,
  LayoutDashboard,
  PlusCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Safety Guides", href: "/safety-guides" },
    { name: "Disaster News", href: "/#news" },
    { name: "Emergency Contacts", href: "/emergency-contacts" },
  ];

  const dashboardRoutes = {
    user: "/dashboard",
    volunteer: "/volunteer/dashboard",
    admin: "/admin/dashboard",
  };

  const dashboardPath = dashboardRoutes[user?.role];

  const canReportDisaster = ["user", "volunteer"].includes(user?.role);

  // NAVIGATION HANDLER
  const handleNavigation = (href) => {
    setIsOpen(false);
    setProfileOpen(false);

    // Home page
    if (href === "/") {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Normal page navigation
    if (!href.includes("#")) {
      navigate(href);
      return;
    }

    // Homepage section navigation
    const sectionId = href.split("#")[1];

    if (window.location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      navigate(href);
    }
  };

  // LOGOUT HANDLER
  const handleLogout = () => {
    logout();
    setIsOpen(false);
    setProfileOpen(false);
    navigate("/");
  };

  // DASHBOARD NAVIGATION
  const handleProfileNavigation = () => {
    setProfileOpen(false);
    setIsOpen(false);

    if (dashboardPath) {
      navigate(dashboardPath);
    }
  };

  // REPORT DISASTER NAVIGATION
  const handleReportNavigation = () => {
    setProfileOpen(false);
    setIsOpen(false);
    navigate("/report-disaster");
  };

  return (
    <header className="navbar">
      <nav className="nav-container">

        {/* LOGO */}
        <Link to="/" className="nav-logo">
          <img
            src="/favicon.svg"
            alt="ResQ Logo"
            className="nav-logo-image"
          />
          <span>
            Res<span>Q</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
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

        {/* DESKTOP ACTIONS */}
        <div className="nav-actions">
          {isAuthenticated ? (
            <div className="profile-wrapper">
              <button
                className="profile-trigger"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-expanded={profileOpen}
                aria-haspopup="true"
              >
                <User size={18} />
                <span>{user?.name || "User"}</span>
                <ChevronDown size={16} />
              </button>

              {profileOpen && (
                <div className="profile-dropdown">
                  <div className="profile-dropdown-user">
                    <strong>{user?.name || "User"}</strong>
                    <span>{user?.role || "Member"}</span>
                  </div>

                  {/* DASHBOARD */}
                  {dashboardPath && (
                    <button
                      className="profile-dropdown-link"
                      onClick={handleProfileNavigation}
                    >
                      <LayoutDashboard size={17} />
                      Dashboard
                    </button>
                  )}

                  {/* REPORT DISASTER */}
                  {canReportDisaster && (
                    <button
                      className="profile-dropdown-link"
                      onClick={handleReportNavigation}
                    >
                      <PlusCircle size={17} />
                      Report a Disaster
                    </button>
                  )}

                  {/* LOGOUT */}
                  <button
                    className="profile-dropdown-logout"
                    onClick={handleLogout}
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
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

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-toggle"
          onClick={() => {
            setIsOpen(!isOpen);
            setProfileOpen(false);
          }}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="mobile-menu">

          {links.map((link) => (
            <button
              key={link.name}
              className="nav-section-link"
              onClick={() => handleNavigation(link.href)}
            >
              {link.name}
            </button>
          ))}

          {isAuthenticated ? (
            <>
              <div className="mobile-profile-info">
                <User size={17} />
                <span>{user?.name || "User"}</span>
              </div>

              {/* MOBILE DASHBOARD */}
              {dashboardPath && (
                <Link
                  to={dashboardPath}
                  onClick={() => setIsOpen(false)}
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>
              )}

              {/* MOBILE REPORT DISASTER */}
              {canReportDisaster && (
                <Link
                  to="/report-disaster"
                  onClick={() => setIsOpen(false)}
                >
                  <PlusCircle size={17} />
                  Report a Disaster
                </Link>
              )}

              {/* MOBILE LOGOUT */}
              <button
                className="nav-logout"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
              >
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
