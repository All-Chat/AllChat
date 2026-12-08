/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

// Serves a blog's banner image as a real image file.
// The page links here with ?v=<updatedAt>, so the browser can cache it for a year
// and a new URL is used whenever the post changes.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return new Response("Not found", { status: 404 });

  await connectDB();
  const blog = (await Blog.findById(id, { bannerImage: 1 }).lean()) as any;
  const banner: string = blog?.bannerImage || "";

  if (!banner) return new Response("Not found", { status: 404 });
  if (!banner.startsWith("data:")) return Response.redirect(banner, 302);

  const match = banner.match(/^data:([^;,]+)?(;base64)?,([\s\S]*)$/);
  if (!match) return new Response("Invalid image", { status: 500 });

  const [, mime = "application/octet-stream", isBase64, data] = match;
  const bytes = isBase64 ? Buffer.from(data, "base64") : Buffer.from(decodeURIComponent(data));

  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": mime,
      "Content-Length": String(bytes.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
