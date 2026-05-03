import React, { useState } from "react";
import { Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatDistanceToNow } from "date-fns";
import { useData } from "../contexts/DataContext";

function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, markNotificationRead } = useData();

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleClick = (id) => {
    markNotificationRead(id);
  };

  return (
    <div className="position-relative">

      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-light position-relative"
      >
        <Bell size={18} />

        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <div
              className="position-fixed top-0 start-0 w-100 h-100"
              onClick={() => setIsOpen(false)}
            />

            {/* Notification Box */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="position-absolute end-0 mt-2 bg-white shadow rounded"
              style={{ width: "300px", zIndex: 1000 }}
            >

              {/* Header */}
              <div className="p-3 border-bottom d-flex justify-content-between">
                <strong>Notifications</strong>
                <button
                  className="btn btn-sm btn-link"
                  onClick={() => notifications.forEach(n => markNotificationRead(n.id))}
                >
                  Mark all
                </button>
              </div>

              {/* List */}
              <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-3 border-bottom ${!notif.read ? "bg-light" : ""}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => handleClick(notif.id)}
                    >
                      <div className="fw-bold">{notif.title}</div>
                      <div className="small text-muted">{notif.message}</div>
                      <div className="small text-secondary mt-1">
                        {formatDistanceToNow(new Date(notif.createdAt))} ago
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-3 text-center text-muted">
                    No notifications
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-2 text-center border-top">
                <small className="text-muted">View all activity</small>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default NotificationBell;