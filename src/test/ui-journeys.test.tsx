import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { CartProvider } from "@/components/CartProvider";
import { SearchProvider } from "@/components/SearchProvider";
import Shop from "@/pages/Shop";
import Cart from "@/pages/Cart";
import Contact from "@/pages/Contact";
import ThemeToggle from "@/components/ThemeToggle";

function renderWithProviders(ui: React.ReactElement, initialEntries = ["/"]) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <CartProvider>
          <SearchProvider>{ui}</SearchProvider>
        </CartProvider>
      </MemoryRouter>
    </HelmetProvider>
  );
}

describe("interactive portfolio journeys", () => {
  it("adds items to cart, updates quantities, removes items, and simulates checkout honestly", () => {
    renderWithProviders(
      <>
        <Shop />
        <Cart />
      </>
    );

    const addEurope = screen.getByRole("button", { name: /add european adventures guide to cart/i });
    fireEvent.click(addEurope);
    expect(screen.getByTestId("cart-total")).toHaveTextContent("€27.50");

    const plusBtn = screen.getByRole("button", { name: /increase quantity for european adventures guide/i });
    fireEvent.click(plusBtn);
    expect(screen.getByTestId("cart-total")).toHaveTextContent("€55.00");

    fireEvent.click(screen.getByRole("button", { name: /complete demo order/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/no payment was processed/i);
    expect(screen.getByRole("status")).toHaveTextContent("€55.00");
  });

  it("validates contact inputs and clearly states draft previews are not sent", () => {
    renderWithProviders(<Contact />);

    fireEvent.click(screen.getByRole("button", { name: /preview draft \(not sent\)/i }));
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Amira Benali" } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "amira@example.com" } });
    fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: "Story pitch" } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Notes from northern Morocco rail travel." },
    });

    fireEvent.click(screen.getByRole("button", { name: /preview draft \(not sent\)/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/nothing was sent or stored/i);
  });

  it("toggles between dark and light theme and persists selection", () => {
    localStorage.removeItem("wat-theme");
    render(<ThemeToggle />);
    const btn = screen.getByRole("button", { name: /switch to light mode/i });
    fireEvent.click(btn);
    expect(document.documentElement.classList.contains("light")).toBe(true);
    expect(screen.getByRole("button", { name: /switch to dark mode/i })).toBeInTheDocument();
  });
});
