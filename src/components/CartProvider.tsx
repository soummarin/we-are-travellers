import { useState, type ReactNode } from "react";
import { products } from "@/data/products";
import { type CartItem, changeQuantity, totalCents } from "@/lib/cart";
import { CartContext } from "@/lib/cart-context";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const update = (id: string, quantity: number) => {
    if (products.some((p) => p.id === id)) {
      setItems((old) => changeQuantity(old, id, quantity));
    }
  };

  const add = (id: string) => {
    if (products.some((p) => p.id === id)) {
      setItems((old) =>
        changeQuantity(old, id, (old.find((i) => i.productId === id)?.quantity ?? 0) + 1)
      );
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        count: items.reduce((n, i) => n + i.quantity, 0),
        total: totalCents(items, products) / 100,
        add,
        update,
        clear: () => setItems([]),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
