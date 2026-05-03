import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { storage } from "../utils/storage";
import { useAuth } from "../contexts/AuthContext"; // ✅ ADD THIS

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth(); // ✅ USE CONTEXT

  const handleSignup = () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    const users = storage.get("users") || [];

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      alert("User already exists!");
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      avatar: "https://via.placeholder.com/150",
      bio: "New user on CollabHub",
      skills: [],
      role: "developer",
      location: "India",
      joinedAt: new Date().toISOString(),
    };

    // Save user list
    users.push(newUser);
    storage.set("users", users);

    // ✅ IMPORTANT: use login from AuthContext
    login(email);

    // Redirect
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <h2>Signup</h2>

      <input
        className="form-control my-2"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control my-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control my-2"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn btn-success" onClick={handleSignup}>
        Signup
      </button>
    </div>
  );
}

export default Signup;