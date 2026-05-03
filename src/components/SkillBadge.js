import React from "react";

function SkillBadge({ skill, variant = "primary", onClick }) {

  // Bootstrap variants mapping
  const variants = {
    primary: "bg-primary",
    secondary: "bg-success",
    outline: "border border-secondary text-secondary bg-light"
  };

  return (
    <span
      onClick={onClick}
      className={`badge ${variants[variant]} me-1 mb-1`}
      style={{
        cursor: onClick ? "pointer" : "default",
        padding: "6px 10px",
        fontSize: "12px"
      }}
    >
      {skill}
    </span>
  );
}

export default SkillBadge;