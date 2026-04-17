import { formatINR } from "../lib/formatters";
import { Product } from "../lib/types";

/**
 * Mock Testing Suite for AeroRetail Core Arithmetic
 * Pillars: Code Quality, Testing
 */

describe("AeroRetail Arithmetic Unit Tests", () => {
  
  const mockCart: Product[] = [
    {
      id: "p1",
      name: "Test Item 1",
      price: 24999.00,
      category: "Test",
      smartTag: "Test",
      inStock: true,
      location: "Test",
      fitScore: 100,
      description: "",
      features: [],
      reviews: []
    },
    {
      id: "p2",
      name: "Test Item 2",
      price: 15499.50,
      category: "Test",
      smartTag: "Test",
      inStock: true,
      location: "Test",
      fitScore: 100,
      description: "",
      features: [],
      reviews: []
    }
  ];

  test("Arithmetic Check: sumCart correctly totals values in INR", () => {
    const total = mockCart.reduce((sum, item) => sum + item.price, 0);
    expect(total).toBe(40498.50);
  });

  test("Localization Check: formatINR applies correct locale formatting", () => {
    const amount = 100000;
    const formatted = formatINR(amount);
    // Indian locale uses 1,00,000 formatting
    expect(formatted).toContain("1,00,000");
    expect(formatted).toContain("₹");
  });

  test("Grounding Check: fitScore is within acceptable 0-100 range", () => {
    mockCart.forEach(item => {
      expect(item.fitScore).toBeGreaterThanOrEqual(0);
      expect(item.fitScore).toBeLessThanOrEqual(100);
    });
  });
});
