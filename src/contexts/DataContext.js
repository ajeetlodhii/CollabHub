import { createContext, useContext, useState, useEffect } from "react";
import { storage } from "../utils/storage";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    setPosts(storage.get("posts") || []);
    setMessages(storage.get("messages") || []);
    setNotifications(storage.get("notifications") || []);
  }, []);

  const addPost = (newPost) => {
    const post = {
      ...newPost,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    const updated = [post, ...posts];
    setPosts(updated);
    storage.set("posts", updated);
  };

  const addMessage = (msg) => {
    const newMsg = {
      ...msg,
      id: Date.now(),
      timestamp: new Date().toISOString(),
    };
    const updated = [...messages, newMsg];
    setMessages(updated);
    storage.set("messages", updated);
  };

  const markNotificationRead = (id) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    setNotifications(updated);
    storage.set("notifications", updated);
  };

  return (
    <DataContext.Provider
      value={{ posts, addPost, messages, addMessage, notifications, markNotificationRead }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);