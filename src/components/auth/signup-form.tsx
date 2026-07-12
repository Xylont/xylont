"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SignupForm() {
  return (
    <form className="space-y-4">
      <Input
        id="name"
        name="name"
        label="Name"
        required
        placeholder="Your name"
      />
      <Input
        id="email"
        name="email"
        label="Email"
        type="email"
        required
        placeholder="you@example.com"
      />
      <Button type="submit" className="w-full">
        Create Account
      </Button>
    </form>
  );
}
