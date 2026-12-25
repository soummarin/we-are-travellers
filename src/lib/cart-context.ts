import { createContext } from "react";
import type { CartItem } from "@/lib/cart";

export interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  add: (id: string) => void;
  update: (id: string, quantity: number) => void;
  clear: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);
