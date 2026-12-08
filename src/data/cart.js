// Funciones puras: preservan la inmutabilidad del estado de React.
export const MAX_QUANTITY = 99;
export function addItem(cart, product) {
  return cart.some(x => x.id === product.id)
    ? changeQuantity(cart, product.id, 1)
    : [...cart, {...product, quantity: 1}];
}
export function changeQuantity(cart, id, delta) {
  if (!Number.isInteger(delta)) return cart;
  return cart.map(x => x.id === id ? {...x, quantity: Math.min(MAX_QUANTITY, x.quantity + delta)} : x).filter(x => x.quantity > 0);
}
export const total = cart => cart.reduce((sum, x) => sum + x.price * x.quantity, 0);
// El catálogo es la fuente de precios y nombres, no el almacenamiento local.
export function restoreCart(raw, catalog) {
  try {
    const items = JSON.parse(raw || '[]');
    if (!Array.isArray(items)) return [];
    return catalog.flatMap(product => {
      const entry = items.find(x => x && x.id === product.id && Number.isInteger(x.quantity) && x.quantity > 0);
      return entry ? [{...product, quantity: Math.min(entry.quantity, MAX_QUANTITY)}] : [];
    });
  } catch { return []; }
}
// Conserva compras añadidas durante la petición.
export function subtractPurchased(cart, purchased) {
  return cart.flatMap(item => {
    const sent = purchased.find(x => x.id === item.id);
    const quantity = item.quantity - (sent?.quantity || 0);
    return quantity > 0 ? [{...item, quantity}] : [];
  });
}
