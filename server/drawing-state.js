// Server-side drawing history

let strokes = [];

// Add new stroke
function addStroke(stroke) {
  strokes.push(stroke);
}

// Undo last stroke of a specific user
function undoStroke(userId) {
  for (let i = strokes.length - 1; i >= 0; i--) {
    if (strokes[i].userId === userId) {
      strokes.splice(i, 1);
      break;
    }
  }
}

module.exports = {
  strokes,
  addStroke,
  undoStroke
};
