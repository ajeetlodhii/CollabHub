import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { useData } from "../contexts/DataContext";
import PostCard from "../components/PostCard";

function Profile() {
  const { user } = useAuth();
  const { posts } = useData();

  if (!user) return null;

  const userPosts = posts.filter((p) => p.authorId === user.id);

  return (
    <div className="container mt-4">

      {/* Profile Header */}
      <div className="card p-4 mb-4 shadow">
        <div className="d-flex align-items-center gap-4 flex-wrap">

          <img
            src={user.avatar}
            alt="avatar"
            style={{ width: "120px", height: "120px", borderRadius: "10px" }}
          />

          <div>
            <h3>{user.name}</h3>
            <p className="text-muted">{user.bio}</p>
            <span className="badge bg-primary">{user.role}</span>
          </div>

          <div className="ms-auto">
            <button className="btn btn-outline-secondary me-2">
              Settings
            </button>
            <button className="btn btn-primary">
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="row">

        {/* Left Sidebar */}
        <div className="col-md-4">

          <div className="card p-3 mb-3">
            <h5>Skills</h5>
            <div>
              {user.skills.map((skill, index) => (
                <span key={index} className="badge bg-secondary me-2 mb-2">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="card p-3 mb-3">
            <h5>Stats</h5>
            <p>Projects: {userPosts.length}</p>
            <p>Collaborations: 24</p>
            <p>Response Rate: 99%</p>
          </div>

          <div className="card p-3">
            <h5>Location</h5>
            <p>{user.location}</p>
          </div>
        </div>

        {/* Right Content */}
        <div className="col-md-8">

          <h4 className="mb-3">My Posts</h4>

          {userPosts.length > 0 ? (
            userPosts.map((post) => (
              <PostCard key={post.id} post={post} author={user} />
            ))
          ) : (
            <p>No posts yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;