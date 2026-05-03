import React, { useState } from "react";
import ProfileCard from "../components/ProfileCard";
import PostCard from "../components/PostCard";
import { useData } from "../contexts/DataContext";
import { useAuth } from "../contexts/AuthContext";
import { dummyUsers } from "../data/dummyData";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const { posts } = useData();
  const { user: currentUser } = useAuth();

  if (!currentUser) return null;

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <div className="row">

        {/* LEFT SIDEBAR */}
        <div className="col-md-3 d-none d-md-block">
          <ProfileCard user={currentUser} />

          <div className="card mt-3 p-3">
            <h6>Trending Skills</h6>
            <div>
              {["React", "Python", "AI", "UI/UX"].map((skill) => (
                <span key={skill} className="badge bg-secondary me-2 mt-2">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* MAIN FEED */}
        <div className="col-md-6">

          {/* SEARCH */}
          <div className="card p-3 mb-3">
            <div className="input-group">
              <span className="input-group-text">
                <Search size={16} />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* POSTS */}
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <motion.div key={post.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <PostCard
                  post={post}
                  author={
                    dummyUsers.find((u) => u.id === post.authorId) ||
                    dummyUsers[0]
                  }
                />
              </motion.div>
            ))
          ) : (
            <div className="text-center p-4">
              <h5>No posts found</h5>
            </div>
          )}
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="col-md-3 d-none d-md-block">

          <div className="card p-3 mb-3 text-center">
            <h6>Upgrade to Pro</h6>
            <button className="btn btn-primary btn-sm mt-2">
              View Plans
            </button>
          </div>

          <div className="card p-3">
            <h6>Recommended</h6>
            <div className="d-flex align-items-center mt-2">
              <img
                src={dummyUsers[1].avatar}
                alt=""
                width="40"
                className="rounded-circle me-2"
              />
              <div>
                <strong>{dummyUsers[1].name}</strong>
                <div className="small text-muted">Skill Match</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;