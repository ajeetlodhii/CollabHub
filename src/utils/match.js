// Calculate skill match percentage
export const calculateSkillMatch = (user, post) => {
  const userSkills = new Set(user.skills.map(s => s.toLowerCase()));
  const requiredSkills = post.requiredSkills.map(s => s.toLowerCase());

  if (requiredSkills.length === 0) return 100;

  const matches = requiredSkills.filter(skill =>
    userSkills.has(skill)
  ).length;

  return Math.round((matches / requiredSkills.length) * 100);
};


// Find top collaborators based on skill match
export const findTopCollaborators = (post, users) => {
  return users
    .filter(u => u.id !== post.authorId)
    .map(user => ({
      user,
      matchScore: calculateSkillMatch(user, post)
    }))
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
};