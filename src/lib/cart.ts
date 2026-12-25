export type CartItem = { productId: string; quantity: number };
export function changeQuantity(items: CartItem[], productId: string, quantity: number): CartItem[] {
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > 99) return items;
  const rest = items.filter(item => item.productId !== productId);
  return quantity === 0 ? rest : [...rest, { productId, quantity }];
}
export function totalCents(items: CartItem[], catalog: { id: string; price: number }[]) {
  return items.reduce((sum, item) => sum + Math.round((catalog.find(p => p.id === item.productId)?.price ?? 0) * 100) * item.quantity, 0);
}