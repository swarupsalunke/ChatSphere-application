import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { onMessage } from "firebase/messaging";
import { messaging } from "./firebase";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";

function App() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("Notification" in window) ||
      !("serviceWorker" in navigator)
    ) {
      return undefined;
    }

    return onMessage(messaging, async (payload) => {
      if (Notification.permission !== "granted") return;

      const title =
        payload.notification?.title || payload.data?.title || "ChatSphere";
      const body =
        payload.notification?.body || payload.data?.body || "New message";

      try {
        const registration = await navigator.serviceWorker.ready;
        await registration.showNotification(title, {
          body,
          icon: "/logo.svg",
          data: { url: payload.data?.url || "/chat" },
        });
      } catch (error) {
        console.error("Unable to show foreground notification:", error);
      }
    });
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/chat" element={<Chat />} />
    </Routes>
  );
}

export default App;