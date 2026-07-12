export { auth as middleware } from "@/auth/config";

export const config = {
  matcher: [
    "/admin/:path*",     // Dashboard & admin routes
    "/settings/:path*",  // User settings
    "/api/admin/:path*", // Admin API routes
  ],
};
