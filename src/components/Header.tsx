import React from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { useSiteSettings } from '../hooks/useSiteSettings';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartItemsCount, onCartClick, onMenuClick }) => {
  const { siteSettings, loading } = useSiteSettings();

  return (
    <header className="sticky top-0 z-50 bg-jewelry-surface/95 backdrop-blur-xl border-b border-jewelry-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <button 
            onClick={onMenuClick}
            className="flex items-center space-x-2 sm:space-x-4 text-jewelry-text hover:text-jewelry-primary transition-all duration-300 group"
          >
            {loading ? (
              <div className="w-10 h-10 sm:w-12 sm:h-12 skeleton rounded-full" />
            ) : (
              <div className="relative">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-jewelry-gradient border-2 border-jewelry-accent-gold flex items-center justify-center group-hover:border-jewelry-accent-gold/80 transition-all duration-300 shadow-lg">
                  <img 
                    src={siteSettings?.site_logo || "/logo.jpg"} 
                    alt={siteSettings?.site_name || "PILAK"}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/logo.jpg";
                    }}
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-jewelry-accent-gold rounded-full flex items-center justify-center">
                  <span className="text-xs">🍀</span>
                </div>
              </div>
            )}
            <div className="text-left hidden sm:block">
              <h1 className="text-xl sm:text-2xl font-playfair font-semibold text-jewelry-primary group-hover:text-jewelry-primary-dark transition-colors duration-300">
                {loading ? (
                  <div className="w-32 sm:w-40 h-6 sm:h-7 skeleton rounded" />
                ) : (
                  siteSettings?.site_name || "PILAK"
                )}
              </h1>
              <p className="text-xs sm:text-sm text-jewelry-text-light font-inter">
                925 Silver • Handcrafted
              </p>
            </div>
            <div className="text-left sm:hidden">
              <h1 className="text-lg font-playfair font-semibold text-jewelry-primary group-hover:text-jewelry-primary-dark transition-colors duration-300">
                {loading ? (
                  <div className="w-24 h-5 skeleton rounded" />
                ) : (
                  "PILAK"
                )}
              </h1>
            </div>
          </button>

          <div className="flex items-center space-x-1 sm:space-x-2">
            <button className="p-2 sm:p-3 text-jewelry-text-light hover:text-jewelry-accent-pink hover:bg-jewelry-accent-pink/10 rounded-full transition-all duration-300 hover-lift">
              <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <button 
              onClick={onCartClick}
              className="relative p-2 sm:p-3 text-jewelry-text hover:text-jewelry-primary hover:bg-jewelry-primary/10 rounded-full transition-all duration-300 hover-lift"
            >
              <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 gradient-green text-jewelry-secondary text-xs rounded-full h-5 w-5 sm:h-6 sm:w-6 flex items-center justify-center font-semibold shadow-jewelry pulse-green">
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