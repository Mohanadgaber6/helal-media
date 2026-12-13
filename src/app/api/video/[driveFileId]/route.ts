import { NextRequest, NextResponse } from "next/server";
import { MEDIA_MANIFEST } from "@/data/media";

export const dynamic = "force-dynamic";

const ALLOWED_VIDEO_DRIVE_IDS = new Set(
  MEDIA_MANIFEST.videos.map((v) => v.driveFileId).filter(Boolean)
);

/**
 * Direct MP4 Byte-Range Streaming Proxy for Cloud Deployments (Railway)
 * Restricted strictly to verified portfolio video IDs in MEDIA_MANIFEST.videos.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ driveFileId: string }> }
) {
  const { driveFileId } = await params;
  if (!driveFileId || !/^[a-zA-Z0-9_-]{10,60}$/.test(driveFileId)) {
    return NextResponse.json({ error: "Invalid video ID" }, { status: 400 });
  }

  if (!ALLOWED_VIDEO_DRIVE_IDS.has(driveFileId)) {
    return NextResponse.json({ error: "Video not found" }, { status: 404 });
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
  if (rangeHeader && /^bytes=\d+-\d*$/.test(rangeHeader.trim())) {
    headers.set("Range", rangeHeader.trim());
  }

  try {
    const upstreamRes = await fetch(upstreamUrl, {
      headers,
      redirect: "follow",
    });

    if (!upstreamRes.ok && upstreamRes.status !== 206) {
      return NextResponse.json(
        { error: "Upstream video unavailable" },
        { status: upstreamRes.status === 404 ? 404 : 502 }
      );
    }

    const rawCt = (upstreamRes.headers.get("content-type") || "").toLowerCase();
    if (rawCt.includes("text/html")) {
      return NextResponse.json(
        { error: "Upstream video unavailable" },
        { status: 502 }
      );
    }
    const safeContentType =
      rawCt.startsWith("video/") ? rawCt : "video/mp4";

    const resHeaders = new Headers();
    resHeaders.set("Content-Type", safeContentType);
    resHeaders.set("X-Content-Type-Options", "nosniff");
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
