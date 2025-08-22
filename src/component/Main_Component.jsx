import React from 'react';
import Main_content from './Main_content';
import Cards_slider from './Cards_slider';
import Info from './Info';
export default function Main_Component({ onArtistSelect }) {
  return (
    <div className="Main-Container">
      <Main_content />
      <Cards_slider onArtistSelect={onArtistSelect} />
       <Info/>
    </div>
  );
}
