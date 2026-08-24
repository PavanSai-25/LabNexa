import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductOption, products } from '../data/products';

export interface CartItem {
  product: Product;
  option: ProductOption;
  quantity: number;
}

export interface RFQDetails {
  id: string;
  date: string;
  items: { product: Product; option: ProductOption; quantity: number }[];
  status: 'Pending Review' | 'Price Quoted' | 'Approved' | 'Expired';
  deliveryDate: string;
  shippingAddress: string;
  companyName: string;
  taxId: string;
  notes: string;
  quotedPrices?: { [sku: string]: number }; // Quoted price overrides from admin
}

export interface OrderDetails {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  trackingNumber?: string;
  billingAddress: string;
  shippingAddress: string;
  poNumber?: string;
  paymentMethod: 'Purchase Order (Invoice)' | 'Credit Card';
}

export interface UserProfile {
  name: string;
  email: string;
  company: string;
  role: 'Researcher' | 'Lab Manager' | 'Procurement Officer' | 'Admin';
  taxId: string;
  billingAddress: string;
  shippingAddress: string;
  favorites: string[]; // Product IDs
}

export interface SearchLog {
  query: string;
  count: number;
  timestamp: string;
}

interface StoreContextType {
  cart: CartItem[];
  quotes: RFQDetails[];
  orders: OrderDetails[];
  user: UserProfile | null;
  compareList: Product[];
  searchLogs: SearchLog[];
  addToCart: (product: Product, optionSku: string, quantity: number) => void;
  removeFromCart: (sku: string) => void;
  updateCartQuantity: (sku: string, quantity: number) => void;
  clearCart: () => void;
  addToCompare: (product: Product) => boolean; // returns true if added, false if full
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  toggleFavorite: (productId: string) => void;
  submitRFQ: (companyName: string, taxId: string, address: string, deliveryDate: string, notes: string) => string;
  submitOrder: (poNumber: string, isPO: boolean, customAddress?: string) => string;
  logSearch: (query: string, resultsCount: number) => void;
  updateRFQStatus: (rfqId: string, status: RFQDetails['status'], quotedPrices?: { [sku: string]: number }) => void;
  switchUserRole: (role: UserProfile['role']) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const initialUser: UserProfile = {
  name: 'Dr. Elizabeth Thorne',
  email: 'e.thorne@labnexa.com',
  company: 'LabNexa Biotherapeutics Inc.',
  role: 'Lab Manager',
  taxId: 'US-987654321-GST',
  billingAddress: 'Accounts Payable, 450 BioSciences Pkwy, Cambridge, MA 02142',
  shippingAddress: 'Suite 210, Building B, 450 BioSciences Pkwy, Cambridge, MA 02142',
  favorites: ['eth-998', 'pbs-powder', 'syringe-filter-022']
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const local = localStorage.getItem('labnexa_cart');
    return local ? JSON.parse(local) : [];
  });

  const [quotes, setQuotes] = useState<RFQDetails[]>(() => {
    const local = localStorage.getItem('labnexa_quotes');
    if (local) return JSON.parse(local);
    // Seed standard quote
    return [
      {
        id: 'RFQ-2026-8941',
        date: '2026-08-10',
        items: [
          {
            product: products[0], // Ethanol ACS
            option: products[0].options[3], // 20 L Drum
            quantity: 5
          },
          {
            product: products[11], // Ultra Q-10
            option: products[11].options[0], // Complete system
            quantity: 1
          }
        ],
        status: 'Price Quoted',
        deliveryDate: '2026-09-01',
        shippingAddress: initialUser.shippingAddress,
        companyName: initialUser.company,
        taxId: initialUser.taxId,
        notes: 'Requirement for secondary facility startup.',
        quotedPrices: {
          'AC-ETH-998-20L': 780.00, // discounted price
          'AP-WAT-Q10-SYS': 4500.00 // discounted price
        }
      }
    ];
  });

  const [orders, setOrders] = useState<OrderDetails[]>(() => {
    const local = localStorage.getItem('labnexa_orders');
    if (local) return JSON.parse(local);
    // Seed standard order
    return [
      {
        id: 'ORD-2026-00481',
        date: '2026-08-01',
        items: [
          {
            product: products[4], // PBS tablets
            option: products[4].options[0], // 100 tabs
            quantity: 3
          },
          {
            product: products[9], // syringe filters
            option: products[9].options[0], // 50 pack
            quantity: 2
          }
        ],
        subtotal: 394.00,
        tax: 31.52,
        shipping: 15.00,
        total: 440.52,
        status: 'Delivered',
        trackingNumber: 'TRK-983174921-FEDEX',
        billingAddress: initialUser.billingAddress,
        shippingAddress: initialUser.shippingAddress,
        poNumber: 'PO-98421',
        paymentMethod: 'Purchase Order (Invoice)'
      }
    ];
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    const local = localStorage.getItem('labnexa_user');
    return local ? JSON.parse(local) : initialUser;
  });

  const [compareList, setCompareList] = useState<Product[]>([]);
  
  const [searchLogs, setSearchLogs] = useState<SearchLog[]>(() => {
    const local = localStorage.getItem('labnexa_search_logs');
    if (local) return JSON.parse(local);
    return [
      { query: 'ethanol', count: 124, timestamp: '2026-08-24T20:10:00Z' },
      { query: 'pbs buffer', count: 82, timestamp: '2026-08-24T20:45:00Z' },
      { query: 'xyzchemical123', count: 0, timestamp: '2026-08-24T21:12:00Z' }, // zero-result seed
      { query: 'benzene anhydrous', count: 0, timestamp: '2026-08-24T21:30:00Z' } // zero-result seed
    ];
  });

  useEffect(() => {
    localStorage.setItem('labnexa_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('labnexa_quotes', JSON.stringify(quotes));
  }, [quotes]);

  useEffect(() => {
    localStorage.setItem('labnexa_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('labnexa_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('labnexa_search_logs', JSON.stringify(searchLogs));
  }, [searchLogs]);

  const addToCart = (product: Product, optionSku: string, quantity: number) => {
    const option = product.options.find(o => o.sku === optionSku);
    if (!option) return;

    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.option.sku === optionSku);
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      }
      return [...prev, { product, option, quantity }];
    });
  };

  const removeFromCart = (sku: string) => {
    setCart(prev => prev.filter(item => item.option.sku !== sku));
  };

  const updateCartQuantity = (sku: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(sku);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.option.sku === sku ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const addToCompare = (product: Product) => {
    if (compareList.some(p => p.id === product.id)) return true;
    if (compareList.length >= 4) return false;
    setCompareList(prev => [...prev, product]);
    return true;
  };

  const removeFromCompare = (productId: string) => {
    setCompareList(prev => prev.filter(p => p.id !== productId));
  };

  const clearCompare = () => setCompareList([]);

  const toggleFavorite = (productId: string) => {
    if (!user) return;
    setUser(prev => {
      if (!prev) return null;
      const isFav = prev.favorites.includes(productId);
      const nextFavs = isFav
        ? prev.favorites.filter(id => id !== productId)
        : [...prev.favorites, productId];
      return { ...prev, favorites: nextFavs };
    });
  };

  const submitRFQ = (companyName: string, taxId: string, address: string, deliveryDate: string, notes: string) => {
    const rfqId = `RFQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newQuote: RFQDetails = {
      id: rfqId,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => ({ product: item.product, option: item.option, quantity: item.quantity })),
      status: 'Pending Review',
      deliveryDate,
      shippingAddress: address,
      companyName,
      taxId,
      notes
    };

    setQuotes(prev => [newQuote, ...prev]);
    clearCart();
    return rfqId;
  };

  const submitOrder = (poNumber: string, isPO: boolean, customAddress?: string) => {
    const orderId = `ORD-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + item.option.price * item.quantity, 0);
    const tax = subtotal * 0.08; // 8% flat tax
    const shipping = subtotal > 500 ? 0 : 25; // free shipping on orders over $500
    const total = subtotal + tax + shipping;

    const newOrder: OrderDetails = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      subtotal,
      tax,
      shipping,
      total,
      status: 'Processing',
      billingAddress: user?.billingAddress || '',
      shippingAddress: customAddress || user?.shippingAddress || '',
      poNumber: isPO ? poNumber : undefined,
      paymentMethod: isPO ? 'Purchase Order (Invoice)' : 'Credit Card'
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return orderId;
  };

  const logSearch = (query: string, resultsCount: number) => {
    if (!query.trim()) return;
    setSearchLogs(prev => {
      // Find if query exists in logs
      const clean = query.trim().toLowerCase();
      const existingIdx = prev.findIndex(l => l.query.toLowerCase() === clean);
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx] = {
          query: prev[existingIdx].query,
          count: resultsCount,
          timestamp: new Date().toISOString()
        };
        return next;
      }
      return [{ query: query.trim(), count: resultsCount, timestamp: new Date().toISOString() }, ...prev];
    });
  };

  const updateRFQStatus = (rfqId: string, status: RFQDetails['status'], quotedPrices?: { [sku: string]: number }) => {
    setQuotes(prev =>
      prev.map(q => {
        if (q.id === rfqId) {
          return {
            ...q,
            status,
            quotedPrices: quotedPrices || q.quotedPrices
          };
        }
        return q;
      })
    );
  };

  const switchUserRole = (role: UserProfile['role']) => {
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        role,
        // Mock names based on role
        name: role === 'Admin' ? 'Admin Controller' : role === 'Procurement Officer' ? 'Sarah Jenkins (Procurement)' : 'Dr. Elizabeth Thorne'
      };
    });
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        quotes,
        orders,
        user,
        compareList,
        searchLogs,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        addToCompare,
        removeFromCompare,
        clearCompare,
        toggleFavorite,
        submitRFQ,
        submitOrder,
        logSearch,
        updateRFQStatus,
        switchUserRole
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
