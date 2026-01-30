const socket = io();

socket.on("init", (allStrokes) => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  allStrokes.forEach(drawStroke);
});

socket.on("stroke", (stroke) => {
  drawStroke(stroke);
});

