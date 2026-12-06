import type { BlogPost } from "@/lib/blogs-content";
import { DarkSection } from "@/components/dark/kit";
import { BlogPostCard } from "@/components/sections/blog/BlogPostCard";

type RelatedBlogsProps = {
  blogs: BlogPost[];
};

export function RelatedBlogs({ blogs }: RelatedBlogsProps) {
  if (blogs.length === 0) return null;
  return (
    <DarkSection id="related-articles-heading" eyebrow="Keep Reading" heading="Related Articles">
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <li key={blog.slug}>
            <BlogPostCard post={blog} />
          </li>
        ))}
      </ul>
    </DarkSection>
  );
}
