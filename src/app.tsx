import { useEffect, useState } from "react";
import GameCard from "./components/game-card";
import type { Game } from "./data/game-type";
import AddGameForm from "./components/add-game-form";

function App() {

  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:3001/games")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch games");
        return res.json();
      })
      .then((data: Game[]) => setGames(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function handleDeleteGame(id: number) {
    fetch(`http://localhost:3001/games/${id}`, { method: "DELETE" }).then(() => {
      setGames((prev) => prev.filter((game) => game.id !== id));
    });
  }

  function handleAddGame(game: Omit<Game, "id">) {
    fetch("http://localhost:3001/games", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(game),
    })
      .then((res) => res.json())
      .then((newGame: Game) => setGames((prev) => [...prev, newGame]));
  }

  if (loading) return <p>Loading games...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="app">
      <h1>My Games List</h1>
      <AddGameForm onAddGame={handleAddGame} />
      <div className="game-list">
        {games.map((game) => (
          <GameCard key={game.id} game={game} onDelete={handleDeleteGame} />
        ))}
      </div>
    </div>
  );
}

export default App;
