import React from 'react';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  cartItems: CartItem[];
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  onContinueShopping: () => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({
  cartItems,
  updateQuantity,
  removeFromCart,
  clearCart,
  getTotalPrice,
  onContinueShopping,
  onCheckout
}) => {
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-jewelry-background">
        <div className="max-w-md mx-auto px-4 py-16">
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🍀</div>
            <h2 className="text-2xl font-playfair font-semibold text-jewelry-primary mb-3">Your cart is empty</h2>
            <p className="text-jewelry-text-light mb-8 font-inter">Add some beautiful jewelry to get started!</p>
            <button
              onClick={onContinueShopping}
              className="bg-jewelry-gradient text-white px-8 py-4 rounded-2xl hover:shadow-lg transition-all duration-200 font-medium text-lg"
            >
              Browse Collection
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-jewelry-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onContinueShopping}
            className="flex items-center space-x-2 text-jewelry-text-light hover:text-jewelry-primary transition-colors duration-200"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-inter text-sm sm:text-base">Continue Shopping</span>
          </button>
          <button
            onClick={clearCart}
            className="text-jewelry-accent-red hover:text-red-600 transition-colors duration-200 font-inter text-sm sm:text-base"
          >
            Clear All
          </button>
        </div>

        {/* Cart Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-bold text-jewelry-primary">Your Cart</h1>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items - Takes 2 columns on large screens */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {cartItems.map((item, index) => (
                  <div key={item.id} className={`p-6 ${index !== cartItems.length - 1 ? 'border-b border-jewelry-border' : ''}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-inter font-semibold text-jewelry-text mb-1">{item.name}</h3>
                        {item.selectedVariation && (
                          <p className="text-sm text-jewelry-text-light mb-1">Size: {item.selectedVariation.name}</p>
                        )}
                        {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                          <p className="text-sm text-jewelry-text-light mb-1">
                            Add-ons: {item.selectedAddOns.map(addOn => 
                              addOn.quantity && addOn.quantity > 1 
                                ? `${addOn.name} x${addOn.quantity}`
                                : addOn.name
                            ).join(', ')}
                          </p>
                        )}
                        <p className="text-sm text-jewelry-text-light">₱{item.totalPrice} each</p>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="flex items-center bg-jewelry-primary-light/20 rounded-2xl p-2 border border-jewelry-primary-light/30">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-jewelry-primary-light/30 rounded-xl transition-colors duration-200"
                          >
                            <Minus className="h-4 w-4 text-jewelry-primary" />
                          </button>
                          <span className="font-semibold text-jewelry-primary min-w-[2rem] text-center mx-2">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-jewelry-primary-light/30 rounded-xl transition-colors duration-200"
                          >
                            <Plus className="h-4 w-4 text-jewelry-primary" />
                          </button>
                        </div>
                        
                        <div className="text-right min-w-[100px]">
                          <p className="text-lg font-semibold text-jewelry-primary font-inter">₱{item.totalPrice * item.quantity}</p>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-jewelry-text-light hover:text-jewelry-accent-red hover:bg-red-50 rounded-full transition-all duration-200"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary - Takes 1 column on large screens */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                <div className="flex items-center justify-between text-xl font-inter font-bold text-jewelry-text mb-6">
                  <span>Total:</span>
                  <span>₱{parseFloat(getTotalPrice() || 0).toFixed(2)}</span>
                </div>
                
                <button
                  onClick={onCheckout}
                  className="w-full bg-jewelry-primary-light text-white py-4 rounded-2xl hover:bg-jewelry-primary transition-all duration-200 transform hover:scale-[1.02] font-medium text-lg shadow-lg hover:shadow-xl font-inter"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Cart Items */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
            {cartItems.map((item, index) => (
              <div key={item.id} className={`p-6 ${index !== cartItems.length - 1 ? 'border-b border-jewelry-border' : ''}`}>
                <div className="space-y-4">
                  {/* Product Info */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1 pr-4">
                      <h3 className="text-lg font-inter font-semibold text-jewelry-text mb-1">{item.name}</h3>
                      {item.selectedVariation && (
                        <p className="text-sm text-jewelry-text-light mb-1">Size: {item.selectedVariation.name}</p>
                      )}
                      {item.selectedAddOns && item.selectedAddOns.length > 0 && (
                        <p className="text-sm text-jewelry-text-light mb-1">
                          Add-ons: {item.selectedAddOns.map(addOn => 
                            addOn.quantity && addOn.quantity > 1 
                              ? `${addOn.name} x${addOn.quantity}`
                              : addOn.name
                          ).join(', ')}
                        </p>
                      )}
                      <p className="text-sm text-jewelry-text-light">₱{item.totalPrice} each</p>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-jewelry-text-light hover:text-jewelry-accent-red hover:bg-red-50 rounded-full transition-all duration-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Quantity and Total */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center bg-jewelry-primary-light/20 rounded-2xl p-2 border border-jewelry-primary-light/30">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-jewelry-primary-light/30 rounded-xl transition-colors duration-200"
                      >
                        <Minus className="h-4 w-4 text-jewelry-primary" />
                      </button>
                      <span className="font-semibold text-jewelry-primary min-w-[2rem] text-center mx-2">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-jewelry-primary-light/30 rounded-xl transition-colors duration-200"
                      >
                        <Plus className="h-4 w-4 text-jewelry-primary" />
                      </button>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-lg font-semibold text-jewelry-primary font-inter">₱{item.totalPrice * item.quantity}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between text-xl font-inter font-bold text-jewelry-text mb-6">
              <span>Total:</span>
              <span>₱{parseFloat(getTotalPrice() || 0).toFixed(2)}</span>
            </div>
            
            <button
              onClick={onCheckout}
              className="w-full bg-jewelry-primary-light text-white py-4 rounded-2xl hover:bg-jewelry-primary transition-all duration-200 transform hover:scale-[1.02] font-medium text-lg shadow-lg hover:shadow-xl font-inter"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;