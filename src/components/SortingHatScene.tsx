import { useEffect, useState } from "react";
import { useSortingHat } from "../hooks/useSortingHat";
import { useHouseAudio } from "../hooks/useHouseAudio";
import { HouseStats } from "./HouseStats";
import { HOUSES } from "../types";
import "./SortingHatScene.css";

interface SortingHatSceneProps {
  studentsPerHouse: number;
}

export function SortingHatScene({ studentsPerHouse }: SortingHatSceneProps) {
  const {
    sortStudent,
    sortingState,
    currentHouse,
    houseCounts,
    isFinished,
    currentStudent,
    totalStudents,
  } = useSortingHat(studentsPerHouse);

  const { playThinkingSound, stopThinkingSound, playHouseSound } = useHouseAudio();
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Handle audio based on sorting state
  useEffect(() => {
    if (sortingState === "sorting") {
      playThinkingSound();
    } else if (sortingState === "revealed" && currentHouse) {
      stopThinkingSound();
      playHouseSound(currentHouse);
    }
  }, [sortingState, currentHouse, playThinkingSound, stopThinkingSound, playHouseSound]);

  const handleSort = () => {
    if (!isFinished && sortingState === "idle") {
      sortStudent();
    }
  };

  // Handle spacebar key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space" || event.key === " ") {
        event.preventDefault(); // Prevent page scroll
        handleSort();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFinished, sortingState, sortStudent]);

  // Handle fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Toggle fullscreen
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.warn("Fullscreen error:", error);
    }
  };

  // Get the current house details for display
  const currentHouseDetails = currentHouse
    ? HOUSES.find((h) => h.id === currentHouse)
    : null;

  return (
    <div className="sorting-hat-scene">
      <button
        className="fullscreen-button"
        onClick={toggleFullscreen}
        title={isFullscreen ? "Salir de Pantalla Completa" : "Pantalla Completa"}
      >
        {isFullscreen ? "⊗" : "⛶"}
      </button>

      <header className="scene-header">
        <h1>Ceremonia del Sombrero Seleccionador</h1>
        <p className="subtitle">Bienvenidos a la Escuela Hogwarts de Magia y Hechicería</p>
      </header>

      <div className="scene-center">
        <div className={`hat-container ${sortingState}`}>
          <img
            src="/images/hat.png"
            alt="Sorting Hat"
            className="sorting-hat-image"
            onError={(e) => {
              // Fallback if image doesn't exist - show a placeholder
              e.currentTarget.style.display = "none";
            }}
          />
          {/* Fallback if no image */}
          {/* <div className="hat-placeholder">🎩</div> */}
        </div>

        <div className="announcement">
          {sortingState === "idle" && !isFinished && (
            <p className="announcement-text">Presiona espacio o haz clic en el botón para seleccionar...</p>
          )}
          {sortingState === "sorting" && (
            <p className="announcement-text sorting">Hmm... Déjame pensar...</p>
          )}
          {sortingState === "revealed" && currentHouseDetails && (
            <p className="announcement-text revealed" style={{ color: currentHouseDetails.color }}>
              {currentHouseDetails.name}!
            </p>
          )}
          {isFinished && (
            <p className="announcement-text finished">
              ✨ ¡Todos los estudiantes han sido seleccionados! ✨
            </p>
          )}
        </div>
      </div>

      <div className="scene-bottom">
        <button
          className="sort-button"
          onClick={handleSort}
          disabled={isFinished || sortingState !== "idle"}
        >
          {isFinished ? "Ceremonia Completa" : "Seleccionar Siguiente Estudiante"}
        </button>

        <div className="student-counter">
          {!isFinished ? (
            <p>
              Estudiante <strong>{currentStudent}</strong> de <strong>{totalStudents}</strong>
            </p>
          ) : (
            <p>
              ¡Todos los <strong>{totalStudents}</strong> estudiantes seleccionados!
            </p>
          )}
        </div>

        <HouseStats houseCounts={houseCounts} maxPerHouse={studentsPerHouse} />
      </div>
    </div>
  );
}
