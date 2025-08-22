import React, { useState } from 'react';
import Main_Component from './Main_Component';
import SideBarRight from './SideBarRight';
import Player from './Player';
import Playlist from './Playlist';

export default function Call() {
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [currentSong, setCurrentSong] = useState(null); // ⬅️ track selected song

  const handleArtistSelect = (artist) => {
    setSelectedArtist(artist);
    setShowPlaylist(true);
    setCurrentSong(null); // reset when switching artist
  };

  return (
    <div className="d-flex call">
      <Main_Component onArtistSelect={handleArtistSelect} />
      <SideBarRight artist={selectedArtist} />

      {showPlaylist && (
        <Playlist 
          artist={selectedArtist} 
          onClose={() => setShowPlaylist(false)}
          onSongSelect={(song) => setCurrentSong(song)} // ⬅️ update current song
        />
      )}

      {/* Always render Player at bottom */}
      <Player artist={selectedArtist} song={currentSong} />
    </div>
  );
}
