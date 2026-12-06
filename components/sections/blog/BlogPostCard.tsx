import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { BlogPost } from "@/lib/blogs-content";
import { BlogHeroImage } from "@/components/sections/blog/BlogHeroImage";

export function formatBlogDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Article card used by the blog index and "Related articles". */
export function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/resources/blogs/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/2 transition-colors duration-500 hover:border-white/30"
    >
      <div className="overflow-hidden">
        <BlogHeroImage
          title={post.title}
          category={post.category}
          variant="dark"
          className="aspect-16/10 transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="text-[11px] tracking-[0.18em] text-(--fig-mid) uppercase">{post.category}</span>
        <h3 className="mt-3 text-xl leading-snug font-light text-white">{post.title}</h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-neutral-400">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xs text-neutral-500">
            {post.readTime} min read · {formatBlogDate(post.publishDate)}
          </span>
          <span className="flex size-9 items-center justify-center rounded-full border border-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
