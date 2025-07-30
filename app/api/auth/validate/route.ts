import { NextRequest, NextResponse } from "next/server";
import { verifyToken, validateAdmin } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const adminId = verifyToken(request);
    if (!adminId) {
      return NextResponse.json(
        { error: "Invalid or missing token" },
        { status: 401 }
      );
    }

    const admin = await validateAdmin(adminId);
    if (!admin) {
      return NextResponse.json({ error: "Admin not found" }, { status: 404 });
    }

    // Don't return password
    const { password: _, ...adminWithoutPassword } = admin;

    return NextResponse.json({
      valid: true,
      admin: adminWithoutPassword,
    });
  } catch (error) {
    console.error("Token validation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
