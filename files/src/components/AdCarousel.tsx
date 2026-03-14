'use client';

import { useState, useEffect } from 'react';

export default function AdCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const ads = [
    {
      id: '1',
      title: 'Book Your Flight',
      image: 'https://via.placeholder.com/1200x300?text=Flight+Booking',
      link: '#',
    },
    {
      id: '2',
      title: 'Reserve Your Hotel',
      image: 'https://via.placeholder.com/1200x300?text=Hotel+Booking',
      link: '#',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ads.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-lg">
      {ads.map((ad, index) => (
        <a
          key={ad.id}
          href={ad.link}
          className={`block transition-opacity duration-500 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0 absolute'
          }`}
        >
          <img src={ad.image} alt={ad.title} className="w-full h-64 object-cover" />
        </a>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {ads.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-white w-8' : 'bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}