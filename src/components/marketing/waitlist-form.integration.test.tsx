import { describe, it, expect, beforeAll, afterEach, afterAll } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { WaitlistForm } from "./waitlist-form";

const server = setupServer(
  http.post("/api/waitlist", async ({ request }) => {
    const body = (await request.json()) as Record<string, string>;

    if (body.email === "duplicate@example.com") {
      return HttpResponse.json(
        { error: "This email is already on the waitlist" },
        { status: 409 }
      );
    }

    if (body.email === "error@example.com") {
      return HttpResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }

    const email = (body.email || "").toLowerCase().trim();
    return HttpResponse.json(
      {
        message: "Added to waitlist",
        id: "mock-id",
        email,
      },
      { status: 201 }
    );
  })
);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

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

  it("shows success message on successful submission", async () => {
    const user = userEvent.setup();
    render(<WaitlistForm />);

    await user.type(screen.getByLabelText("Name"), "Test User");
    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.click(screen.getByRole("button", { name: "Join Waitlist" }));

    await waitFor(() => {
      expect(
        screen.getByText("You are on the list! We will be in touch.")
      ).toBeInTheDocument();
    });
  });

  it("shows loading state during submission", async () => {
    // Delay the response so we can observe loading state
    server.use(
      http.post("/api/waitlist", async () => {
        await new Promise((r) => setTimeout(r, 100));
        return HttpResponse.json(
          { message: "Added to waitlist", id: "id", email: "test@example.com" },
          { status: 201 }
        );
      })
    );

    const user = userEvent.setup();
    render(<WaitlistForm />);

    await user.type(screen.getByLabelText("Name"), "Test User");
    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.click(screen.getByRole("button", { name: "Join Waitlist" }));

    // Button text changes to "Submitting..." and is disabled
    const button = screen.getByRole("button", { name: "Submitting..." });
    expect(button).toBeDisabled();
  });

  it("shows error message on server error", async () => {
    const user = userEvent.setup();
    render(<WaitlistForm />);

    await user.type(screen.getByLabelText("Name"), "Test User");
    await user.type(screen.getByLabelText("Email"), "error@example.com");
    await user.click(screen.getByRole("button", { name: "Join Waitlist" }));

    await waitFor(() => {
      expect(
        screen.getByText("Something went wrong. Please try again.")
      ).toBeInTheDocument();
    });
  });

  it("shows error message on duplicate email (409)", async () => {
    const user = userEvent.setup();
    render(<WaitlistForm />);

    await user.type(screen.getByLabelText("Name"), "Test User");
    await user.type(
      screen.getByLabelText("Email"),
      "duplicate@example.com"
    );
    await user.click(screen.getByRole("button", { name: "Join Waitlist" }));

    await waitFor(() => {
      expect(
        screen.getByText("Something went wrong. Please try again.")
      ).toBeInTheDocument();
    });
  });
});
