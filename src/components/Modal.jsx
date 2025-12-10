import React from "react";
import "./Modal.css";

export default function Modal({ show, onClose, location }) {
  if (!show) return null; // 非表示時は何も描画しない

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{location.title}</h2>
        <img
          src={location.image}
          alt={location.title}
          style={{ width: "80%", borderRadius: "10px" }}
        />
        <p>{location.description}</p>
        <p><strong>住所：</strong>{location.address}</p>

        {location.mapEmbedUrl && (
          <iframe
            src={location.mapEmbedUrl}
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: "10px", marginTop: "15px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        )}
      </div>
    </div>
  );
}