import { auth } from "@/auth/config";
import { UserRole } from "@/types";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();

  if (
    !session?.user ||
    (session.user.role !== UserRole.ADMIN &&
      session.user.role !== UserRole.SUPER_ADMIN)
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Query waitlist_entries from database
  return NextResponse.json({ entries: [] });
}
