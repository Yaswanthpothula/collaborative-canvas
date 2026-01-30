const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { strokes, addStroke, undoStroke } = require("./drawing-state");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("client"));

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send existing drawing to new user
  socket.emit("init", strokes);

  socket.on("stroke", (stroke) => {
    addStroke(stroke);
    socket.broadcast.emit("stroke", stroke);
  });

  socket.on("undo", () => {
    undoStroke(socket.id);
    io.emit("init", strokes);
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
