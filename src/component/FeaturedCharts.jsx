import React, { useEffect, useRef, useState } from 'react';
import Flickity from 'flickity';
import 'flickity/css/flickity.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faChevronRight } from '@fortawesome/free-solid-svg-icons';

function FeaturedCharts() {
  const flickityRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const flkty = new Flickity(flickityRef.current, {
      cellAlign: 'left',
      contain: true,
      pageDots: false,
      wrapAround: false,
      groupCells: false,
      prevNextButtons: false,
      freeScroll: true,
      draggable: true
    });

    return () => flkty.destroy();
  }, []);

  const featuredItems = [
    {
      id: 1,
      title: "Top Songs Pakistan",
      subtitle: "Weekly Music",
      description: "Your weekly update of the most played...",
      color: "bg-gradient-to-br from-indigo-900 to-blue-500"
    },
    {
      id: 2,
      title: "Viral 50",
      subtitle: "PAKISTAN",
      description: "Your daily update of the most viral tracks...",
      color: "bg-gradient-to-br from-green-600 to-emerald-400"
    },
    {
      id: 3,
      title: "Top Songs Global",
      subtitle: "Weekly Music Charts",
      description: "Your weekly update of the most played...",
      color: "bg-gradient-to-br from-purple-800 to-pink-500"
    },
    {
      id: 4,
      title: "Viral 50",
      subtitle: "GLOBAL",
      description: "Your daily update of the most viral tracks...",
      color: "bg-gradient-to-br from-amber-600 to-yellow-300"
    }
  ];

  return (
    <div className="featured-charts-container px-6 py-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-white text-2xl font-bold">Featured Charts</h2>
        <button className="text-gray-400 hover:text-white text-sm font-medium hover:underline">
          Show all
        </button>
      </div>

      <div className="flickity-viewport" ref={flickityRef}>
        <div className="flickity-slider" style={{ display: 'flex' }}>
          {featuredItems.map((item) => (
            <div 
              key={item.id} 
              className="carousel-cell mr-4 w-48 flex-shrink-0"
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`featured-card ${item.color} rounded-lg p-4 h-60 flex flex-col justify-between relative overflow-hidden`}>
                {/* Content */}
                <div className="z-10">
                  <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-white text-opacity-80 text-sm mb-3">{item.subtitle}</p>
                  <p className="text-white text-opacity-80 text-xs">{item.description}</p>
                </div>

                {/* Play Button - appears on hover */}
                <button 
                  className={`absolute bottom-4 right-4 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 ${hoveredCard === item.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
                >
                  <FontAwesomeIcon icon={faPlay} className="text-white text-sm ml-0.5" />
                </button>

                {/* Arrow Button - appears on hover */}
                <button 
                  className={`absolute bottom-4 left-4 w-8 h-8 bg-black bg-opacity-40 rounded-full flex items-center justify-center transition-all duration-200 ${hoveredCard === item.id ? 'opacity-100' : 'opacity-0'}`}
                >
                  <FontAwesomeIcon icon={faChevronRight} className="text-white text-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FeaturedCharts;

