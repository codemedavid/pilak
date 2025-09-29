import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-jewelry-primary-light/20 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-8 overflow-hidden border-2 border-white hover:scale-110 transition-all duration-300 hero-logo-3d">
          <img src="/logo.jpg" alt="PILAK logo" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-jewelry-primary mb-6 animate-fade-in">
          PILAK
          <span className="block text-jewelry-accent-gold mt-2 font-light">925 Silver Jewelry</span>
        </h1>
        <p className="text-lg md:text-xl text-jewelry-text-light mb-8 max-w-2xl mx-auto animate-slide-up font-inter">
          Where silver meets elegance - ⁦Pilak.ph⁩✨Timeless 925 silver jewelry. Same day delivery.💚✨
        </p>
        <div className="flex justify-center">
          <button 
            onClick={() => {
              const collectionElement = document.getElementById('collection');
              if (collectionElement) {
                collectionElement.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-jewelry-gradient text-white px-8 py-4 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-medium text-lg font-inter"
          >
            Explore Collection
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;