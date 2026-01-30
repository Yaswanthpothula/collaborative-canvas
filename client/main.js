const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const eraserBtn = document.getElementById("eraser");
const undoBtn = document.getElementById("undo");

colorPicker.addEventListener("change", (e) => {
  currentColor = e.target.value;
});

brushSize.addEventListener("input", (e) => {
  currentWidth = e.target.value;
});

eraserBtn.addEventListener("click", () => {
  currentColor = "#ffffff";
  currentWidth = 20;
});

undoBtn.addEventListener("click", () => {
  socket.emit("undo");
});

