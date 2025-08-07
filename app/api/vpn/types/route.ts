import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { verifyToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const userId = verifyToken(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const name = formData.get("name") as string;
    const description = formData.get("description") as string; // Add description field
    const icon = formData.get("icon") as File | null;

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    let iconUrl: string | null = null;

    if (icon) {
      const filename = `icons/${Date.now()}-${icon.name}`;
      const fileBuffer = await icon.arrayBuffer();

      const { data, error } = await supabase.storage
        .from("vpn-icons")
        .upload(filename, fileBuffer, {
          contentType: icon.type,
          upsert: true,
        });

      if (error) {
        console.error("Supabase upload error:", error);
        return NextResponse.json(
          { error: `Icon upload failed: ${error.message}` },
          { status: 500 }
        );
      }

      iconUrl = supabase.storage.from("vpn-icons").getPublicUrl(filename)
        .data.publicUrl;
    }

    // Insert into Supabase database with description
    const { data, error } = await supabase
      .from("vpn_types")
      .insert([
        {
          name,
          icon_url: iconUrl,
          description: description || null, // Add description to insert
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Database insert error:", error);
      return NextResponse.json(
        { error: "Failed to create VPN type" },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error creating VPN type:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("vpn_types")
      .select("*") // This will now include the description field
      .order("created_at", { ascending: false })
      .limit(15);

    if (error) {
      console.error("Database fetch error:", error);
      return NextResponse.json(
        { error: "Failed to fetch VPN types" },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching VPN types:", error);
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

    // Get type with configs from Supabase
    const { data: typeData, error: typeError } = await supabase
      .from("vpn_types")
      .select(
        `
        *,
        vpn_configs (
          id,
          file_url
        )
      `
      )
      .eq("id", id)
      .single();

    if (typeError || !typeData) {
      return NextResponse.json(
        { error: "VPN type not found" },
        { status: 404 }
      );
    }

    // Delete files from Supabase Storage
    const filesToDelete: string[] = [];

    if (typeData.vpn_configs) {
      for (const config of typeData.vpn_configs) {
        if (config.file_url) {
          const path = extractStoragePath(config.file_url, "vpn-postgres");
          if (path) filesToDelete.push(path);
        }
      }
    }

    if (typeData.icon_url) {
      const iconPath = extractStoragePath(typeData.icon_url, "vpn-icons");
      if (iconPath) {
        await supabase.storage.from("vpn-icons").remove([iconPath]);
      }
    }

    if (filesToDelete.length > 0) {
      await supabase.storage.from("vpn-postgres").remove(filesToDelete);
    }

    // Delete from database (cascade will handle configs)
    const { error: deleteError } = await supabase
      .from("vpn_types")
      .delete()
      .eq("id", id);

    if (deleteError) {
      console.error("Database delete error:", deleteError);
      return NextResponse.json(
        { error: "Failed to delete VPN type" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "Type and associated configs deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting VPN type:", error);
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
