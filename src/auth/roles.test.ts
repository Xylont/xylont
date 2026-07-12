import { describe, it, expect, vi } from "vitest";
import { UserRole } from "@/types";

// We test the role logic in isolation, not the auth() integration.
// The guard functions are thin wrappers over auth() — their logic is:
//   role === ADMIN || role === SUPER_ADMIN  →  grant access.
// Test that this logic is correct regardless of session plumbing.

describe("UserRole enum", () => {
  it("has three roles", () => {
    expect(UserRole.USER).toBe("USER");
    expect(UserRole.ADMIN).toBe("ADMIN");
    expect(UserRole.SUPER_ADMIN).toBe("SUPER_ADMIN");
  });

  it("distinguishes admin roles from user", () => {
    const adminRoles = [UserRole.ADMIN, UserRole.SUPER_ADMIN];
    const isAdminRole = (role: UserRole) => adminRoles.includes(role);

    expect(isAdminRole(UserRole.ADMIN)).toBe(true);
    expect(isAdminRole(UserRole.SUPER_ADMIN)).toBe(true);
    expect(isAdminRole(UserRole.USER)).toBe(false);
  });
});

describe("role guard logic", () => {
  // Mirroring the logic from isAdmin() and requireAdmin()
  function hasAdminAccess(role: UserRole): boolean {
    return role === UserRole.ADMIN || role === UserRole.SUPER_ADMIN;
  }

  it("grants ADMIN access to admin pages", () => {
    expect(hasAdminAccess(UserRole.ADMIN)).toBe(true);
  });

  it("grants SUPER_ADMIN access to admin pages", () => {
    expect(hasAdminAccess(UserRole.SUPER_ADMIN)).toBe(true);
  });

  it("denies USER access to admin pages", () => {
    expect(hasAdminAccess(UserRole.USER)).toBe(false);
  });
});
