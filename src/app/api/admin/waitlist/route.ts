import { auth } from "@/auth/config";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();

  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Query waitlist_entries from database
  return NextResponse.json({ entries: [] });
}
