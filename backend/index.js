import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config({});
const app = express();
const server = createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 5000;

io.on("connection", (socket) => {
  socket.on("userJoined", (data) => {
    const { name, roomCode, host, presenter } = data;
    socket.join(roomCode);
    socket.emit("userIsJoined", { success: true });
  });
});

server.listen(PORT, () => {
  console.log(`Server is Started at ${PORT}`);
});
