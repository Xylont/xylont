import { UserRole } from "@/types";
import { auth } from "@/auth/config";
import { redirect } from "next/navigation";

export { UserRole };

/**
 * Check if the current session belongs to an admin user.
 * Call in server components or API routes.
 */
export async function isAdmin(): Promise<boolean> {
  const session = await auth();
  return session?.user?.role === UserRole.ADMIN || session?.user?.role === UserRole.SUPER_ADMIN;
}

/**
 * Require admin role — redirects to /login if unauthenticated,
 * or to / (homepage) if authenticated but not admin.
 * Call at the top of admin server components.
 */
export async function requireAdmin(): Promise<{
  id: string;
  role: UserRole;
}> {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (
    session.user.role !== UserRole.ADMIN &&
    session.user.role !== UserRole.SUPER_ADMIN
  ) {
    redirect("/");
  }

  return {
    id: session.user.id,
    role: session.user.role as UserRole,
  };
}
