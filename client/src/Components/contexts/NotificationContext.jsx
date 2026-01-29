// src/contexts/NotificationContext.jsx
import React, { createContext, useContext, useState } from "react";

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message, type = "info") => {
    const id = Date.now();
    setNotifications([...notifications, { id, message, type }]);

    // Auto-remove after 3s
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  };

  return (
    <NotificationContext.Provider value={{ addNotification }}>
      {children}

      {/* Notification Container */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 flex flex-col gap-2 z-50">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`px-4 py-2 rounded-lg shadow-lg text-white animate-fade-in-down
              ${n.type === "success" ? "bg-green-500" : ""}
              ${n.type === "error" ? "bg-red-500" : ""}
              ${n.type === "info" ? "bg-blue-500" : ""}
              ${n.type === "warning" ? "bg-yellow-500 text-black" : ""}
            `}
          >
            {n.message}
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};
