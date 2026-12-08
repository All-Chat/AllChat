import { revalidatePath } from "next/cache";

// Refresh every cached page that lists or shows blog posts.
// Call after a blog is created, updated or deleted.
export function revalidateBlogPages() {
  revalidatePath("/blogs", "layout"); // /blogs and every /blogs/<slug>
  revalidatePath("/site-map");
  revalidatePath("/sitemap.xml");
  revalidatePath("/sitemap-blogs.xml");
}
