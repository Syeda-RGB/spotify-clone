// import React, { useEffect, useRef } from 'react';
// import Flickity from 'flickity';
// import 'flickity/css/flickity.css';

// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faPlay } from '@fortawesome/free-solid-svg-icons';

// function Recomemded() {
//   const flickityRef = useRef(null);

//   useEffect(() => {
//     const flkty = new Flickity(flickityRef.current, {
//       cellAlign: 'left',
//       contain: true,
//       pageDots: false,
//       wrapAround: true,
//       groupCells: true,
//     });

//     return () => flkty.destroy();
//   }, []);

// const artistsData = [
//   {
//     id: 1,
//     name: "Adnan Dhool",
//     description: "Pakistani singer known for Coke Studio performances",
//     image: "src/first.jpg",
//     about: "Adnan Dhool is a Pakistani singer and lyricist, recognized for his soulful voice and contributions to the music band Soch."
//   },
//   {
//     id: 2,
//     name: "Asim Azhar",
//     description: "Young Pakistani pop sensation",
//     image: "src/asim.jpeg",
//     about: "Asim Azhar is a versatile pop singer who rose to fame with his covers and original songs at a young age."
//   },
//   {
//     id: 3,
//     name: "Atif Aslam",
//     description: "Legendary Pakistani playback singer",
//     image: "src/atif.jpeg",
//     about: "Atif Aslam is known for his powerful vocals and has performed playback singing for countless Bollywood and Pakistani hits."
//   },
//   {
//     id: 4,
//     name: "Nusrat Fateh Ali Khan",
//     description: "Legendary Pakistani Qawwali singer",
//     image: "src/nusrat.jpeg",
//     about: "Regarded as one of the greatest Qawwali singers of all time, Nusrat Fateh Ali Khan brought spiritual music to the global stage."
//   },
//   {
//     id: 5,
//     name: "Smaar Jafri",
//     description: "Youngest Pakistani singer",
//     image: "src/sammar.jpeg",
//     about: "Smaar Jafri is one of the youngest emerging voices in Pakistan's music scene, gaining attention for his unique tone."
//   },
//   {
//     id: 6,
//     name: "Talha Anjum",
//     description: "Talented Pakistani rapper",
//     image: "src/Talha.jpeg",
//     about: "Talha Anjum is a key figure in Pakistan's rap scene, known for his lyrical flow and part of the Young Stunners duo."
//   },
//   {
//     id: 7,
//     name: "Aima Baig",
//     description: "Popular Pakistani female singer",
//     image: "src/aima.jpg",
//     about: "Aima Baig is a celebrated female vocalist in Pakistan known for her dynamic performances and versatile voice."
//   },
//   {
//     id: 8,
//     name: "Shae Gill",
//     description: "Rising Pakistani singer",
//     image: "src/sae gill.jpeg",
//     about: "Shae Gill gained widespread fame after her viral performance in Coke Studio’s 'Pasoori'."
//   }
// ];


//   return (
//     <div className="container py-4">
        
//       <div className="flickity-container" ref={flickityRef}>
      
//         {artistsData.map((artist) => (
//           <div key={artist.id} className="carousel-cell">
//             <div className="artist-card">
//               <div className="artist-image-container">
//                 <img src={artist.image} alt={artist.name} className="artist-img" />
//                 <div className="play-button">
//                   <FontAwesomeIcon icon={faPlay} />
//                 </div>
//               </div>
//               <div className="artist-info">
//                 <h5 className="artist-name">{artist.name}</h5>
//                 <p className="artist-description">{artist.description}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Recomemded;
import React, { useEffect, useRef } from 'react';
import Flickity from 'flickity';
import 'flickity/css/flickity.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';

function Recomemded({ onArtistSelect }) {
  const flickityRef = useRef(null);

  useEffect(() => {
    const flkty = new Flickity(flickityRef.current, {
      cellAlign: 'left',
      contain: true,
      pageDots: false,
      wrapAround: true,
      groupCells: 4,
      
    });

    return () => flkty.destroy();
  }, []);

 const artistsData = [
  {
    id: 1,
    name: "Adnan Dhool",
    description: "Pakistani singer known for Coke Studio performances",
    image: "src/first.jpg",
    about: "Adnan Dhool is a Pakistani singer and lyricist, recognized for his soulful voice and contributions to the music band Soch.",
    songs: ["Awari", "Bol Hu", "Uth Jawana"]
  },
  {
    id: 2,
    name: "Asim Azhar",
    description: "Young Pakistani pop sensation",
    image: "src/asim.jpeg",
    about: "Asim Azhar is a versatile pop singer who rose to fame with his covers and original songs at a young age.",
    songs: ["Jo Tu Na Mila", "Ghalat Fehmi", "Tera Woh Pyar"]
  },
  {
    id: 3,
    name: "Atif Aslam",
    description: "Legendary Pakistani playback singer",
    image: "src/atif.jpeg",
    about: "Atif Aslam is known for his powerful vocals and has performed playback singing for countless Bollywood and Pakistani hits.",
    songs: ["Dil Diyan Gallan", "Tera Hone Laga Hoon", "Woh Lamhe"]
  },
  {
    id: 4,
    name: "Nusrat Fateh Ali Khan",
    description: "Legendary Pakistani Qawwali singer",
    image: "src/nusrat.jpeg",
    about: "Regarded as one of the greatest Qawwali singers of all time, Nusrat Fateh Ali Khan brought spiritual music to the global stage.",
    songs: ["Afreen Afreen", "Mere Rashk-e-Qamar", "Tumhe Dillagi"]
  },
  {
    id: 5,
    name: "Smaar Jafri",
    description: "Youngest Pakistani singer",
    image: "src/sammar.jpeg",
    about: "Smaar Jafri is one of the youngest emerging voices in Pakistan's music scene, gaining attention for his unique tone.",
    songs: ["Zindagi", "Khwaab", "Nayi Manzilen"] // fictional titles
  },
  {
    id: 6,
    name: "Talha Anjum",
    description: "Talented Pakistani rapper",
    image: "src/Talha.jpeg",
    about: "Talha Anjum is a key figure in Pakistan's rap scene, known for his lyrical flow and part of the Young Stunners duo.",
    songs: ["Gumaan", "Why Not Meri Jaan", "Don't Mind"]
  },
  {
    id: 7,
    name: "Aima Baig",
    description: "Popular Pakistani female singer",
    image: "src/aima.jpg",
    about: "Aima Baig is a celebrated female vocalist in Pakistan known for her dynamic performances and versatile voice.",
    songs: ["Baazi", "Item Number", "Kaif O Suroor"]
  },
  {
    id: 8,
    name: "Shae Gill",
    description: "Rising Pakistani singer",
    image: "src/sae gill.jpg",
    about: "Shae Gill gained widespread fame after her viral performance in Coke Studio’s 'Pasoori'.",
    songs: ["Pasoori", "Sukoon", "Left Right"] // includes real + new
  }
];


  return (
  <div className="container py-4">
    <h3 className="heading-hover-line  text-white font-semibold mb-4">Recommended Songs</h3>

    <div className="flickity-container" ref={flickityRef}>
      {artistsData.map((artist) => (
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

export default Recomemded;
