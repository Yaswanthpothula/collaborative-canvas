const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

ctx.lineCap = "round";
ctx.lineJoin = "round";

let isDrawing = false;
let currentStroke = null;
let currentColor = "#000000";
let currentWidth = 5;

function getPos(e) {
  return {
    x: e.clientX,
    y: e.clientY
  };
}

function startDrawing(e) {
  isDrawing = true;
  const pos = getPos(e);

  currentStroke = {
    userId: socket.id,
    color: currentColor,
    width: currentWidth,
    points: [pos]
  };
}

function draw(e) {
  if (!isDrawing) return;

  const pos = getPos(e);
  const points = currentStroke.points;
  points.push(pos);

  ctx.strokeStyle = currentStroke.color;
  ctx.lineWidth = currentStroke.width;

  ctx.beginPath();
  ctx.moveTo(points[points.length - 2].x, points[points.length - 2].y);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
}

function stopDrawing() {
  if (!isDrawing) return;
  isDrawing = false;
  socket.emit("stroke", currentStroke);
}

function drawStroke(stroke) {
  ctx.strokeStyle = stroke.color;
  ctx.lineWidth = stroke.width;

  for (let i = 1; i < stroke.points.length; i++) {
    ctx.beginPath();
    ctx.moveTo(stroke.points[i - 1].x, stroke.points[i - 1].y);
    ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
    ctx.stroke();
  }
}

canvas.addEventListener("mousedown", startDrawing);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stopDrawing);
canvas.addEventListener("mouseleave", stopDrawing);

