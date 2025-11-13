import { useState, useEffect, useCallback } from "react";
import type { HouseId, SortingState, HouseCounts } from "../types";

/**
 * Fisher-Yates shuffle algorithm
 * Shuffles array in place
 */
function fisherYatesShuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Creates a pool of houses based on students per house
 * Each house appears exactly studentsPerHouse times
 */
function createHousePool(studentsPerHouse: number): HouseId[] {
  const houses: HouseId[] = ["gryffindor", "hufflepuff", "ravenclaw", "slytherin"];
  const pool: HouseId[] = [];

  houses.forEach((house) => {
    for (let i = 0; i < studentsPerHouse; i++) {
      pool.push(house);
    }
  });

  return fisherYatesShuffle(pool);
}

export function useSortingHat(studentsPerHouse: number) {
  const [pool, setPool] = useState<HouseId[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sortingState, setSortingState] = useState<SortingState>("idle");
  const [currentHouse, setCurrentHouse] = useState<HouseId | null>(null);
  const [houseCounts, setHouseCounts] = useState<HouseCounts>({
    gryffindor: 0,
    hufflepuff: 0,
    ravenclaw: 0,
    slytherin: 0,
  });

  // Initialize pool on mount
  useEffect(() => {
    const newPool = createHousePool(studentsPerHouse);
    setPool(newPool);
  }, [studentsPerHouse]);

  // Sort next student
  const sortStudent = useCallback(() => {
    if (currentIndex >= pool.length || sortingState !== "idle") {
      return;
    }

    setSortingState("sorting");

    // After 1.5-2.5s delay, reveal the house
    const delay = 1500 + Math.random() * 1000; // Random between 1.5s and 2.5s

    setTimeout(() => {
      const assignedHouse = pool[currentIndex];
      setCurrentHouse(assignedHouse);
      setSortingState("revealed");

      // Update house counts
      setHouseCounts((prev) => ({
        ...prev,
        [assignedHouse]: prev[assignedHouse] + 1,
      }));

      // After showing the result for 4 seconds, reset to idle for next student
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setSortingState("idle");
        setCurrentHouse(null);
      }, 4000);
    }, delay);
  }, [currentIndex, pool, sortingState]);

  const isFinished = currentIndex >= pool.length;
  const totalStudents = pool.length;
  const currentStudent = currentIndex + 1;

  return {
    sortStudent,
    sortingState,
    currentHouse,
    houseCounts,
    isFinished,
    currentStudent,
    totalStudents,
    studentsPerHouse,
  };
}
