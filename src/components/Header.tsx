import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartItemsCount, onCartClick, onMenuClick }) => {

  return (
    <header className="sticky top-0 z-50 bg-jewelry-primary-dark shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <button 
            onClick={onMenuClick}
            className="flex items-center space-x-4 text-white hover:text-jewelry-accent-gold transition-all duration-300 group"
          >
            <div className="relative">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-jewelry-primary-dark border-2 border-white flex items-center justify-center group-hover:border-jewelry-accent-gold transition-all duration-300 shadow-lg" style={{backgroundColor: '#0A3428'}}>
                <img
                  src="/logo.jpg"
                  alt="PILAK logo"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <div className="text-left">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-bold text-white group-hover:text-jewelry-accent-gold transition-colors duration-300">
                PILAK
              </h1>
            </div>
          </button>

          <div className="flex items-center">
            <button 
              onClick={onCartClick}
              className="relative p-3 text-white hover:text-jewelry-accent-gold transition-all duration-300 hover-lift"
            >
              <ShoppingCart className="h-6 w-6 sm:h-7 sm:w-7" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-jewelry-accent-gold text-jewelry-primary-dark text-xs rounded-full h-5 w-5 sm:h-6 sm:w-6 flex items-center justify-center font-bold shadow-lg">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;