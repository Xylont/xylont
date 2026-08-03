import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WaitlistForm } from "./waitlist-form";

describe("WaitlistForm", () => {
  it("renders the form with name, email, and company fields", () => {
    render(<WaitlistForm />);

    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText(/Company/i)).toBeInTheDocument();
  });

  it("has required attributes on name and email fields", () => {
    render(<WaitlistForm />);

    expect(screen.getByLabelText("Name")).toHaveAttribute("required");
    expect(screen.getByLabelText("Email")).toHaveAttribute("required");
  });

  it("has company as optional (no required attribute)", () => {
    render(<WaitlistForm />);

    expect(screen.getByLabelText(/Company/i)).not.toHaveAttribute("required");
  });

  it("renders a submit button with 'Join Waitlist' text", () => {
    render(<WaitlistForm />);

    expect(
      screen.getByRole("button", { name: "Join Waitlist" })
    ).toBeInTheDocument();
  });

  it("shows success message after form submission", async () => {
    const user = userEvent.setup();
    render(<WaitlistForm />);

    await user.type(screen.getByLabelText("Name"), "Test User");
    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.click(screen.getByRole("button", { name: "Join Waitlist" }));

    expect(
      screen.getByText("You are on the list! We will be in touch.")
    ).toBeInTheDocument();
  });
});
