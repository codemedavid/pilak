import React from 'react';
import { MenuItem, CartItem, Variation, AddOn } from '../types';
import { useCategories } from '../hooks/useCategories';
import MenuItemCard from './MenuItemCard';
import MobileNav from './MobileNav';

// Preload images for better performance
const preloadImages = (items: MenuItem[]) => {
  items.forEach(item => {
    if (item.image) {
      const img = new Image();
      img.src = item.image;
    }
  });
};

interface MenuProps {
  menuItems: MenuItem[];
  addToCart: (item: MenuItem, quantity?: number, variation?: Variation, addOns?: AddOn[]) => void;
  cartItems: CartItem[];
  updateQuantity: (id: string, quantity: number) => void;
}

const Menu: React.FC<MenuProps> = ({ menuItems, addToCart, cartItems, updateQuantity }) => {
  const { categories } = useCategories();
  const [activeCategory, setActiveCategory] = React.useState('hot-coffee');

  // Preload images when menu items change
  React.useEffect(() => {
    if (menuItems.length > 0) {
      // Preload images for visible category first
      const visibleItems = menuItems.filter(item => item.category === activeCategory);
      preloadImages(visibleItems);
      
      // Then preload other images after a short delay
      setTimeout(() => {
        const otherItems = menuItems.filter(item => item.category !== activeCategory);
        preloadImages(otherItems);
      }, 1000);
    }
  }, [menuItems, activeCategory]);

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(categoryId);
    if (element) {
      const headerHeight = 64; // Header height
      const mobileNavHeight = 60; // Mobile nav height
      const offset = headerHeight + mobileNavHeight + 20; // Extra padding
      const elementPosition = element.offsetTop - offset;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  React.useEffect(() => {
    if (categories.length > 0) {
      // Set default to dim-sum if it exists, otherwise first category
      const defaultCategory = categories.find(cat => cat.id === 'dim-sum') || categories[0];
      if (!categories.find(cat => cat.id === activeCategory)) {
        setActiveCategory(defaultCategory.id);
      }
    }
  }, [categories, activeCategory]);

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = categories.map(cat => document.getElementById(cat.id)).filter(Boolean);
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveCategory(categories[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [categories]);


  return (
    <>
      <MobileNav 
        activeCategory={activeCategory}
        onCategoryClick={handleCategoryClick}
      />
      <main id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
      <div className="text-center mb-12 sm:mb-16 lg:mb-20">
        <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-jewelry-gradient rounded-full mb-4 sm:mb-6 shadow-lg">
          <span className="text-3xl sm:text-4xl clover-animate">🍀</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-semibold text-jewelry-primary mb-4 sm:mb-6 fade-in-up">
          Our Collection
        </h2>
        <p className="text-jewelry-text-light max-w-2xl sm:max-w-3xl mx-auto font-inter text-base sm:text-lg leading-relaxed fade-in-up px-4">
          Where silver meets elegance - ⁦Pilak.ph⁩✨Timeless 925 silver jewelry. Same day delivery.💚✨
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 lg:space-x-8 mt-6 sm:mt-8 text-jewelry-text-light px-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-jewelry-primary rounded-full"></div>
            <span className="text-xs sm:text-sm font-inter">925 Silver</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-jewelry-accent-gold rounded-full"></div>
            <span className="text-xs sm:text-sm font-inter">Handcrafted</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-jewelry-accent-pink rounded-full"></div>
            <span className="text-xs sm:text-sm font-inter">Unique Designs</span>
          </div>
        </div>
      </div>

      {categories.map((category) => {
        const categoryItems = menuItems.filter(item => item.category === category.id);
        
        if (categoryItems.length === 0) return null;
        
        return (
          <section key={category.id} id={category.id} className="mb-12 sm:mb-16 lg:mb-20">
            <div className="flex items-center mb-8 sm:mb-10 lg:mb-12 px-4">
              <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-jewelry-gradient rounded-xl sm:rounded-2xl mr-3 sm:mr-4 shadow-md">
                <span className="text-xl sm:text-2xl">{category.icon}</span>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-semibold text-jewelry-primary mb-1 sm:mb-2">{category.name}</h3>
                {category.description && (
                  <p className="text-jewelry-text-light font-inter text-sm sm:text-base">{category.description}</p>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 px-4">
              {categoryItems.map((item) => {
                const cartItem = cartItems.find(cartItem => cartItem.id === item.id);
                return (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onAddToCart={addToCart}
                    quantity={cartItem?.quantity || 0}
                    onUpdateQuantity={updateQuantity}
                  />
                );
              })}
            </div>
          </section>
        );
      })}
      </main>
    </>
  );
};

export default Menu;