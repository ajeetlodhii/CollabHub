import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";

function Layout() {
  return (
    <div className="min-vh-100 bg-light">

      {/* Navbar */}
      <Navbar />

      {/* Animated Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="container py-4"
      >
        <Outlet />
      </motion.main>

      {/* Footer */}
      <footer className="bg-white border-top mt-5 py-5">
        <div className="container">
          <div className="row">

            <div className="col-md-6">
              <h5 className="fw-bold">CollabHub</h5>
              <p className="text-muted small">
                Empowering students to collaborate, build projects, and grow together.
                Find teammates, share ideas, and build amazing things.
              </p>
            </div>

            <div className="col-md-3">
              <h6 className="fw-bold">Platform</h6>
              <ul className="list-unstyled text-muted small">
                <li>How it works</li>
                <li>Safety</li>
                <li>Pricing</li>
              </ul>
            </div>

            <div className="col-md-3">
              <h6 className="fw-bold">Community</h6>
              <ul className="list-unstyled text-muted small">
                <li>Blog</li>
                <li>Stories</li>
                <li>Support</li>
              </ul>
            </div>

          </div>

          <div className="text-center mt-4 text-muted small">
            © 2026 CollabHub. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}

export default Layout;