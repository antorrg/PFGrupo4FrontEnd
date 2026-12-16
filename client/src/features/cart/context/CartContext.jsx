import { createContext, useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "../../auth/context/AuthContext";
import { fetchUserCart, saveUserCart } from "../services/cartService";
import { showError } from "../../../shared/utils/notifications";
import { getErrorMessage } from "../../../shared/api/apiClient";

export const CartContext = createContext();

const readGuestCart = () => {
  try {
    const raw = localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const { user, isAuthenticated, isAuthLoading } = useAuth();
  const [cart, setCart] = useState([]);
  const syncedUserIdRef = useRef(null);
  const initializedGuestRef = useRef(false);

  const persistCart = useCallback(
    async (nextCart) => {
      if (isAuthenticated && user?.id) {
        try {
          await saveUserCart(user.id, nextCart);
        } catch (error) {
          showError(getErrorMessage(error, "No se pudo sincronizar el carrito"));
        }
      } else {
        localStorage.setItem("cart", JSON.stringify(nextCart));
      }
    },
    [isAuthenticated, user?.id]
  );

  useEffect(() => {
    if (isAuthLoading) return;

    let active = true;
    const syncCartOnAuthChange = async () => {
      if (isAuthenticated && user?.id) {
        if (syncedUserIdRef.current === user.id) return;
        syncedUserIdRef.current = user.id;

        const guestCart = readGuestCart();
        if (guestCart.length > 0) {
          localStorage.removeItem("cart");
          if (active) setCart(guestCart);
          await saveUserCart(user.id, guestCart).catch(() => {});
          return;
        }

        try {
          const dbCart = await fetchUserCart(user.id);
          if (active) setCart(dbCart);
        } catch (error) {
          if (active) showError(getErrorMessage(error, "No se pudo cargar tu carrito"));
        }
      } else {
        if (syncedUserIdRef.current !== null) {
          syncedUserIdRef.current = null;
          localStorage.removeItem("cart");
          setCart([]);
        } else if (!initializedGuestRef.current) {
          initializedGuestRef.current = true;
          setCart(readGuestCart());
        }
      }
    };

    syncCartOnAuthChange();
    return () => {
      active = false;
    };
  }, [isAuthLoading, isAuthenticated, user?.id]);

  const getQuantityId = (id) => {
    return cart.find((item) => item.id === id)?.quantity || 0;
  };

  const addToCart = (product, updateFlagHandler) => {
    setCart((prevCart) => {
      const idx = prevCart.findIndex((item) => item.id === product.id);
      const nextCart =
        idx >= 0
          ? prevCart.map((item, i) =>
              i === idx ? { ...item, quantity: item.quantity + 1 } : item
            )
          : [...prevCart, { id: product.id, quantity: 1 }];
      persistCart(nextCart);
      return nextCart;
    });
    if (updateFlagHandler) updateFlagHandler();
  };

  const removeIdCart = (productId, updateFlagHandler) => {
    setCart((prevCart) => {
      const nextCart = prevCart.filter((item) => item.id !== productId);
      persistCart(nextCart);
      return nextCart;
    });
    if (updateFlagHandler) updateFlagHandler();
  };

  const removeItem = (id, updateFlagHandler) => {
    setCart((prevCart) => {
      const target = prevCart.find((item) => item.id === id);
      if (!target || target.quantity === 1) return prevCart;
      const nextCart = prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      );
      persistCart(nextCart);
      return nextCart;
    });
    if (updateFlagHandler) updateFlagHandler();
  };

  const removeFromCart = (product) => {
    setCart((prevCart) => {
      const nextCart = prevCart.filter((item) => item.id !== product.id);
      persistCart(nextCart);
      return nextCart;
    });
  };

  const clearCart = (updateFlagHandler) => {
    localStorage.removeItem("cart");
    setCart([]);
    persistCart([]);
    if (updateFlagHandler) updateFlagHandler();
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        clearCart,
        getQuantityId,
        addToCart,
        removeFromCart,
        removeItem,
        removeIdCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
