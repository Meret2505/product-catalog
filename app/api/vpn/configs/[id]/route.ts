import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Await the params since they're now a Promise
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: "VPN config ID is required" },
        { status: 400 }
      );
    }

    // Alternative approach: Get config and type data separately for more control
    const { data: vpnConfig, error: configError } = await supabase
      .from("vpn_configs")
      .select("id, filename, file_url, description, created_at, type_id")
      .eq("id", id)
      .single();

    if (configError) {
      console.error("Database fetch error:", configError);

      if (configError.code === "PGRST116") {
        return NextResponse.json(
          { error: "VPN config not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { error: "Failed to fetch VPN config" },
        { status: 500 }
      );
    }

    if (!vpnConfig) {
      return NextResponse.json(
        { error: "VPN config not found" },
        { status: 404 }
      );
    }

    // Get the associated VPN type
    const { data: vpnType, error: typeError } = await supabase
      .from("vpn_types")
      .select("id, name, icon_url, created_at")
      .eq("id", vpnConfig.type_id)
      .single();

    if (typeError) {
      console.error("Type fetch error:", typeError);
      // Continue without type data if type is not found
    }

    // Transform the data to match expected format
    const transformedData = {
      ...vpnConfig,
      type_name: vpnType?.name || null,
      type_icon: vpnType?.icon_url || null,
      type_created_at: vpnType?.created_at || null,
      vpn_types: vpnType || null,
    };

    return NextResponse.json(transformedData);
  } catch (error) {
    console.error("Error fetching VPN config:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
