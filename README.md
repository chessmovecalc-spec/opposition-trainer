# King and pawn opposition trainer

Seven king-and-pawn positions. Click a legal move and the page tells you whether it wins, draws or loses, with a short explanation. Every result was taken from the Lichess seven-piece tablebase and every FEN validated with python-chess.

Live: https://opposition-trainer.tiiny.site/

## Files

- `positions.js`: the positions, legal moves and tablebase results (`W`/`D`/`L` for the side that moves)
- `trainer.js`: board rendering and quiz logic, no dependencies
- `index.html`: the trainer plus a how-to guide

## Example

| FEN | To move | Moves that achieve the best result |
| --- | --- | --- |
| `8/8/8/4k3/8/8/4PK2/8 w - - 0 1` | White | Ke3 (win) |
| `8/8/4k3/8/8/4K3/4P3/8 b - - 0 1` | Black | Ke5 (draw) |
| `7k/8/6K1/7P/8/8/8/8 w - - 0 1` | White | every move draws |

## License

MIT
