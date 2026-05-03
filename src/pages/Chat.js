import React, { useState, useEffect, useRef } from "react";
import { Send } from "lucide-react";
import { dummyUsers } from "../data/dummyData";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { useData } from "../contexts/DataContext";

function Chat() {
  const [messageText, setMessageText] = useState("");
  const [selectedUser, setSelectedUser] = useState(dummyUsers[1]);
  const { user: currentUser } = useAuth();
  const { messages, addMessage } = useData();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const conversation = messages.filter(
    (m) =>
      (m.senderId === currentUser?.id &&
        m.receiverId === selectedUser.id) ||
      (m.senderId === selectedUser.id &&
        m.receiverId === currentUser?.id)
  );

  const handleSendMessage = () => {
    if (!messageText.trim() || !currentUser) return;

    addMessage({
      senderId: currentUser.id,
      receiverId: selectedUser.id,
      text: messageText,
    });

    setMessageText("");
  };

  return (
    <div className="row" style={{ height: "80vh" }}>

      {/* Sidebar */}
      <div className="col-md-4 border-end">
        <h5 className="p-3">Chats</h5>

        {dummyUsers.slice(1).map((user) => (
          <div
            key={user.id}
            className={`p-3 border-bottom cursor-pointer ${
              selectedUser.id === user.id ? "bg-light" : ""
            }`}
            onClick={() => setSelectedUser(user)}
          >
            <strong>{user.name}</strong>
            <div className="text-muted small">{user.role}</div>
          </div>
        ))}
      </div>

      {/* Chat Area */}
      <div className="col-md-8 d-flex flex-column">

        {/* Header */}
        <div className="border-bottom p-3">
          <strong>{selectedUser.name}</strong>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-grow-1 p-3"
          style={{ overflowY: "auto" }}
        >
          {conversation.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`mb-2 ${
                msg.senderId === currentUser?.id
                  ? "text-end"
                  : "text-start"
              }`}
            >
              <span
                className={`badge ${
                  msg.senderId === currentUser?.id
                    ? "bg-primary"
                    : "bg-secondary"
                }`}
              >
                {msg.text}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="p-3 border-top d-flex gap-2">
          <input
            type="text"
            className="form-control"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Type a message..."
          />
          <button
            className="btn btn-primary"
            onClick={handleSendMessage}
          >
            <Send size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}

export default Chat;