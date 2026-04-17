import { Product } from "@/lib/types";

/**
 * Validates the checkout logic by summing up the cart items and verifying against expected total.
 * @param cartItems - Array of Product objects currently in the cart
 * @param expectedTotal - The expected final sum
 * @returns boolean indicating if checkout logic matches expected total
 */
export const validateCheckoutTotal = (cartItems: Product[], expectedTotal: number): boolean => {
  if (!cartItems || cartItems.length === 0) return expectedTotal === 0;

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);
  
  // Handling JS floating point arithmetic for precise currency matching
  const fixedTotal = Math.round(total * 100) / 100;
  const fixedExpected = Math.round(expectedTotal * 100) / 100;

  return fixedTotal === fixedExpected;
};

/**
 * Mock function to simulate processing a checkout transaction.
 * Usually resolves in 1 second.
 * @param cartItems Array of products to checkout
 */
export const processMockCheckout = async (cartItems: Product[]): Promise<{ success: boolean; message: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (cartItems.length === 0) {
        resolve({ success: false, message: "Cart is empty." });
      } else {
        resolve({ success: true, message: `Successfully processed ${cartItems.length} items.` });
      }
    }, 1000);
  });
};
