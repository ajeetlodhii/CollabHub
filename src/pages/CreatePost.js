import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, PlusCircle } from 'lucide-react';
import { motion } from "framer-motion";
import { useData } from "../contexts/DataContext";
import { useAuth } from "../contexts/AuthContext";

function CreatePost() {
  const navigate = useNavigate();
  const { addPost } = useData();
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleAddSkill = (e) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault();
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);

    addPost({
      authorId: user.id,
      title,
      description,
      tags,
      requiredSkills: skills,
      status: "open",
    });

    setTimeout(() => {
      setIsSubmitting(false);
      navigate("/");
    }, 1000);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex align-items-center mb-4">
        <button
          className="btn btn-light me-3"
          onClick={() => navigate(-1)}
        >
          <X size={18} />
        </button>
        <h3>Create New Post</h3>
      </div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="card p-4 shadow-sm"
      >
        {/* Title */}
        <div className="mb-3">
          <label className="form-label">Project Title</label>
          <input
            type="text"
            className="form-control"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Description */}
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="4"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Tags */}
        <div className="mb-3">
          <label className="form-label">Tags</label>
          <div className="mb-2">
            {tags.map((tag, i) => (
              <span key={i} className="badge bg-primary me-2">
                {tag}
              </span>
            ))}
          </div>
          <input
            type="text"
            className="form-control"
            placeholder="Press Enter to add"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
          />
        </div>

        {/* Skills */}
        <div className="mb-3">
          <label className="form-label">Required Skills</label>
          <div className="mb-2">
            {skills.map((skill, i) => (
              <span key={i} className="badge bg-success me-2">
                {skill}
              </span>
            ))}
          </div>
          <input
            type="text"
            className="form-control"
            placeholder="Press Enter to add"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleAddSkill}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Posting..." : "Create Post"}
        </button>
      </motion.form>
    </div>
  );
}

export default CreatePost;