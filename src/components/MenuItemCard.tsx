import React, { useState } from 'react';
import { Plus, Minus, X, ShoppingCart, Heart, Star } from 'lucide-react';
import { MenuItem, Variation, AddOn } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem, quantity?: number, variation?: Variation, addOns?: AddOn[]) => void;
  quantity: number;
  onUpdateQuantity: (id: string, quantity: number) => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ 
  item, 
  onAddToCart, 
  quantity, 
  onUpdateQuantity 
}) => {
  const [showCustomization, setShowCustomization] = useState(false);
  const [selectedVariation, setSelectedVariation] = useState<Variation | undefined>(
    item.variations?.[0]
  );
  const [selectedAddOns, setSelectedAddOns] = useState<(AddOn & { quantity: number })[]>([]);

  const calculatePrice = () => {
    // Use effective price (discounted or regular) as base
    let price = item.effectivePrice || item.basePrice;
    if (selectedVariation) {
      price = (item.effectivePrice || item.basePrice) + selectedVariation.price;
    }
    selectedAddOns.forEach(addOn => {
      price += addOn.price * addOn.quantity;
    });
    return price;
  };

  const handleAddToCart = () => {
    if (item.variations?.length || item.addOns?.length) {
      setShowCustomization(true);
    } else {
      onAddToCart(item, 1);
    }
  };

  const handleCustomizedAddToCart = () => {
    // Convert selectedAddOns back to regular AddOn array for cart
    const addOnsForCart: AddOn[] = selectedAddOns.flatMap(addOn => 
      Array(addOn.quantity).fill({ ...addOn, quantity: undefined })
    );
    onAddToCart(item, 1, selectedVariation, addOnsForCart);
    setShowCustomization(false);
    setSelectedAddOns([]);
  };

  const handleIncrement = () => {
    onUpdateQuantity(item.id, quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      onUpdateQuantity(item.id, quantity - 1);
    }
  };

  const updateAddOnQuantity = (addOn: AddOn, quantity: number) => {
    setSelectedAddOns(prev => {
      const existingIndex = prev.findIndex(a => a.id === addOn.id);
      
      if (quantity === 0) {
        // Remove add-on if quantity is 0
        return prev.filter(a => a.id !== addOn.id);
      }
      
      if (existingIndex >= 0) {
        // Update existing add-on quantity
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], quantity };
        return updated;
      } else {
        // Add new add-on with quantity
        return [...prev, { ...addOn, quantity }];
      }
    });
  };

  const groupedAddOns = item.addOns?.reduce((groups, addOn) => {
    const category = addOn.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(addOn);
    return groups;
  }, {} as Record<string, AddOn[]>);

  return (
    <>
      <div className={`card-jewelry hover-lift overflow-hidden group ${!item.available ? 'opacity-60' : ''}`}>
        {/* Image Container with Badges */}
        <div className="relative aspect-square bg-gradient-to-br from-jewelry-background to-jewelry-border/50">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
          ) : null}
          <div className={`absolute inset-0 flex items-center justify-center ${item.image ? 'hidden' : ''}`}>
            <div className="text-7xl opacity-20 clover-animate">🍀</div>
          </div>
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {item.isOnDiscount && item.discountPrice && (
              <span className="bg-jewelry-accent-red text-white px-3 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-lg">
                SALE
              </span>
            )}
            {item.popular && (
              <span className="bg-jewelry-accent-gold text-jewelry-primary-dark px-3 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-lg flex items-center space-x-1">
                <Star className="w-3 h-3 fill-current" />
                <span>FEATURED</span>
              </span>
            )}
          </div>
          
          {!item.available && (
            <div className="absolute top-4 right-4 badge-sale">
              Unavailable
            </div>
          )}

          <button className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-jewelry-accent-pink/20 shadow-lg">
            <Heart className="h-4 w-4 text-jewelry-text-light hover:text-jewelry-accent-pink transition-colors duration-300" />
          </button>
          
          {/* Discount Percentage Badge */}
          {item.isOnDiscount && item.discountPrice && (
            <div className="absolute bottom-3 right-3 bg-jewelry-secondary/90 backdrop-blur-sm text-jewelry-accent-red text-xs font-bold px-2 py-1 rounded-full shadow-lg">
              {Math.round(((item.basePrice - item.discountPrice) / item.basePrice) * 100)}% OFF
            </div>
          )}
          
          {/* Stock Indicator */}
          {item.stock !== undefined && item.stock <= 5 && (
            <div className="absolute bottom-4 left-4 bg-jewelry-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
              Only {item.stock} left!
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="p-6">
          <div className="mb-5">
            <h4 className="text-xl font-playfair font-semibold text-jewelry-primary mb-3 group-hover:text-jewelry-primary-dark transition-colors duration-300 leading-tight">
              {item.name}
            </h4>
            <p className={`text-sm leading-relaxed font-inter mb-4 ${!item.available ? 'text-jewelry-text/40' : 'text-jewelry-text-light'}`}>
              {!item.available ? 'Currently Unavailable' : item.description}
            </p>
            {item.variations && item.variations.length > 0 && (
              <div className="mb-3">
                <span className="text-xs text-jewelry-primary bg-jewelry-accent-gold/20 border border-jewelry-accent-gold/30 px-3 py-1.5 rounded-full font-medium">
                  {item.variations.length} variants available
                </span>
              </div>
            )}
          </div>
          
          {/* Materials */}
          {item.materials && item.materials.length > 0 && (
            <div className="mb-5">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-jewelry-accent-gold rounded-full"></div>
                <span className="text-sm text-jewelry-text-light font-inter">{item.materials.slice(0, 2).join(' • ')}</span>
              </div>
            </div>
          )}
          
          {/* Pricing Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                {item.isOnDiscount && item.discountPrice ? (
                  <>
                    <span className="text-2xl font-bold text-jewelry-primary font-playfair">
                      ₱{item.discountPrice.toLocaleString()}
                    </span>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-sm text-jewelry-text-muted line-through">
                        ₱{item.basePrice.toLocaleString()}
                      </span>
                      <span className="text-xs text-jewelry-accent-red font-semibold bg-jewelry-accent-red/10 px-2 py-1 rounded-full">
                        Save ₱{(item.basePrice - item.discountPrice).toLocaleString()}
                      </span>
                    </div>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-jewelry-primary font-playfair">
                    ₱{item.basePrice.toLocaleString()}
                  </span>
                )}
              
                {item.variations && item.variations.length > 0 && (
                  <div className="text-xs text-jewelry-text-muted mt-1">
                    Starting price
                  </div>
                )}
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="mt-6">
              {quantity > 0 ? (
                <div className="flex items-center justify-between bg-jewelry-surface rounded-2xl p-3 border-2 border-jewelry-primary/10 shadow-sm">
                  <button
                    onClick={handleDecrement}
                    className="w-10 h-10 bg-jewelry-primary text-white rounded-xl flex items-center justify-center hover:bg-jewelry-primary-dark transition-all duration-300 hover:scale-110 shadow-md"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-jewelry-primary text-lg">{quantity}</span>
                    <span className="text-xs text-jewelry-text-light">in cart</span>
                  </div>
                  <button
                    onClick={handleIncrement}
                    className="w-10 h-10 bg-jewelry-primary text-white rounded-xl flex items-center justify-center hover:bg-jewelry-primary-dark transition-all duration-300 hover:scale-110 shadow-md"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-jewelry-gradient text-white py-4 px-6 rounded-2xl font-semibold font-inter text-sm tracking-wide hover:shadow-xl transition-all duration-300 hover:scale-[1.02] transform group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <ShoppingCart className="h-4 w-4" />
                    <span>{item.variations?.length || item.addOns?.length ? 'Customize & Add' : 'Add to Cart'}</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
              )}
            </div>
          </div>

          {/* Add-ons indicator */}
          {item.addOns && item.addOns.length > 0 && (
            <div className="flex items-center space-x-1 text-xs text-jewelry-text/60 bg-jewelry-background px-2 py-1 rounded-lg">
              <span>+</span>
              <span>{item.addOns.length} customization{item.addOns.length > 1 ? 's' : ''} available</span>
            </div>
          )}
        </div>
      </div>

      {/* Customization Modal */}
      {showCustomization && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Customize {item.name}</h3>
                <p className="text-sm text-gray-500 mt-1">Choose your preferences</p>
              </div>
              <button
                onClick={() => setShowCustomization(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6">
              {/* Size Variations */}
              {item.variations && item.variations.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Choose Size</h4>
                  <div className="space-y-3">
                    {item.variations.map((variation) => (
                      <label
                        key={variation.id}
                        className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                          selectedVariation?.id === variation.id
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="variation"
                            checked={selectedVariation?.id === variation.id}
                            onChange={() => setSelectedVariation(variation)}
                            className="text-red-600 focus:ring-red-500"
                          />
                          <span className="font-medium text-gray-900">{variation.name}</span>
                        </div>
                        <span className="text-gray-900 font-semibold">
                          ₱{((item.effectivePrice || item.basePrice) + variation.price).toFixed(2)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Add-ons */}
              {groupedAddOns && Object.keys(groupedAddOns).length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Add-ons</h4>
                  {Object.entries(groupedAddOns).map(([category, addOns]) => (
                    <div key={category} className="mb-4">
                      <h5 className="text-sm font-medium text-gray-700 mb-3 capitalize">
                        {category.replace('-', ' ')}
                      </h5>
                      <div className="space-y-3">
                        {addOns.map((addOn) => (
                          <div
                            key={addOn.id}
                            className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
                          >
                            <div className="flex-1">
                              <span className="font-medium text-gray-900">{addOn.name}</span>
                              <div className="text-sm text-gray-600">
                                {addOn.price > 0 ? `₱${addOn.price.toFixed(2)} each` : 'Free'}
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              {selectedAddOns.find(a => a.id === addOn.id) ? (
                                <div className="flex items-center space-x-2 bg-red-100 rounded-xl p-1 border border-red-200">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const current = selectedAddOns.find(a => a.id === addOn.id);
                                      updateAddOnQuantity(addOn, (current?.quantity || 1) - 1);
                                    }}
                                    className="p-1.5 hover:bg-red-200 rounded-lg transition-colors duration-200"
                                  >
                                    <Minus className="h-3 w-3 text-red-600" />
                                  </button>
                                  <span className="font-semibold text-gray-900 min-w-[24px] text-center text-sm">
                                    {selectedAddOns.find(a => a.id === addOn.id)?.quantity || 0}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const current = selectedAddOns.find(a => a.id === addOn.id);
                                      updateAddOnQuantity(addOn, (current?.quantity || 0) + 1);
                                    }}
                                    className="p-1.5 hover:bg-red-200 rounded-lg transition-colors duration-200"
                                  >
                                    <Plus className="h-3 w-3 text-red-600" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => updateAddOnQuantity(addOn, 1)}
                                  className="flex items-center space-x-1 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-200 text-sm font-medium shadow-lg"
                                >
                                  <Plus className="h-3 w-3" />
                                  <span>Add</span>
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Price Summary */}
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex items-center justify-between text-2xl font-bold text-gray-900">
                  <span>Total:</span>
                  <span className="text-red-600">₱{calculatePrice().toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCustomizedAddToCart}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-200 font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Add to Cart - ₱{calculatePrice().toFixed(2)}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MenuItemCard;