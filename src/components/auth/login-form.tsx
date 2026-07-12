"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  return (
    <form className="space-y-4">
      <Input
        id="email"
        name="email"
        label="Email"
        type="email"
        required
        placeholder="you@example.com"
      />
      <Button type="submit" className="w-full">
        Sign In with Email
      </Button>
    </form>
  );
}
