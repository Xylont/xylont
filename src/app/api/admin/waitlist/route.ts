import { auth } from "@/auth/config";
import { UserRole } from "@/types";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { waitlistEntries } from "@/db/schema/waitlist";
import { desc } from "drizzle-orm";

export async function GET() {
  const session = await auth();

  if (
    !session?.user ||
    (session.user.role !== UserRole.ADMIN &&
      session.user.role !== UserRole.SUPER_ADMIN)
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const entries = await db
    .select()
    .from(waitlistEntries)
    .orderBy(desc(waitlistEntries.createdAt));

  return NextResponse.json({ entries });
}
