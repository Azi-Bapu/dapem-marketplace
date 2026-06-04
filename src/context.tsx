import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { vendors, type Vendor, type Product } from './data';

export type CartItem = {
  productId: string;
  product: Product;
  vendor: Vendor;
  qty: number;
};

export type OrderStatus =
  | 'Pending'
  | 'Accepted'
  | 'Preparing'
  | 'Ready'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Completed'
  | 'Cancelled';

export type Order = {
  id: string;
  trackingCode: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: {
    name: string;
    phone: string;
    address: string;
    mode: 'Delivery' | 'Pickup';
  };
  status: OrderStatus;
  createdAt: number;
  history: { status: OrderStatus; at: number }[];
};

type Notification = { id: number; title: string; message: string };

type AppContextType = {
  vendors: Vendor[];
  cart: CartItem[];
  addToCart: (product: Product, vendor: Vendor, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  orders: Order[];
  placeOrder: (customer: Order['customer']) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrderByTrackingCode: (code: string) => Order | undefined;
  notifications: Notification[];
  notify: (title: string, message: string) => void;
  dismissNotification: (id: number) => void;
  // Vendor simulation
  isVendorMode: boolean;
  activeVendorId: string | null;
  setActiveVendor: (id: string | null) => void;
  // Inventory
  setStock: (vendorId: string, productId: string, stock: number) => void;
  addProduct: (vendorId: string, product: Omit<Product, 'id'>) => Product;
  updateProduct: (vendorId: string, productId: string, updates: Partial<Omit<Product, 'id'>>) => void;
  deleteProduct: (vendorId: string, productId: string) => void;
  getVendorOrders: (vendorId: string) => Order[];
};

const AppContext = createContext<AppContextType | null>(null);

const CART_KEY = 'dapem_cart_v1';
const ORDERS_KEY = 'dapem_orders_v1';
const VENDOR_KEY = 'dapem_active_vendor_v1';

const genTrackingCode = () => {
  const seg = () =>
    Math.random().toString(36).substring(2, 6).toUpperCase().replace(/O|0/g, 'X');
  return `DAP-${seg()}-${seg()}-${seg()}`;
};

const loadJSON = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [vendorsState, setVendorsState] = useState<Vendor[]>(() =>
    vendors.map(v => ({ ...v, products: v.products.map(p => ({ ...p })) })),
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadJSON<CartItem[]>(CART_KEY, []));
  const [orders, setOrders] = useState<Order[]>(() => loadJSON<Order[]>(ORDERS_KEY, []));
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeVendorId, setActiveVendorIdRaw] = useState<string | null>(() =>
    loadJSON<string | null>(VENDOR_KEY, 'naja-kitchen'),
  );

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(VENDOR_KEY, JSON.stringify(activeVendorId));
  }, [activeVendorId]);

  // Simulate live order progress for any orders that are not final
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(prev => {
        let changed = false;
        const next = prev.map(o => {
          if (o.status === 'Completed' || o.status === 'Cancelled' || o.status === 'Delivered')
            return o;
          const now = Date.now();
          const elapsed = now - o.createdAt;
          const statuses: OrderStatus[] = o.customer.mode === 'Pickup'
            ? ['Pending', 'Accepted', 'Preparing', 'Ready', 'Completed']
            : ['Pending', 'Accepted', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered', 'Completed'];
          const currentIdx = statuses.indexOf(o.status);
          // advance every ~15 seconds for demo realism
          const targetIdx = Math.min(statuses.length - 1, Math.floor(elapsed / 15000) + 1);
          if (targetIdx > currentIdx) {
            changed = true;
            const newStatus = statuses[Math.min(targetIdx, statuses.length - 1)];
            return {
              ...o,
              status: newStatus,
              history: [...o.history, { status: newStatus, at: now }],
            };
          }
          return o;
        });
        return changed ? next : prev;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const notify = (title: string, message: string) => {
    const id = Date.now() + Math.random();
    setNotifications(n => [...n, { id, title, message }]);
    setTimeout(() => setNotifications(n => n.filter(x => x.id !== id)), 4000);
  };
  const dismissNotification = (id: number) =>
    setNotifications(n => n.filter(x => x.id !== id));

  const addToCart = (product: Product, vendor: Vendor, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.productId === product.id);
      if (existing) {
        return prev.map(i =>
          i.productId === product.id ? { ...i, qty: i.qty + qty } : i,
        );
      }
      return [...prev, { productId: product.id, product, vendor, qty }];
    });
    notify('Added to cart', `${product.name} — ${vendor.name}`);
  };

  const removeFromCart = (productId: string) =>
    setCart(prev => prev.filter(i => i.productId !== productId));

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) return removeFromCart(productId);
    setCart(prev => prev.map(i => (i.productId === productId ? { ...i, qty } : i)));
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(() => cart.reduce((a, i) => a + i.qty, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((a, i) => a + i.product.price * i.qty, 0),
    [cart],
  );
  const deliveryFee = subtotal > 0 ? 500 : 0;
  const total = subtotal + deliveryFee;

  const placeOrder = (customer: Order['customer']): Order => {
    const order: Order = {
      id: 'ord-' + Math.random().toString(36).substring(2, 10),
      trackingCode: genTrackingCode(),
      items: cart.map(c => ({ ...c })),
      subtotal,
      deliveryFee: customer.mode === 'Delivery' ? 500 : 0,
      total: subtotal + (customer.mode === 'Delivery' ? 500 : 0),
      customer,
      status: 'Pending',
      createdAt: Date.now(),
      history: [{ status: 'Pending', at: Date.now() }],
    };
    setOrders(prev => [order, ...prev]);
    setCart([]);
    // Decrement inventory
    setVendorsState(prev =>
      prev.map(v => ({
        ...v,
        products: v.products.map(p => {
          const ci = cart.find(c => c.productId === p.id);
          if (!ci) return p;
          return { ...p, stock: Math.max(0, p.stock - ci.qty) };
        }),
      })),
    );
    notify('Order placed!', `Tracking: ${order.trackingCode}`);
    return order;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev =>
      prev.map(o =>
        o.id === orderId
          ? { ...o, status, history: [...o.history, { status, at: Date.now() }] }
          : o,
      ),
    );
  };

  const getOrderByTrackingCode = (code: string) =>
    orders.find(o => o.trackingCode.toUpperCase() === code.toUpperCase().trim());

  const setActiveVendor = (id: string | null) => setActiveVendorIdRaw(id);

  const setStock = (vendorId: string, productId: string, stock: number) => {
    setVendorsState(prev =>
      prev.map(v =>
        v.id === vendorId
          ? {
              ...v,
              products: v.products.map(p =>
                p.id === productId ? { ...p, stock: Math.max(0, stock) } : p,
              ),
            }
          : v,
      ),
    );
  };

  const addProduct = (vendorId: string, product: Omit<Product, 'id'>): Product => {
    const created: Product = {
      ...product,
      id: `${vendorId}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setVendorsState(prev =>
      prev.map(v =>
        v.id === vendorId
          ? { ...v, products: [created, ...v.products] }
          : v,
      ),
    );
    notify('Product added', `${created.name} is now on your storefront.`);
    return created;
  };

  const updateProduct = (vendorId: string, productId: string, updates: Partial<Omit<Product, 'id'>>) => {
    setVendorsState(prev =>
      prev.map(v =>
        v.id === vendorId
          ? {
              ...v,
              products: v.products.map(p =>
                p.id === productId ? { ...p, ...updates } : p,
              ),
            }
          : v,
      ),
    );
    setCart(prev =>
      prev.map(item =>
        item.productId === productId
          ? { ...item, product: { ...item.product, ...updates } }
          : item,
      ),
    );
    notify('Product updated', 'Storefront inventory changed in real-time.');
  };

  const deleteProduct = (vendorId: string, productId: string) => {
    setVendorsState(prev =>
      prev.map(v =>
        v.id === vendorId
          ? { ...v, products: v.products.filter(p => p.id !== productId) }
          : v,
      ),
    );
    setCart(prev => prev.filter(item => item.productId !== productId));
    notify('Product removed', 'The item was removed from your storefront.');
  };

  const getVendorOrders = (vendorId: string) =>
    orders
      .map(o => ({
        ...o,
        items: o.items.filter(i => i.vendor.id === vendorId),
      }))
      .filter(o => o.items.length > 0);

  const ctxValue: AppContextType = {
    vendors: vendorsState,
    cart,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    cartCount,
    subtotal,
    deliveryFee,
    total,
    orders,
    placeOrder,
    updateOrderStatus,
    getOrderByTrackingCode,
    notifications,
    notify,
    dismissNotification,
    isVendorMode: !!activeVendorId,
    activeVendorId,
    setActiveVendor,
    setStock,
    addProduct,
    updateProduct,
    deleteProduct,
    getVendorOrders,
  };

  // Helper to keep cart items synced when product data updates
  useEffect(() => {
    setCart(prev =>
      prev
        .map(i => {
          let lookup: { product: Product } | null = null;
          for (const vendor of vendorsState) {
            const product = vendor.products.find(p => p.id === i.productId);
            if (product) {
              lookup = { product };
              break;
            }
          }
          if (!lookup) return i;
          // update price/name if changed
          if (lookup.product.price !== i.product.price || lookup.product.name !== i.product.name) {
            return { ...i, product: { ...lookup.product } };
          }
          return i;
        })
        .filter(i => i.product.stock > 0 || true),
    );
  }, [vendorsState]);

  return <AppContext.Provider value={ctxValue}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};

export const formatNGN = (amount: number) => {
  const n = new Intl.NumberFormat('en-NG').format(Math.round(amount));
  return `₦${n}`;
};
