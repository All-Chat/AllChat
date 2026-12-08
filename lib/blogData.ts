/* eslint-disable @typescript-eslint/no-explicit-any */
// Blog queries for the public pages.
// Banners are stored as base64 data URLs; embedding them made each blog page several MB.
// Pages now point to /blog-banner/<id> instead, which serves the image as a cached file.
import { cache } from "react";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export type BlogSummary = {
  id: string;
  slug: string;
  title: string;
  writer: string;
  readingTime: string;
  bannerSrc: string;
  createdAt: Date | null;
};

function bannerSrcFor(id: string, banner: string, updatedAt?: Date | string) {
  if (!banner) return "";
  if (!banner.startsWith("data:")) return banner; // already a normal URL
  const v = updatedAt ? new Date(updatedAt).getTime() : 0;
  return `/blog-banner/${id}?v=${v}`;
}

// Latest posts without their content or image data.
// `excludeSlug` and `limit` are used for the "More articles" rail.
export async function getBlogSummaries(opts: { excludeSlug?: string; limit?: number } = {}): Promise<BlogSummary[]> {
  await connectDB();
  const pipeline: any[] = [];
  if (opts.excludeSlug) pipeline.push({ $match: { slug: { $ne: opts.excludeSlug } } });
  pipeline.push({ $sort: { createdAt: -1 } });
  if (opts.limit) pipeline.push({ $limit: opts.limit });
  pipeline.push({
    $project: {
      slug: 1, title: 1, writer: 1, readingTime: 1, createdAt: 1, updatedAt: 1,
      // Only keep the banner when it is a short URL; data URLs are replaced by the image route.
      bannerImage: {
        $cond: [
          { $eq: [{ $substrCP: [{ $ifNull: ["$bannerImage", ""] }, 0, 5] }, "data:"] },
          "data:",
          { $ifNull: ["$bannerImage", ""] },
        ],
      },
    },
  });

  const docs = await Blog.aggregate(pipeline);
  return docs.map((d: any) => ({
    id: String(d._id),
    slug: String(d.slug ?? ""),
    title: String(d.title ?? ""),
    writer: String(d.writer ?? ""),
    readingTime: String(d.readingTime ?? ""),
    bannerSrc: bannerSrcFor(String(d._id), String(d.bannerImage ?? ""), d.updatedAt),
    createdAt: d.createdAt ? new Date(d.createdAt) : null,
  }));
}

// One post by slug. Wrapped in React cache() so generateMetadata and the page
// share a single database query per request.
export const getBlogBySlug = cache(async (slug: string) => {
  await connectDB();
  const blog = (await Blog.findOne({ slug }).lean()) as any;
  if (!blog) return null;
  const id = String(blog._id);
  return {
    ...blog,
    _id: id,
    bannerSrc: bannerSrcFor(id, String(blog.bannerImage ?? ""), blog.updatedAt),
    bannerImage: undefined,
  };
});
