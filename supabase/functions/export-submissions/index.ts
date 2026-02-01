import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.0";
import JSZip from "https://esm.sh/jszip@3.10.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-auth",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Max-Age": "86400",
};

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseServiceKey || !supabaseAnonKey) {
      return new Response(
        JSON.stringify({ error: "Server configuration error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Extract token
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "Missing authorization" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 1. Verify User & Admin Status using Service Role (Bypassing Anon issues)
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    const token = authHeader.replace(/^Bearer\s+/i, "");

    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user) {
      console.error("Auth error:", authError);
      return new Response(
        JSON.stringify({
          error: "Invalid authorization token",
          details: authError?.message || "User not found"
        }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // 2. Admin Role Check
    const { data: adminProfile, error: adminError } = await supabaseAdmin
      .from("admin_profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (adminError || !adminProfile) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: Not an admin" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Filters and Logic
    let filters: any = {};
    const url = new URL(req.url);
    const institution = url.searchParams.get("institution");
    const batchYear = url.searchParams.get("batchYear");
    const reviewStatus = url.searchParams.get("reviewStatus");

    if (institution) filters.institution = institution;
    if (batchYear) filters.batch_year = batchYear;
    if (reviewStatus) filters.review_status = reviewStatus;

    console.log("Exporting submissions for admin:", user.email, filters);

    // 3. Fetch submissions
    let query = supabaseAdmin
      .from("alumni_submissions")
      .select("*")
      .order("created_at", { ascending: false });

    // Apply filters
    if (filters.institution) query = query.eq("institution", filters.institution);
    if (filters.batch_year) query = query.eq("batch_year", filters.batch_year);
    if (filters.review_status) query = query.eq("review_status", filters.review_status);

    const { data: submissions, error: fetchError } = await query;

    if (fetchError) {
      throw fetchError;
    }

    if (!submissions || submissions.length === 0) {
      return new Response(
        JSON.stringify({ error: "No submissions found matching criteria" }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log(`Processing ${submissions.length} submissions for export`);

    // 4. Generate ZIP
    const zip = new JSZip();

    const csvHeaders = [
      "ID", "Created At", "Full Name", "Institution", "Batch Year", "Roll Number",
      "Date of Birth", "Email", "Phone", "Message Text", "Top Tag", "Tags",
      "Review Status", "Admin Notes", "Rejected",
      "Audio Link (Expires 7 Days)", "Video Link (Expires 7 Days)"
    ];

    const csvRows = [];

    for (const sub of submissions) {
      // Create a safe folder name: "FirstName_LastName_ID"
      const safeName = (sub.full_name || 'Anonymous').trim().replace(/[^a-z0-9]+/gi, '_');
      const folderName = `${safeName}_${sub.id.substring(0, 5)}`;

      let audioLink = "";
      let videoLink = "";

      if (sub.audio_path) {
        const { data } = await supabaseAdmin.storage.from('alumni-audio').createSignedUrl(sub.audio_path, 604800); // 7 days
        audioLink = data?.signedUrl || "Error generating link";

        try {
          const { data: audioData, error: audioError } = await supabaseAdmin.storage
            .from('alumni-audio')
            .download(sub.audio_path);

          if (audioData) {
            const ext = sub.audio_path.split('.').pop() || 'webm';
            zip.file(`${folderName}/audio.${ext}`, audioData);
          } else if (audioError) {
            zip.file(`${folderName}/audio_error.txt`, `Failed to download audio: ${audioError.message}`);
          }
        } catch (e) {
          console.error(`Exception downloading audio for ${sub.id}`, e);
        }
      }

      if (sub.video_path) {
        const { data } = await supabaseAdmin.storage.from('alumni-videos').createSignedUrl(sub.video_path, 604800); // 7 days
        videoLink = data?.signedUrl || "Error generating link";

        try {
          const { data: videoData, error: videoError } = await supabaseAdmin.storage
            .from('alumni-videos')
            .download(sub.video_path);

          if (videoData) {
            const ext = sub.video_path.split('.').pop() || 'mp4';
            zip.file(`${folderName}/video.${ext}`, videoData);
          } else if (videoError) {
            zip.file(`${folderName}/video_error.txt`, `Failed to download video: ${videoError.message}`);
          }
        } catch (e) {
          console.error(`Exception downloading video for ${sub.id}`, e);
        }
      }

      csvRows.push([
        sub.id,
        sub.created_at,
        sub.full_name,
        sub.institution,
        sub.batch_year,
        sub.roll_number,
        sub.date_of_birth,
        sub.email,
        sub.phone || "",
        (sub.message_text || "").replace(/"/g, '""'),
        sub.top_tag || "",
        (sub.tags || []).join("; "),
        sub.review_status,
        (sub.admin_notes || "").replace(/"/g, '""'),
        sub.rejected ? "Yes" : "No",
        audioLink,
        videoLink,
      ]);

      if (sub.message_text) {
        zip.file(`${folderName}/message.txt`, sub.message_text);
      }
    }

    const csvContent = [
      csvHeaders.map(h => `"${h}"`).join(","),
      ...csvRows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    zip.file("submissions.csv", csvContent);
    zip.file("README.txt", "Media files are included in the folders. Links in CSV for backup.");

    const zipBlob = await zip.generateAsync({
      type: "uint8array",
      compression: "DEFLATE",
      compressionOptions: { level: 6 }
    });

    return new Response(zipBlob, {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="alumni-export-${new Date().toISOString().split('T')[0]}.zip"`,
      },
    });

  } catch (error) {
    console.error("Export error:", error);
    return new Response(
      JSON.stringify({
        error: "Export failed",
        details: error instanceof Error ? error.message : "Unknown error"
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
