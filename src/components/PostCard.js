import React from "react";
import { Heart, MessageCircle, Share2, MoreHorizontal, User as UserIcon } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";

function PostCard({ post, author }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card shadow-sm mb-4"
    >
      <div className="card-body">

        {/* Header */}
        <div className="d-flex justify-content-between mb-3">
          <div className="d-flex align-items-center gap-2">

            {/* Avatar */}
            <div
              className="rounded-circle bg-light d-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
            >
              {author.avatar ? (
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="rounded-circle"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <UserIcon size={18} />
              )}
            </div>

            <div>
              <strong>{author.name}</strong>
              <div className="text-muted small">
                {formatDistanceToNow(new Date(post.createdAt))} ago
              </div>
            </div>
          </div>

          <MoreHorizontal />
        </div>

        {/* Content */}
        <h5>{post.title}</h5>
        <p className="text-muted">{post.description}</p>

        {/* Tags */}
        <div className="mb-2">
          {post.tags?.map((tag, i) => (
            <span key={i} className="badge bg-primary me-1">
              #{tag}
            </span>
          ))}
        </div>

        {/* Skills */}
        <div className="mb-3">
          {post.requiredSkills?.map((skill, i) => (
            <span key={i} className="badge bg-info text-dark me-1">
              {skill}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="d-flex justify-content-between border-top pt-3">
          <div className="d-flex gap-3">

            <button className="btn btn-light btn-sm d-flex align-items-center gap-1">
              <Heart size={16} />
              {post.likes || 0}
            </button>

            <button className="btn btn-light btn-sm d-flex align-items-center gap-1">
              <MessageCircle size={16} />
              Message
            </button>

          </div>

          <button className="btn btn-light btn-sm">
            <Share2 size={16} />
          </button>
        </div>

      </div>
    </motion.div>
  );
}

export default PostCard;