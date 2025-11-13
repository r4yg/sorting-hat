import { useRef, useEffect } from "react";
import type { HouseId } from "../types";

export function useHouseAudio() {
  const thinkingAudioRef = useRef<HTMLAudioElement | null>(null);
  const houseAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio elements
  useEffect(() => {
    thinkingAudioRef.current = new Audio("/audio/thinking.mp3");
    return () => {
      // Cleanup on unmount
      if (thinkingAudioRef.current) {
        thinkingAudioRef.current.pause();
        thinkingAudioRef.current = null;
      }
      if (houseAudioRef.current) {
        houseAudioRef.current.pause();
        houseAudioRef.current = null;
      }
    };
  }, []);

  /**
   * Play the thinking sound during sorting
   */
  const playThinkingSound = () => {
    try {
      if (thinkingAudioRef.current) {
        thinkingAudioRef.current.currentTime = 0;
        thinkingAudioRef.current.play().catch((error) => {
          console.warn("Failed to play thinking sound:", error);
        });
      }
    } catch (error) {
      console.warn("Audio error:", error);
    }
  };

  /**
   * Stop the thinking sound
   */
  const stopThinkingSound = () => {
    try {
      if (thinkingAudioRef.current) {
        thinkingAudioRef.current.pause();
        thinkingAudioRef.current.currentTime = 0;
      }
    } catch (error) {
      console.warn("Audio error:", error);
    }
  };

  /**
   * Play the house-specific audio
   */
  const playHouseSound = (house: HouseId) => {
    try {
      // Create new audio element for the specific house
      const audio = new Audio(`/audio/${house}.mp3`);
      houseAudioRef.current = audio;

      audio.play().catch((error) => {
        console.warn(`Failed to play ${house} sound:`, error);
      });
    } catch (error) {
      console.warn("Audio error:", error);
    }
  };

  return {
    playThinkingSound,
    stopThinkingSound,
    playHouseSound,
  };
}
