// King and pawn opposition trainer. No dependencies.
(function () {
  "use strict";
  var GLYPH = { K: "♔", P: "♙", k: "♚", p: "♟" };
  var LABEL = { W: "wins", D: "draws", L: "loses" };
  var idx = 0, score = 0, tried = {};
  function board(fen) {
    var rows = fen.split(" ")[0].split("/"), h = '<table class="board" aria-label="Board diagram">';
    for (var r = 0; r < 8; r++) {
      h += "<tr>"; var f = 0;
      for (var i = 0; i < rows[r].length; i++) {
        var c = rows[r][i], n = parseInt(c, 10), k = isNaN(n) ? 1 : n;
        for (var j = 0; j < k; j++) { h += '<td class="' + ((r + f) % 2 ? "d" : "l") + '">' + (isNaN(n) ? GLYPH[c] : "") + "</td>"; f++; }
      }
      h += '<th scope="row">' + (8 - r) + "</th></tr>";
    }
    return h + '<tr class="files"><td>a</td><td>b</td><td>c</td><td>d</td><td>e</td><td>f</td><td>g</td><td>h</td><td></td></tr></table>';
  }
  function show() {
    var p = POSITIONS[idx];
    document.getElementById("count").textContent = "Position " + (idx + 1) + " of " + POSITIONS.length + " | first-try score: " + score;
    document.getElementById("task").textContent = p.task;
    document.getElementById("diagram").innerHTML = board(p.fen);
    document.getElementById("fenText").textContent = p.fen;
    var box = document.getElementById("choices"); box.innerHTML = "";
    Object.keys(p.moves).forEach(function (m) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = m;
      b.addEventListener("click", function () { answer(m, b); });
      box.appendChild(b);
    });
    document.getElementById("feedback").innerHTML = "";
  }
  function answer(m, btn) {
    var p = POSITIONS[idx], r = p.moves[m];
    var best = Object.keys(p.moves).some(function (k) { return p.moves[k] === "W"; }) ? "W" : "D";
    var good = r === best;
    if (!tried[idx]) { tried[idx] = true; if (good) score++; }
    btn.className = good ? "right" : "wrong";
    var side = p.fen.split(" ")[1] === "w" ? "White" : "Black";
    document.getElementById("feedback").innerHTML = '<div class="verdict ' + (good ? "good" : "mate") + '"><strong>' + m + ": " + side + " " + LABEL[r] +
      (good ? ". Correct." : ". Try again.") + "</strong><p>" + (good ? p.why : "Best possible result here: " + side + " " + LABEL[best] + ".") + "</p></div>";
    document.getElementById("count").textContent = "Position " + (idx + 1) + " of " + POSITIONS.length + " | first-try score: " + score;
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("next").addEventListener("click", function () { idx = (idx + 1) % POSITIONS.length; show(); });
    document.getElementById("prev").addEventListener("click", function () { idx = (idx + POSITIONS.length - 1) % POSITIONS.length; show(); });
    show();
  });
})();
