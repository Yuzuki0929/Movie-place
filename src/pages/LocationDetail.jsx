import React from "react";
import { useParams } from "react-router-dom";
import { locations } from "../data/locations";

export default function LocationDetail() {
  const { id } = useParams();
  const location = locations.find((loc) => loc.id === Number(id));

  if (!location) {
    return <h2>ロケ地が見つかりませんでした</h2>;
  }

  return (
    <div className="location-detail">
      <h1>{location.title}</h1>
      <img src={location.image} alt={location.title} style={{ width: "60%", borderRadius: "8px" }} />
      <p>{location.description}</p>
      <p><strong>住所：</strong>{location.address}</p>

      {/* 🗺️ Googleマップ表示部分 */}
      <div style={{ marginTop: "20px" }}>
        <iframe
          src={location.mapEmbedUrl} // ← ここでURLを使う
          width="100%"
          height="400"
          style={{ border: 0, borderRadius: "10px" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="google-map"
        ></iframe>
      </div>
    </div>
  );
}