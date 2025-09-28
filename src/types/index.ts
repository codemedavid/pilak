export interface JewelryProduct {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  category: string;
  featured: boolean;
  available: boolean;
  image?: string;
  images?: string[];
  variants?: JewelryVariant[];
  specifications?: JewelrySpecification[];
  materials?: string[];
  dimensions?: {
    length?: string;
    width?: string;
    height?: string;
  };
  weight?: string;
  discountPrice?: number;
  discountActive?: boolean;
  discountStartDate?: string;
  discountEndDate?: string;
  isOnDiscount?: boolean;
  stock?: number;
  sku?: string;
}

export interface JewelryVariant {
  id: string;
  name: string;
  color: string;
  price: number;
  image?: string;
  stock?: number;
  available: boolean;
}

export interface JewelrySpecification {
  id: string;
  name: string;
  value: string;
  type: 'material' | 'size' | 'feature' | 'other';
}

export interface CartItem extends JewelryProduct {
  quantity: number;
  selectedVariant?: JewelryVariant;
  totalPrice: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  sort_order: number;
  active: boolean;
  description?: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  account_number: string;
  account_name: string;
  qr_code_url: string;
  active: boolean;
  sort_order: number;
}

export type ServiceType = 'standard' | 'express' | 'pickup';

export interface ShippingOption {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: string;
  available: boolean;
}

export interface SiteSettings {
  site_name: string;
  site_logo: string;
  site_description: string;
  currency: string;
  currency_code: string;
  contact_email?: string;
  contact_phone?: string;
  shipping_policy?: string;
  return_policy?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  favorites?: string[];
  orderHistory?: string[];
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  shippingAddress: User['address'];
  paymentMethod: PaymentMethod;
  shippingOption: ShippingOption;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  trackingNumber?: string;
  notes?: string;
}

// Legacy types for backward compatibility during transition
export interface Variation {
  id: string;
  name: string;
  price: number;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  category: string;
  quantity?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  category: string;
  image?: string;
  popular?: boolean;
  available?: boolean;
  variations?: Variation[];
  addOns?: AddOn[];
  discountPrice?: number;
  discountStartDate?: string;
  discountEndDate?: string;
  discountActive?: boolean;
  effectivePrice?: number;
  isOnDiscount?: boolean;
}

export interface OrderData {
  items: CartItem[];
  customerName: string;
  contactNumber: string;
  serviceType: 'dine-in' | 'pickup' | 'delivery';
  address?: string;
  pickupTime?: string;
  partySize?: number;
  dineInTime?: string;
  paymentMethod: 'gcash' | 'maya' | 'bank-transfer';
  referenceNumber?: string;
  total: number;
  notes?: string;
}

export interface SiteSetting {
  id: string;
  value: string;
  type: 'text' | 'image' | 'boolean' | 'number';
  description?: string;
  updated_at: string;
}