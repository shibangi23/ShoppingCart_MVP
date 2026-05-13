/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((i) => i.product === action.payload.product);
      if (existing) {
        return { ...state, items: state.items.map((i) =>
          i.product === action.payload.product ? { ...i, quantity: i.quantity + 1 } : i
        )};
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i.product !== action.payload) };
    case "UPDATE_QTY":
      return { ...state, items: state.items.map((i) =>
        i.product === action.payload.product ? { ...i, quantity: action.payload.qty } : i
      )};
    case "CLEAR":
      return { ...state, items: [] };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addToCart = (product) => dispatch({ type: "ADD", payload: product });
  const removeFromCart = (id) => dispatch({ type: "REMOVE", payload: id });
  const updateQty = (product, qty) => dispatch({ type: "UPDATE_QTY", payload: { product, qty } });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items: state.items, addToCart, removeFromCart, updateQty, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
