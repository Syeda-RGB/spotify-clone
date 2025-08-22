import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEllipsisH, faMusic } from '@fortawesome/free-solid-svg-icons';
import { faSpotify } from '@fortawesome/free-brands-svg-icons';

function SideBarRight({ artist }) {
  if (!artist) {
    return (
      <div className="SideBarRight ps-3 pe-2 py-4">
        <div className='right-wrapper'>
          <img className='img_chills' src="src/chill.jpg" alt="" />
          <p>Spotify is a popular audio streaming service offering access to millions of songs, podcasts, and audiobooks. </p>
        </div>
      </div>
    );
  }

  return (
    <div className="SideBarRight p-3">
   <div className="flex items-center justify-between mb-3">
  {/* Left side: Spotify icon and name */}
  <div className="flex items-center space-x-2">
    <FontAwesomeIcon icon={faSpotify} />
    <span className="font-semibold underline">This is {artist.name}</span>
  </div>

  
</div>


 
      {/* Existing content */}
      <div className="Side_bar_img mb-3">
        <img
          src={artist.image}
          alt={artist.name}
          style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
          
        />
        
      </div>
      <div className="Artist_data">
        <h4>{artist.name}</h4>
        <p>{artist.about}</p>
        <h5>Songs</h5>
        <p>{artist.songs}</p>
      </div>
    </div>
  );
}

export default SideBarRight;


