// /api/vpn/upload-scheduled-configs/route.ts - DEBUGGED VERSION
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
    const typeId = formData.get("typeId") as string;
    const file = formData.get("files") as File;
    const description = formData.get("descriptions") as string;
    const scheduledTime = formData.get("scheduledTime") as string;

    console.log("Received data:", {
      typeId,
      fileName: file?.name,
      fileSize: file?.size,
      fileType: file?.type,
      description,
      scheduledTime,
    });

    // Enhanced validation
    if (!typeId) {
      return NextResponse.json(
        { error: "Type ID is required" },
        { status: 400 }
      );
    }

    if (!file || file.size === 0) {
      return NextResponse.json(
        { error: "No valid file provided" },
        { status: 400 }
      );
    }

    // Validate file size (e.g., max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "File size too large (max 10MB)" },
        { status: 400 }
      );
    }

    // Verify type exists in Supabase with better error handling
    console.log("Checking VPN type:", typeId);
    const { data: typeCheck, error: typeError } = await supabase
      .from("vpn_types")
      .select("id")
      .eq("id", typeId)
      .single();

    if (typeError) {
      console.error("Type check error:", typeError);
      if (typeError.code === "PGRST116") {
        return NextResponse.json(
          { error: "VPN type not found" },
          { status: 404 }
        );
      }
      return NextResponse.json(
        {
          error: "Database error checking VPN type",
          details: typeError.message,
        },
        { status: 500 }
      );
    }

    if (!typeCheck) {
      return NextResponse.json(
        { error: "VPN type not found" },
        { status: 404 }
      );
    }

    // Generate unique filename with better sanitization
    const sanitizedFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 9);
    const filename = `configs/${timestamp}-${randomId}-${sanitizedFileName}`;

    console.log("Generated filename:", filename);

    let fileBuffer: ArrayBuffer;
    try {
      fileBuffer = await file.arrayBuffer();
      console.log("File buffer size:", fileBuffer.byteLength);
    } catch (error) {
      console.error("Error reading file:", error);
      return NextResponse.json(
        { error: "Failed to read file" },
        { status: 400 }
      );
    }

    // Upload file to storage with better error handling
    console.log("Uploading to storage...");
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("vpn-postgres")
      .upload(filename, fileBuffer, {
        contentType: file.type || "application/octet-stream",
        upsert: false, // Changed to false to avoid conflicts
      });

    if (uploadError) {
      console.error(`Storage upload failed for ${filename}:`, uploadError);
      return NextResponse.json(
        {
          error: "File upload failed",
          details: uploadError.message,
          code: uploadError.name,
        },
        { status: 500 }
      );
    }

    console.log("Storage upload successful:", uploadData);

    // Get public URL
    const { data: urlData } = supabase.storage
      .from("vpn-postgres") // Changed to match your bucket name
      .getPublicUrl(filename);

    const downloadUrl =
      urlData.publicUrl + `?download=${encodeURIComponent(file.name)}`;
    console.log("Generated download URL:", downloadUrl);

    // Handle scheduling logic
    const now = new Date();
    let releaseTime: Date;
    let isReleased: boolean;

    if (scheduledTime && scheduledTime.trim() !== "") {
      try {
        releaseTime = new Date(scheduledTime);
        if (isNaN(releaseTime.getTime())) {
          return NextResponse.json(
            { error: "Invalid scheduled time format" },
            { status: 400 }
          );
        }
        isReleased = releaseTime <= now;
      } catch (error) {
        console.error("Error parsing scheduled time:", error);
        return NextResponse.json(
          { error: "Invalid scheduled time" },
          { status: 400 }
        );
      }
    } else {
      releaseTime = now;
      isReleased = true;
    }

    const dbInsertData = {
      filename: file.name,
      file_url: downloadUrl,
      type_id: typeId, // Keep as string since it appears to be UUID in your schema
      description: description || null, // Use null instead of empty string
      scheduled_release_time: releaseTime.toISOString(),
      is_released: isReleased,
      // Removed created_by as it doesn't exist in the table schema
    };

    console.log("Database insert data:", dbInsertData);

    // Insert config into database
    const { data: configData, error: configError } = await supabase
      .from("vpn_configs")
      .insert([dbInsertData])
      .select()
      .single();

    if (configError) {
      console.error("Database insert error:", configError);

      // Cleanup: delete uploaded file if database insert fails
      try {
        await supabase.storage.from("vpn_configs").remove([filename]);
        console.log("Cleaned up uploaded file after DB error");
      } catch (cleanupError) {
        console.error("Failed to cleanup file:", cleanupError);
      }

      // Provide more specific error messages
      if (configError.code === "23505") {
        return NextResponse.json(
          {
            error: "Duplicate entry",
            details: "A config with this name might already exist",
          },
          { status: 409 }
        );
      }

      if (configError.code === "23503") {
        return NextResponse.json(
          {
            error: "Foreign key constraint",
            details: "Invalid type_id or user reference",
          },
          { status: 400 }
        );
      }

      return NextResponse.json(
        {
          error: "Database insert failed",
          details: configError.message,
          code: configError.code,
        },
        { status: 500 }
      );
    }

    console.log("Successfully created config:", configData.id);

    return NextResponse.json({
      success: true,
      config: configData,
      message: `Config ${
        isReleased ? "uploaded and released" : "scheduled for release"
      } successfully`,
    });
  } catch (error: any) {
    console.error("Unexpected error in upload handler:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}

// API route to manually trigger release check (can be called by cron job)
export async function PUT(request: NextRequest) {
  try {
    const userId = verifyToken(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const now = new Date().toISOString();
    console.log("Running release check at:", now);

    // Update all configs that should be released but aren't yet
    const { data: updatedConfigs, error } = await supabase
      .from("vpn_configs")
      .update({ is_released: true })
      .lte("scheduled_release_time", now)
      .eq("is_released", false)
      .select();

    if (error) {
      console.error("Error updating release status:", error);
      return NextResponse.json(
        {
          error: "Failed to update release status",
          details: error.message,
        },
        { status: 500 }
      );
    }

    console.log(`Released ${updatedConfigs?.length || 0} configs`);

    return NextResponse.json({
      success: true,
      message: `${updatedConfigs?.length || 0} configs released`,
      releasedConfigs: updatedConfigs,
    });
  } catch (error: any) {
    console.error("Error in release check:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
