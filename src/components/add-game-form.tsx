import { useState } from "react";
import type { Game } from "../data/game-type";

interface AddGameFormProps {
  onAddGame: (game: Game) => void
}

function AddGameForm({ onAddGame }: AddGameFormProps) {
  const [title, setTitle] = useState<Game["title"]>("");
  const [status, setStatus] = useState<Game["status"]>("Not Yet Started");
  const [rating, setRating] = useState<Game["rating"]>(0);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;

    onAddGame({ id: Date.now(), title, status, rating });
    setTitle("");
    setStatus("Not Yet Started");
    setRating(0);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Game Title"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as Game["status"])}
      >
        <option value="Not Yet Started">Not Yet Started</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
      <div className="rating-input">
        <button
          type="button"
          onClick={() => setRating((r) => Math.max(0, r - 1))}
        >
          −
        </button>
        <span>{rating}</span>
        <button
          type="button"
          onClick={() => setRating((r) => Math.min(10, r + 1))}
        >
          +
        </button>
      </div>
      <button type="submit">Add Game</button>
    </form>
  );
}

export default AddGameForm;
