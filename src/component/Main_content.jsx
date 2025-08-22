import React from "react";

const artistsData = [
  {
    id: 1,
    name: "Adnan Dhool",
    description: "Pakistani singer known for Coke Studio performances",
    image: "src/first.jpg",
    genre: "Sufi/Pop",
    songs: ["Tere Ishq Nachaya", "Alif Allah", "Kamlee"],
  },
  {
    id: 2,
    name: "Asim Azhar",
    description: "Young Pakistani pop sensation",
    image: "src/asim.jpeg",
    genre: "Pop",
    songs: ["Jo Tu Na Mila", "Tera Woh Pyar", "Bachana"],
  },
  {
    id: 3,
    name: "Atif Aslam",
    description: "Legendary Pakistani playback singer",
    image: "src/atif.jpeg",
    genre: "Hip-Hop",
    songs: ["Awaam", "Jawab De", "Laga Reh"],
  },
  {
    id: 4,
    name: "Nusrat fateh Ali khan",
    description: "Legendary Pakistani playback singer",
    image: "src/nusrat.jpeg",
    genre: "Kwali",
    songs: ["Awaam", "Jawab De", "Laga Reh"],
  },
  {
    id: 5,
    name: "Smaar jafri",
    description: "youngest Pakistani  singer",
    image: "src/sammar.jpeg",
    genre: "Hip-Hop",
    songs: ["Guzarishen", "Mola mera kr de karam tu", "Jeena ma chahn"],
  },
  {
    id: 6,
    name: "Talha anjum",
    description: "Young talented Pakistani rapper",
    image: "src/Talha.jpeg",
    genre: "rapper",
    songs: ["Kon Talha", "Jawab De", "Laga Reh"],
  },
  {
    id: 7,
    name: "Aima baig",
    description: "Lady Pakistani singer",
    image: "src/aima.jpg",
    genre: "rapper",
    songs: ["Kon Talha", "Jawab De", "Laga Reh"],
  },
  {
    id: 8,
    name: "Shae Gill",
    description: "Lady Pakistani singer",
    image: "src/sae gill.jpg",
    genre: "rapper",
    songs: ["Kon Talha", "Jawab De", "Laga Reh"],
  },
];

function MainCon() {
  return (
    <div>
      <div className="container filter-button-container">
        <div
          className="row filter-buttons py-2"
          style={{
            top: 68,
            zIndex: 10,
            backgroundColor: "#121212", 
          }}
        >
          <div className="col-auto">
            <button className="btn btn-outline-light">All</button>
          </div>
          <div className="col-auto">
            <button className="btn btn-outline-light">Music</button>
          </div>
        </div>
      </div>
      <div
        className="container mains-container"
         // full-height scrollable content
      >
        {/* Sticky Filter Buttons */}

        {/* Singer Playlist Categories */}
        <div className="row categories mt-3">
          {artistsData.map((singer) => (
            <div
              className="col-12 col-sm-6 col-md-6 col-lg-3 mb-3"
              key={singer.id}
            >
              <div className="category-box d-flex align-items-center gap-2">
                <img
                  src={singer.image}
                  alt={singer.name}
                  style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "cover",
                    display: "block",
                    borderRadius: "5px",
                  }}
                />
                <span className="category-name text-white">{singer.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
    
  );
}

export default MainCon;
