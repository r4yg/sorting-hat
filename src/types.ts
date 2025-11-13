// House type definitions for the Sorting Hat app

export type HouseId = "gryffindor" | "hufflepuff" | "ravenclaw" | "slytherin";

export interface House {
  id: HouseId;
  name: string;
  color: string;
}

export type SortingState = "idle" | "sorting" | "revealed";

// House configuration with colors
export const HOUSES: House[] = [
  { id: "gryffindor", name: "Gryffindor", color: "#740001" },
  { id: "hufflepuff", name: "Hufflepuff", color: "#FFD800" },
  { id: "ravenclaw", name: "Ravenclaw", color: "#0E1A40" },
  { id: "slytherin", name: "Slytherin", color: "#1A472A" },
];

export interface HouseCounts {
  gryffindor: number;
  hufflepuff: number;
  ravenclaw: number;
  slytherin: number;
}
