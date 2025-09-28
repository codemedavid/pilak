import React from 'react';
import { useCategories } from '../hooks/useCategories';

interface MobileNavProps {
  activeCategory: string;
  onCategoryClick: (categoryId: string) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ activeCategory, onCategoryClick }) => {
  const { categories } = useCategories();

  return (
    <div className="sticky top-16 sm:top-20 z-40 bg-jewelry-surface/95 backdrop-blur-xl border-b border-jewelry-border md:hidden shadow-sm">
      <div className="flex overflow-x-auto scrollbar-hide px-3 sm:px-4 py-2 sm:py-3">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryClick(category.id)}
            className={`flex-shrink-0 flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 rounded-full mr-2 sm:mr-3 transition-all duration-200 ${
              activeCategory === category.id
                ? 'bg-jewelry-gradient text-white shadow-lg'
                : 'bg-jewelry-border text-jewelry-text hover:bg-jewelry-border-light'
            }`}
          >
            <span className="text-base sm:text-lg">{category.icon}</span>
            <span className="text-xs sm:text-sm font-medium whitespace-nowrap">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MobileNav;