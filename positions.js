// Every result below comes from the Lichess 7-piece tablebase (queried 2026-12-09); FENs validated with python-chess.
// r: result of the move for the side that plays it: "W" win, "D" draw, "L" loss.
var POSITIONS = [
  { fen: "8/8/8/4k3/8/8/4PK2/8 w - - 0 1", task: "White to move. Exactly one move wins. Find it.",
    moves: { Ke3: "W", e3: "D", e4: "D", Ke1: "D", Kf1: "D", Kg1: "D", Kg2: "D", Kf3: "D", Kg3: "D" },
    why: "Ke3 takes the direct opposition (kings on e3 and e5, one square apart, Black to move). The pawn stays on e2 as a spare tempo for later. Every pawn move spends that tempo too early, and every other king move hands the opposition to Black." },
  { fen: "8/8/4k3/8/8/4K3/4P3/8 b - - 0 1", task: "Black to move. Only one move saves the game. Find it.",
    moves: { Ke5: "D", Kd5: "L", Kf5: "L", Kd6: "L", Kf6: "L", Kd7: "L", Ke7: "L", Kf7: "L" },
    why: "Ke5 takes the direct opposition. White's king cannot get past, and if White uses the pawn tempo later Black simply keeps opposing. Any other move lets the white king reach e4 or step to the side and walk up the board." },
  { fen: "8/8/4k3/8/8/4K3/4P3/8 w - - 0 1", task: "Same kings, but now White is to move. Find a winning move (there is more than one).",
    moves: { Ke4: "W", Kd4: "W", Kf4: "W", Kd2: "D", Kf2: "D", Kd3: "D", Kf3: "D" },
    why: "With White to move, the king steps forward to the fourth rank. d4, e4 and f4 are the key squares of a pawn on e2: once the white king stands on one of them, the pawn queens whatever Black does. Sideways or backward moves give Black time to play ...Ke5." },
  { fen: "4k3/8/8/8/8/8/4P3/4K3 w - - 0 1", task: "Kings far apart. White to move: which moves keep the win?",
    moves: { Kd2: "W", Kf2: "W", e3: "D", e4: "D", Kd1: "D", Kf1: "D" },
    why: "King first, pawn later. Kd2 or Kf2 heads for the key squares d4, e4 and f4 while the pawn keeps its spare tempo. Pushing the pawn now spends that tempo, and Kd1 or Kf1 only loses time." },
  { fen: "4k3/8/8/8/8/8/4P3/4K3 b - - 0 1", task: "Same position, Black to move. Which moves draw?",
    moves: { Kd7: "D", Ke7: "D", Kf7: "D", Kd8: "L", Kf8: "L" },
    why: "Black must come forward. Kd7, Ke7 and Kf7 all approach the squares in front of the pawn in time to meet the white king with the opposition. A sideways step along the back rank wastes the one tempo Black has." },
  { fen: "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1", task: "King on the sixth rank in front of its pawn. White to move: find a winning move.",
    moves: { Kd6: "W", Kf6: "W", Kd5: "D", Kf5: "D" },
    why: "A king on the sixth rank in front of a centre pawn wins whoever is to move, but only if it stays there. 1.Kd6 Kd8 2.e6 Ke8 3.e7 Kf7 4.Kd7 and the pawn queens. Retreating to d5 or f5 gives Black time to take the opposition." },
  { fen: "7k/8/6K1/7P/8/8/8/8 w - - 0 1", task: "Rook pawn. White to move: can White win?",
    moves: { h6: "D", Kf5: "D", Kg5: "D", Kf6: "D", Kh6: "D", Kf7: "D" },
    why: "No. The black king already sits in the corner in front of the h-pawn, and every line ends in stalemate or the king shuttling between g8 and h8. Opposition does not help with a rook pawn when the defending king reaches the corner." }
];
if (typeof module !== "undefined") module.exports = POSITIONS;
