import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { waitlistEntries } from "@/db/schema/waitlist";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, company } = body;

    // Validate required fields
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "A valid email is required" },
        { status: 400 }
      );
    }

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    const [entry] = await db
      .insert(waitlistEntries)
      .values({
        email: email.toLowerCase().trim(),
        name: name.trim(),
        company: company?.trim() || null,
      })
      .returning();

    return NextResponse.json(
      {
        message: "Added to waitlist",
        id: entry.id,
        email: entry.email,
      },
      { status: 201 }
    );
  } catch (error) {
    // Handle unique constraint violation — duplicate email
    if (
      error instanceof Error &&
      "code" in error &&
      (error as { code: string }).code === "23505"
    ) {
      return NextResponse.json(
        { error: "This email is already on the waitlist" },
        { status: 409 }
      );
    }

    console.error("Waitlist error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
