import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

const CartContext = createContext(null);

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopsphere-cart')) || [];
    } catch {
      return [];
    }
  });

  // Save cart in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      'shopsphere-cart',
      JSON.stringify(cart)
    );
  }, [cart]);

  // Add product
  const addToCart = (product, quantity = 1) => {
    setCart(current => {
      const existing = current.find(
        item => item.id === product.id
      );

      if (existing) {
        return current.map(item =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity
              }
            : item
        );
      }

      return [
        ...current,
        { ...product, quantity }
      ];
    });
  };

  // Update quantity
  const updateQuantity = (id, quantity) => {
    setCart(current =>
      quantity < 1
        ? current.filter(item => item.id !== id)
        : current.map(item =>
            item.id === id
              ? { ...item, quantity }
              : item
          )
    );
  };

  // Remove product
  const removeFromCart = id => {
    setCart(current =>
      current.filter(item => item.id !== id)
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Calculate total quantity
  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const value = useMemo(() => ({
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    count,
    total
  }), [cart, count, total]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}