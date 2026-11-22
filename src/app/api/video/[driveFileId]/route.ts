import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Direct MP4 Byte-Range Streaming Proxy for Cloud Deployments (Railway/Vercel)
 * where raw .mp4 files are not stored in the Git repository.
 * Allows HTML5 <video playsInline> to stream natively with our custom bottom controls
 * instead of falling back to the Google Drive /preview iframe overlay.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { driveFileId: string } }
) {
  const driveFileId = params.driveFileId;
  if (!driveFileId || !/^[a-zA-Z0-9_-]{10,60}$/.test(driveFileId)) {
    return NextResponse.json({ error: "Invalid video ID" }, { status: 400 });
  }

  const upstreamUrl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(
    driveFileId
  )}&export=download&confirm=t`;

  const headers = new Headers();
  headers.set(
    "User-Agent",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  );
  const rangeHeader = request.headers.get("range");
  if (rangeHeader) {
    headers.set("Range", rangeHeader);
  }

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      headers,
      redirect: "follow",
    });

    if (!upstreamRes.ok && upstreamRes.status !== 206) {
      return NextResponse.json(
        { error: "Upstream video unavailable" },
        { status: upstreamRes.status || 502 }
      );
    }

    const resHeaders = new Headers();
    resHeaders.set(
      "Content-Type",
      upstreamRes.headers.get("content-type") || "video/mp4"
    );
    resHeaders.set("Accept-Ranges", "bytes");
    resHeaders.set("Cache-Control", "public, max-age=86400");

    const contentLength = upstreamRes.headers.get("content-length");
    if (contentLength) {
      resHeaders.set("Content-Length", contentLength);
    }
    const contentRange = upstreamRes.headers.get("content-range");
    if (contentRange) {
      resHeaders.set("Content-Range", contentRange);
    }

    return new NextResponse(upstreamRes.body, {
      status: upstreamRes.status,
      headers: resHeaders,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to stream video" },
      { status: 502 }
    );
  }
}
