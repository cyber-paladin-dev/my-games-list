export interface Game {
  id: number;
  title: string;
  status: "Not Yet Started" | "Backlog" | "Playing" | "Completed"
  rating: number;
}
