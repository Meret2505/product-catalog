// /api/vpn/force-release/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { verifyToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const userId = verifyToken(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: "Config ID is required" },
        { status: 400 }
      );
    }

    // Update the specific config to be released
    const { data: updatedConfig, error } = await supabase
      .from("vpn_configs")
      .update({ is_released: true })
      .eq("id", id)
      .eq("is_released", false) // Only update if not already released
      .select()
      .single();

    if (error) {
      console.error("Error force releasing config:", error);
      return NextResponse.json(
        { error: "Failed to force release config" },
        { status: 500 }
      );
    }

    if (!updatedConfig) {
      return NextResponse.json(
        { error: "Config not found or already released" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Config successfully force released",
      config: updatedConfig,
    });
  } catch (error) {
    console.error("Error in force release:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
