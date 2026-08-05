import { io } from "socket.io-client";

let socket;

// Call once after login with the user's id to receive real-time events
export function connectSocket(userId) {
  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000");
  }
  socket.on("connect", () => socket.emit("identify", userId));
  return socket;
}

export function getSocket() {
  return socket;
}
