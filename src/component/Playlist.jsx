// Playlist.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';

const Playlist = ({ artist, onClose, onSongSelect }) => {
  if (!artist) return null;

  return (
    <div className="playlist-overlay">
      <div className="playlist-container">
        <button className="close-btn" onClick={onClose}>×</button>

        <div className="playlist-header">
          <img src={artist.image} alt={artist.name} className="album-cover" />
          <div className="album-info">
            <h3>{artist.name}'s Popular Songs</h3>
            <p>Genre: {artist.about}</p>
          </div>
        </div>

        <div className="playlist-songs">
          {artist.songs.map((song, index) => (
            <div key={index} className="playlist-item">
              <div className="song-info">
                <span className="song-number">{index + 1}.</span>
                <span className="song-title">{song}</span>
              </div>
              <button 
                className="play-btn"
                onClick={() => onSongSelect(song)} // ⬅️ Pass song back to Call.jsx
              >
                <FontAwesomeIcon icon={faPlay} />
                Play
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Playlist;

