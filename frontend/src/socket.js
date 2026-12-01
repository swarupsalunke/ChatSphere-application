import { io } from "socket.io-client";

export const socket = io(
  import.meta.env.VITE_API_URL || "https://chatsphere-application-2.onrender.com"
);