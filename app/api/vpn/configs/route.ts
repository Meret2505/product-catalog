import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { verifyToken } from "@/lib/auth";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("vpn_configs")
      .select(
        `
        *,
        vpn_types (
          name
        )
      `
      )
      .order("created_at", { ascending: false })
      .limit(15);

    if (error) {
      console.error("Database fetch error:", error);
      return NextResponse.json(
        { error: "Failed to fetch configs" },
        { status: 500 }
      );
    }

    // Transform the data to match expected format
    const transformedData = data.map((config) => ({
      ...config,
      type_name: config.vpn_types?.name,
    }));

    return NextResponse.json(transformedData);
  } catch (error) {
    console.error("Error fetching configs:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const userId = verifyToken(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    // Get config data from Supabase
    const { data: configData, error: configError } = await supabase
      .from("vpn_configs")
      .select("id, file_url")
      .eq("id", id)
      .single();

    if (configError || !configData) {
      return NextResponse.json(
        { error: "VPN config not found" },
        { status: 404 }
      );
    }

    // Delete file from Supabase Storage
    if (configData.file_url) {
      const path = extractStoragePath(configData.file_url, "vpn-postgres");
      if (path) {
        await supabase.storage.from("vpn-postgres").remove([path]);
      }
    }

    // Delete from database
    const { error: deleteError } = await supabase
      .from("vpn_configs")
      .delete()
      .eq("id", id);

    if (deleteError) {
      console.error("Database delete error:", deleteError);
      return NextResponse.json(
        { error: "Failed to delete VPN config" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "Config deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting VPN config:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const userId = verifyToken(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { action, ids } = body;

    if (action !== "bulk_delete") {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { error: "No config IDs provided" },
        { status: 400 }
      );
    }

    // Get all configs to delete with their file URLs
    const { data: configsData, error: configsError } = await supabase
      .from("vpn_configs")
      .select("id, file_url")
      .in("id", ids);

    if (configsError) {
      console.error("Error fetching configs for bulk delete:", configsError);
      return NextResponse.json(
        { error: "Failed to fetch configs" },
        { status: 500 }
      );
    }

    if (!configsData || configsData.length === 0) {
      return NextResponse.json(
        { error: "No configs found to delete" },
        { status: 404 }
      );
    }

    // Delete files from Supabase Storage
    const filesToDelete: string[] = [];
    configsData.forEach((config) => {
      if (config.file_url) {
        const path = extractStoragePath(config.file_url, "vpn-postgres");
        if (path) filesToDelete.push(path);
      }
    });

    // Delete files from storage (if any)
    if (filesToDelete.length > 0) {
      const { error: storageError } = await supabase.storage
        .from("vpn-postgres")
        .remove(filesToDelete);

      if (storageError) {
        console.error("Storage deletion error:", storageError);
        // Continue with database deletion even if storage fails
      }
    }

    // Delete configs from database
    const { error: deleteError } = await supabase
      .from("vpn_configs")
      .delete()
      .in("id", ids);

    if (deleteError) {
      console.error("Database bulk delete error:", deleteError);
      return NextResponse.json(
        { error: "Failed to delete configs" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: `Successfully deleted ${configsData.length} configs`,
      deleted_count: configsData.length,
    });
  } catch (error) {
    console.error("Error in bulk delete:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function extractStoragePath(publicUrl: string, bucket: string): string | null {
  const basePath = `/storage/v1/object/public/${bucket}/`;
  const parts = publicUrl.split(basePath);

  if (parts.length === 2) {
    const pathWithQuery = parts[1];
    const cleanPath = pathWithQuery.split("?")[0];
    return cleanPath;
  }

  return null;
}
