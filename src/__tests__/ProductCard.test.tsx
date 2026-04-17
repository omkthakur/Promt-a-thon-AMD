import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProductCard } from "@/components/ui/ProductCard";
import { Product } from "@/lib/types";

// Enhanced mock for framer-motion to handle motion.div correctly in tests
jest.mock("framer-motion", () => ({
  motion: {
    div: React.forwardRef(({ children, ...props }: any, ref) => (
      <div {...props} ref={ref}>
        {children}
      </div>
    )),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

jest.mock("@/lib/InventoryContext", () => ({
  useInventory: () => ({
    addToCart: jest.fn(),
  }),
}));

describe("ProductCard Add to Cart Logic", () => {
  const mockProduct: Product = {
    id: "test1",
    name: "Test Smart Jacket",
    price: 150.0,
    category: "Apparel",
    smartTag: "High Tech",
    inStock: true,
    location: "Test Branch",
    fitScore: 99,
    description: "Test description",
    features: ["feature 1"],
    reviews: []
  };

  it("should open the modal and display 'Inject into Cart' button", () => {
    render(<ProductCard product={mockProduct} />);

    // Initially modal is closed (dialog role shouldn't exist)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    // Click 'Examine Specs' to open modal
    const viewButton = screen.getByRole("button", { name: new RegExp(`detailed specifications for ${mockProduct.name}`, 'i') });
    fireEvent.click(viewButton);

    // Modal should be open
    const modal = screen.getByRole("dialog");
    expect(modal).toBeInTheDocument();

    // Verify 'Inject into Cart' button exists (Aria label check)
    const addToCartButton = screen.getByRole("button", { name: new RegExp(`Add ${mockProduct.name} to your secure`, 'i') });
    expect(addToCartButton).toBeInTheDocument();
  });
});
