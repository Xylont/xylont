"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="text-center text-lg font-medium text-[var(--color-success)]">
        You are on the list! We will be in touch.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input id="name" name="name" label="Name" required placeholder="Your name" />
      <Input id="email" name="email" label="Email" type="email" required placeholder="you@example.com" />
      <Input id="company" name="company" label="Company (optional)" placeholder="Your company" />
      <Button type="submit" className="w-full">
        Join Waitlist
      </Button>
    </form>
  );
}
