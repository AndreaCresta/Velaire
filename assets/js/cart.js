const STORAGE_KEY = "velaire_cart";

// Recupera il carrello da localStorage
function readCart() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

// Salva il carrello in localStorage
function writeCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function getCartItems() {
  return readCart();
}

export function getCartCount() {
  return readCart().reduce((sum, item) => sum + item.quantity, 0);
}

export function addToCart(product, quantity = 1) {
  const cart = readCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity
    });
  }
  writeCart(cart);
}

export function updateQuantity(productId, quantity) {
  const cart = readCart();
  const item = cart.find((p) => p.id === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    writeCart(cart);
  }
}

export function removeFromCart(productId) {
  const cart = readCart().filter((item) => item.id !== productId);
  writeCart(cart);
}

export function clearCart() {
  localStorage.removeItem(STORAGE_KEY);
}

export function computeTotals() {
  const cart = readCart();
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  return { subtotal, total: subtotal };
}
