// import { NextRequest, NextResponse } from "next/server";
// import { supabase } from "@/lib/supabase";

// export async function GET(
//   request: NextRequest,
//   { params }: { params: Promise<{ id: string }> }
// ) {
//   try {
//     // Await the params since they're now a Promise
//     const { id } = await params;

//     if (!id) {
//       return NextResponse.json(
//         { error: "VPN config ID is required" },
//         { status: 400 }
//       );
//     }

//     // Alternative approach: Get config and type data separately for more control
//     const { data: vpnConfig, error: configError } = await supabase
//       .from("vpn_configs")
//       .select("id, filename, file_url, description, created_at, type_id")
//       .eq("id", id)
//       .single();

//     if (configError) {
//       console.error("Database fetch error:", configError);

//       if (configError.code === "PGRST116") {
//         return NextResponse.json(
//           { error: "VPN config not found" },
//           { status: 404 }
//         );
//       }

//       return NextResponse.json(
//         { error: "Failed to fetch VPN config" },
//         { status: 500 }
//       );
//     }

//     if (!vpnConfig) {
//       return NextResponse.json(
//         { error: "VPN config not found" },
//         { status: 404 }
//       );
//     }

//     // Get the associated VPN type
//     const { data: vpnType, error: typeError } = await supabase
//       .from("vpn_types")
//       .select("id, name, icon_url, created_at")
//       .eq("id", vpnConfig.type_id)
//       .single();

//     if (typeError) {
//       console.error("Type fetch error:", typeError);
//       // Continue without type data if type is not found
//     }

//     // Transform the data to match expected format
//     const transformedData = {
//       ...vpnConfig,
//       type_name: vpnType?.name || null,
//       type_icon: vpnType?.icon_url || null,
//       type_created_at: vpnType?.created_at || null,
//       vpn_types: vpnType || null,
//     };

//     return NextResponse.json(transformedData);
//   } catch (error) {
//     console.error("Error fetching VPN config:", error);
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

// /api/vpn/configs/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: "VPN config ID is required" },
        { status: 400 }
      );
    }

    // First, update release status if needed
    const now = new Date().toISOString();

    await supabase
      .from("vpn_configs")
      .update({ is_released: true })
      .lte("scheduled_release_time", now)
      .eq("is_released", false)
      .eq("id", id);

    // Fetch the specific VPN config with type information
    const { data: config, error } = await supabase
      .from("vpn_configs")
      .select(
        `
        *,
        vpn_types (
          id,
          name,
          icon_url,
          created_at
        )
      `
      )
      .eq("id", id)
      .single();

    if (error) {
      console.error("Database fetch error:", error);
      return NextResponse.json(
        { error: "VPN config not found" },
        { status: 404 }
      );
    }

    if (!config) {
      return NextResponse.json(
        { error: "VPN config not found" },
        { status: 404 }
      );
    }

    // Calculate availability status
    const releaseTime = config.scheduled_release_time
      ? new Date(config.scheduled_release_time)
      : new Date(config.created_at);

    const currentTime = new Date();
    const timeUntilRelease = releaseTime.getTime() - currentTime.getTime();
    const isAvailable = config.is_released || timeUntilRelease <= 0;

    // Transform the data to include all necessary fields
    const transformedConfig = {
      ...config,
      type_name: config.vpn_types?.name,
      type_icon: config.vpn_types?.icon_url,
      type_created_at: config.vpn_types?.created_at,
      is_available: isAvailable,
      time_until_release: timeUntilRelease > 0 ? timeUntilRelease : 0,
      release_time: releaseTime.toISOString(),
    };

    return NextResponse.json(transformedConfig);
  } catch (error) {
    console.error("Error fetching VPN config:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Optional: Add endpoint to force download check
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Check if this is a download attempt
    if (body.action === "download") {
      // Verify the config is available for download
      const { data: config, error } = await supabase
        .from("vpn_configs")
        .select("id, is_released, scheduled_release_time, file_url")
        .eq("id", id)
        .single();

      if (error || !config) {
        return NextResponse.json(
          { error: "VPN config not found" },
          { status: 404 }
        );
      }

      const now = new Date();
      const releaseTime = config.scheduled_release_time
        ? new Date(config.scheduled_release_time)
        : new Date();

      const isAvailable = config.is_released || releaseTime <= now;

      if (!isAvailable) {
        return NextResponse.json(
          {
            error: "Download not available yet",
            release_time: releaseTime.toISOString(),
            message:
              "This VPN configuration is not available for download yet. Please wait until the scheduled release time.",
          },
          { status: 403 }
        );
      }

      // If available, return download URL (or trigger download logic)
      return NextResponse.json({
        download_url: config.file_url,
        message: "Download authorized",
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Error processing download request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
