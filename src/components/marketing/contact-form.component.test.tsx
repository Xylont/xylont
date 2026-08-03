import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "./contact-form";

describe("ContactForm", () => {
  it("renders a form with name, email, subject, and message fields", () => {
    render(<ContactForm />);

    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Subject")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("marks required fields with the required attribute", () => {
    render(<ContactForm />);

    expect(screen.getByLabelText("Name")).toHaveAttribute("required");
    expect(screen.getByLabelText("Email")).toHaveAttribute("required");
    expect(screen.getByLabelText("Subject")).toHaveAttribute("required");
    expect(screen.getByLabelText("Message")).toHaveAttribute("required");
  });

  it("renders a Send Message submit button", () => {
    render(<ContactForm />);

    expect(
      screen.getByRole("button", { name: "Send Message" })
    ).toBeInTheDocument();
  });

  it("shows a success message after submission", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Test User");
    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Subject"), "Test Subject");
    await user.type(screen.getByLabelText("Message"), "Test message body");
    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(
      screen.getByText(
        "Thank you for your message. We will be in touch shortly."
      )
    ).toBeInTheDocument();
  });

  it("does not show the form after submission", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Test User");
    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Subject"), "Test Subject");
    await user.type(screen.getByLabelText("Message"), "Test message body");
    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(screen.queryByRole("button", { name: "Send Message" })).toBeNull();
  });

  it("renders the message field as a textarea", () => {
    render(<ContactForm />);

    const messageField = screen.getByLabelText("Message");
    expect(messageField.tagName).toBe("TEXTAREA");
  });

  it("uses CSS custom properties on form fields", () => {
    render(<ContactForm />);

    // Fields use the Input component which applies theme classes
    const nameInput = screen.getByLabelText("Name");
    expect(nameInput.className).toContain("border-[var(--color-border)]");
  });
});
