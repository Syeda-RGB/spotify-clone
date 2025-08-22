import React from "react";

export default function Player({ artist, song }) {
  if (!artist || !song) return null; // don’t show if nothing selected

  return (
    <div className="footer-player d-flex justify-content-between align-items-center px-3">
      {/* Left Side */}
      <div className="d-flex align-items-center">
        <img src={artist.image} alt={song} className="player-img me-3" />
        <div>
          <div className="text-white fw-bold">{song}</div>
          <div className="text-muted" style={{ fontSize: "0.8rem" }}>
            {artist.name}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="d-flex align-items-center gap-4">
        <i className="fas fa-random text-muted"></i>
        <i className="fas fa-step-backward text-white"></i>
        <div className="play-btn">
          <i className="fas fa-pause"></i>
        </div>
        <i className="fas fa-step-forward text-white"></i>
        <i className="fas fa-tv text-muted"></i>
      </div>

      {/* Volume */}
      <div className="d-flex align-items-center gap-2">
        <i className="fas fa-volume-down text-white"></i>
        <input type="range" className="form-range volume-range" />
      </div>
    </div>
  );
}
