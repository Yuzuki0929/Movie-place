import React, { useState } from "react";
import { locations } from "../data/locations";
import Modal from "../components/Modal";
import "./Home.css";

export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState(null);

  return (
    <div className="home-container">
      <h1>映画ロケ地一覧</h1>
      <div className="location-grid">
        {locations.map((loc) => (
          <div
            key={loc.id}
            className="location-card"
            onClick={() => setSelectedLocation(loc)}
          >
            <img src={loc.image} alt={loc.title} />
            <h3>{loc.title}</h3>
          </div>
        ))}
      </div>

      {/* モーダルの表示 */}
      <Modal
        show={!!selectedLocation}
        location={selectedLocation}
        onClose={() => setSelectedLocation(null)}
      />
    </div>
  );
}