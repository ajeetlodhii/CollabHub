import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Bell, MessageSquare, Plus, User, Menu, X, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinks = [
    { to: "/", label: "Feed", icon: MessageSquare },
    { to: "/chat", label: "Messages", icon: MessageSquare },
    { to: "/profile", label: "Profile", icon: User },
  ];

  return (
    <nav className="navbar navbar-expand-md navbar-light bg-white shadow-sm sticky-top">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          CollabHub
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Desktop Menu */}
        <div className="collapse navbar-collapse d-none d-md-flex justify-content-between">
          
          {/* Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "fw-bold text-primary" : ""}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Section */}
          <div className="d-flex align-items-center gap-3">

            {/* Notification */}
            <Bell />

            {/* Create Post */}
            <Link to="/create-post" className="btn btn-primary btn-sm">
              <Plus size={16} /> Post
            </Link>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="btn btn-outline-danger btn-sm"
            >
              <LogOut size={16} />
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white shadow p-3 d-md-none"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className="d-block py-2 text-dark"
              >
                {link.label}
              </NavLink>
            ))}

            <Link
              to="/create-post"
              className="btn btn-primary w-100 mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Create Post
            </Link>

            <button
              onClick={handleLogout}
              className="btn btn-danger w-100 mt-2"
            >
              Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;