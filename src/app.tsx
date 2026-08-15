import { useState } from "react";
import GameCard from "./components/game-card";
import { games as initialGames } from "./data/games";
import type { Game } from "./data/game-type";
import AddGameForm from "./components/add-game-form";

function App() {

  const [games, setGames] = useState<Game[]>(initialGames);

  function handleDeleteGame(id: number) {
    setGames((prev) => prev.filter((game) => game.id !== id));
  }

  function handleAdd(game: Game) {
    setGames((prev) => [...prev, game]);
  }

  return (
    <div className="app">
      <h1>My Games List</h1>
      <AddGameForm onAddGame={handleAdd} />
      <div className="game-list">
        {games.map((game) => (
          <GameCard key={game.id} game={game} onDelete={handleDeleteGame} />
        ))}
      </div>
    </div>
  );
}

export default App;
