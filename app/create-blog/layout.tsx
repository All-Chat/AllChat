import type { Metadata } from "next";

// Admin page for writing blog posts: unique title and kept out of search results.
export const metadata: Metadata = {
  title: "Create Blog – AllChat Admin",
  description: "Internal AllChat content studio for writing, editing and publishing blog posts.",
  robots: { index: false, follow: false },
};

export default function CreateBlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
