import React from 'react';
import Recomemded from './Recomemded';
import RecentlyPlayed from './RecentlyPlayed';
import FeaturedCharts from './FeaturedCharts';
export default function Cards_slider({ onArtistSelect }) {
  return (
    <>
      <Recomemded onArtistSelect={onArtistSelect} />
      <RecentlyPlayed onArtistSelect={onArtistSelect} />
       {/* <FeaturedCharts/> */}
    </>
  );
}
