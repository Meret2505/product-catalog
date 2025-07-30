import { NextRequest, NextResponse } from "next/server";
import { registerAdmin } from "@/lib/auth";
import { z } from "zod";

const registerSchema = z.object({
  username: z.string().min(3).max(50),
  password: z.string().min(6).max(100),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validation.error },
        { status: 400 }
      );
    }

    const { username, password } = validation.data;

    const admin = await registerAdmin(username, password);
    if (!admin) {
      return NextResponse.json(
        { error: "Registration failed. Username might already exist." },
        { status: 400 }
      );
    }

    // Don't return password in response
    const { password: _, ...adminWithoutPassword } = admin;

    return NextResponse.json({
      message: "Admin registered successfully",
      admin: adminWithoutPassword,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
