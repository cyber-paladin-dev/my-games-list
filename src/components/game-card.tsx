import type { Game } from "../data/game-type";

interface GameCardProps {
  game: Game;
  onDelete: (id: number) => void;
}

function GameCard({ game, onDelete }: GameCardProps) {
  return (
    <div className="game-card">
      <h3>{game.title}</h3>
      <p>Status: {game.status}</p>
      <p>Rating: {game.rating}/10</p>
      <button onClick={() => onDelete(game.id)}>Delete</button>
    </div>
  );
}

export default GameCard;
