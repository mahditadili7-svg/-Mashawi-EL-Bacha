// ============================================
// Cart Management Utilities
// Handles localStorage-based cart operations
// ============================================

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
  image: string;
}

/**
 * Retrieves cart from localStorage
 * Returns empty array if no cart exists
 */
export function getCart(): CartItem[] {
  try {
    const cartData = localStorage.getItem("cart");
    return cartData ? JSON.parse(cartData) : [];
  } catch {
    return [];
  }
}

/**
 * Saves cart array to localStorage
 */
export function saveCart(cart: CartItem[]): void {
  localStorage.setItem("cart", JSON.stringify(cart));
}

/**
 * Adds an item to cart or increments quantity if already exists
 */
export function addToCart(item: Omit<CartItem, "quantity" | "total">): CartItem[] {
  const cart = getCart();
  const existingIndex = cart.findIndex((ci) => ci.id === item.id);

  if (existingIndex >= 0) {
    // Increment quantity if item already in cart
    cart[existingIndex].quantity += 1;
    cart[existingIndex].total = cart[existingIndex].price * cart[existingIndex].quantity;
  } else {
    // Add new item with quantity 1
    cart.push({
      ...item,
      quantity: 1,
      total: item.price,
    });
  }

  saveCart(cart);
  return cart;
}

/**
 * Removes an item from cart by id
 */
export function removeFromCart(id: string): CartItem[] {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== id);
  saveCart(cart);
  return cart;
}

/**
 * Updates quantity of a specific item
 */
export function updateQuantity(id: string, quantity: number): CartItem[] {
  const cart = getCart();
  const item = cart.find((ci) => ci.id === id);

  if (item) {
    if (quantity <= 0) {
      return removeFromCart(id);
    }
    item.quantity = quantity;
    item.total = item.price * quantity;
  }

  saveCart(cart);
  return cart;
}

/**
 * Calculates total price of all cart items
 */
export function getCartTotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.total, 0);
}

/**
 * Gets total number of items in cart
 */
export function getCartCount(): number {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Clears the entire cart
 */
export function clearCart(): void {
  localStorage.removeItem("cart");
}
