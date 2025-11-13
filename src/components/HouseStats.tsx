import type { HouseCounts } from "../types";
import { HOUSES } from "../types";
import "./HouseStats.css";

interface HouseStatsProps {
  houseCounts: HouseCounts;
  maxPerHouse: number;
}

export function HouseStats({ houseCounts, maxPerHouse }: HouseStatsProps) {
  return (
    <div className="house-stats">
      <h3>Estadísticas de las Casas</h3>
      <div className="house-stats-grid">
        {HOUSES.map((house) => {
          const count = houseCounts[house.id];
          const percentage = (count / maxPerHouse) * 100;

          return (
            <div key={house.id} className="house-stat-card">
              <div className="house-stat-header">
                <span className="house-name" style={{ color: house.color }}>
                  {house.name}
                </span>
                <span className="house-count">
                  {count} / {maxPerHouse}
                </span>
              </div>
              <div className="house-progress-bar">
                <div
                  className="house-progress-fill"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: house.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
