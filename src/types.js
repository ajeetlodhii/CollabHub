// User Object Structure
export const User = {
  id: "",
  name: "",
  email: "",
  avatar: "",
  bio: "",
  skills: [],
  role: "developer", // developer | designer | marketer | other
  location: "",
  joinedAt: ""
};

// Post Object Structure
export const Post = {
  id: "",
  authorId: "",
  title: "",
  description: "",
  tags: [],
  requiredSkills: [],
  status: "open", // open | closed | in-progress
  createdAt: "",
  likes: 0
};

// Chat Message Structure
export const ChatMessage = {
  id: "",
  senderId: "",
  receiverId: "",
  text: "",
  timestamp: ""
};

// Notification Structure
export const Notification = {
  id: "",
  userId: "",
  title: "",
  message: "",
  type: "system", // like | match | message | system
  read: false,
  createdAt: ""
};