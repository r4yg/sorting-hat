import { SortingHatScene } from "./components/SortingHatScene";

/**
 * Reads and validates the VITE_STUDENTS_PER_HOUSE environment variable
 * Returns the validated value or defaults to 4
 */
function getStudentsPerHouse(): number {
  const envValue = import.meta.env.VITE_STUDENTS_PER_HOUSE;

  // If not set or invalid, use default
  if (!envValue) {
    console.warn("VITE_STUDENTS_PER_HOUSE not set, defaulting to 4");
    return 4;
  }

  const parsed = parseInt(envValue, 10);

  // Validate it's a positive integer
  if (isNaN(parsed) || parsed <= 0) {
    console.warn(
      `Invalid VITE_STUDENTS_PER_HOUSE value: ${envValue}, defaulting to 4`
    );
    return 4;
  }

  return parsed;
}

function App() {
  const studentsPerHouse = getStudentsPerHouse();

  return <SortingHatScene studentsPerHouse={studentsPerHouse} />;
}

export default App
