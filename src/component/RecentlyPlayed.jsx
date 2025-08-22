import React, { useEffect, useRef } from 'react';
import Flickity from 'flickity';
import 'flickity/css/flickity.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';

function RecentlyPlayed({ onArtistSelect }) {
  const flickityRef = useRef(null);

  useEffect(() => {
    const flkty = new Flickity(flickityRef.current, {
      cellAlign: 'left',
      contain: true,
      pageDots: false,
      wrapAround: true,
      groupCells: true,
    });

    return () => flkty.destroy();
  }, []);

  const recentArtists = [
    {
      id: 101,
      name: "Young Stunners",
      description: "Popular Pakistani hip-hop duo",
      image: "src/side1.jpeg",
      about: "Young Stunners are pioneers in Pakistani rap, known for their lyrical genius and raw storytelling.",
      songs: ["Gumaan", "Afsanay", "Why Not Meri Jaan"]
    },
    {
      id: 102,
      name: "Ali Zafar",
      description: "Versatile singer and actor",
      image: "src/side2.jpeg",
      about: "Ali Zafar is a multi-talented artist known for his pop hits and film roles.",
      songs: ["Jhoom", "Channo", "Rockstar"]
    },
    {
      id: 103,
      name: "Meesha Shafi",
      description: "Powerful vocalist and performer",
      image: "src/side3.jpeg",
      about: "Known for her bold voice and presence, Meesha has made a mark in both music and fashion.",
      songs: ["Sakal Ban", "Mein", "Hot Mango Chutney Sauce"]
    },
    {
      id: 104,
      name: "Ali Sethi",
      description: "Fusion of classical and modern",
      image: "src/side4.jpeg",
      about: "Ali Sethi blends classical training with modern musical arrangements.",
      songs: ["Pasoori", "Chan Kithan", "Dil Ki Khair"]
    },
    {
      id: 105,
      name: "Zeb Bangash",
      description: "Melodic voice of Pakistan",
      image: "src/side5.jpeg",
      about: "Zeb Bangash is known for her soothing voice and folk-inspired songs.",
      songs: ["Aaja Re Moray Saiyaan", "Roshe", "Dilruba Na Raazi"]
    }
  ];

  return (
    <div className="container py-4">
    <h3 className="heading-hover-line font-semibold text-white mb-4">Recently Played</h3>

      <div className="flickity-container" ref={flickityRef}>
        {recentArtists.map((artist) => (
          <div
            key={artist.id}
            className="carousel-cell"
            onClick={() => onArtistSelect(artist)}
            style={{ cursor: 'pointer' }}
          >
            <div className="artist-card">
              <div className="artist-image-container">
                <img src={artist.image} alt={artist.name} className="artist-img" />
                <div className="play-button">
                  <FontAwesomeIcon icon={faPlay} />
                </div>
              </div>
              <div className="artist-info">
                <h5 className="artist-name">{artist.name}</h5>
                <p className="artist-description">{artist.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentlyPlayed;
