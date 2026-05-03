import React from "react";
import { User as UserIcon, MapPin, Calendar } from "lucide-react";

function ProfileCard({ user, isCompact = false }) {

  // ✅ Compact Version
  if (isCompact) {
    return (
      <div className="d-flex align-items-center gap-3 p-2 border rounded bg-white shadow-sm">

        <div
          className="rounded-circle bg-light d-flex align-items-center justify-content-center"
          style={{ width: "40px", height: "40px" }}
        >
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="rounded-circle"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <UserIcon size={18} />
          )}
        </div>

        <div>
          <strong>{user.name}</strong>
          <div className="text-muted small">{user.role}</div>
        </div>

      </div>
    );
  }

  // ✅ Full Profile Card
  return (
    <div className="card shadow-sm">

      {/* Top Banner */}
      <div className="bg-primary" style={{ height: "80px" }} />

      <div className="card-body text-center">

        {/* Avatar */}
        <div className="mb-3">
          <div
            className="mx-auto rounded-circle bg-light d-flex align-items-center justify-content-center"
            style={{ width: "80px", height: "80px", marginTop: "-40px" }}
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="rounded-circle"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <UserIcon size={30} />
            )}
          </div>
        </div>

        <h5>{user.name}</h5>
        <span className="badge bg-primary mb-2">{user.role}</span>

        {/* Info */}
        <div className="text-muted small mb-3">
          <div className="d-flex justify-content-center align-items-center gap-2">
            <MapPin size={14} /> {user.location || "Unknown"}
          </div>
          <div className="d-flex justify-content-center align-items-center gap-2 mt-1">
            <Calendar size={14} /> Joined 2026
          </div>
        </div>

        {/* Skills */}
        <div className="mb-3">
          {user.skills?.map((skill, i) => (
            <span key={i} className="badge bg-info text-dark me-1 mb-1">
              {skill}
            </span>
          ))}
        </div>

        {/* Button */}
        <button className="btn btn-primary w-100">
          Edit Profile
        </button>

      </div>
    </div>
  );
}

export default ProfileCard;