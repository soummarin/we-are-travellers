import { useContext } from "react";
import { CartContext } from "@/lib/cart-context";

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("CartProvider is required");
  return context;
}
