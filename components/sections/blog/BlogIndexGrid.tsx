"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { getAllCategories, type BlogCategory, type BlogPost } from "@/lib/blogs-content";
import { BlogHeroImage } from "@/components/sections/blog/BlogHeroImage";
import { BlogPostCard, formatBlogDate } from "@/components/sections/blog/BlogPostCard";

type BlogIndexGridProps = {
  posts: BlogPost[];
};

export function BlogIndexGrid({ posts }: BlogIndexGridProps) {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | "All">("All");
  const categories: (BlogCategory | "All")[] = ["All", ...getAllCategories()];

  const filtered = activeCategory === "All" ? posts : posts.filter((post) => post.category === activeCategory);

  const showFeatured = activeCategory === "All" && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const gridPosts = featured ? filtered.slice(1) : filtered;

  return (
    <>
      <section aria-label="Filter articles" className="px-6 pb-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm transition-colors",
                  activeCategory === category
                    ? "bg-white text-black"
                    : "border border-white/15 text-neutral-300 hover:border-white/50 hover:text-white"
                )}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-neutral-500">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </p>
        </div>
      </section>

      {featured && (
        <section aria-label="Featured article" className="px-6 pb-16">
          <div className="mx-auto max-w-7xl">
            <Link
              href={`/resources/blogs/${featured.slug}`}
              className="group grid grid-cols-1 gap-8 overflow-hidden rounded-[2rem] border border-white/12 bg-white/3 p-5 transition-colors duration-500 hover:border-white/30 sm:p-8 lg:grid-cols-2 lg:items-center"
            >
              <div className="overflow-hidden rounded-[1.5rem]">
                <BlogHeroImage
                  title={featured.title}
                  category={featured.category}
                  variant="dark"
                  className="aspect-video transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div>
                <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-black uppercase">
                  Featured
                </span>
                <span className="ml-3 text-[11px] tracking-[0.18em] text-(--fig-mid) uppercase">{featured.category}</span>
                <h2 className="mt-5 text-3xl leading-tight font-light tracking-tight text-white sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-neutral-400">{featured.excerpt}</p>
                <p className="mt-5 text-sm text-neutral-500">
                  {featured.readTime} min read · {formatBlogDate(featured.publishDate)}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white">
                  <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-white">
                    Read article
                  </span>
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section aria-labelledby="latest-articles-heading" className="px-6 pt-4 pb-20">
        <div className="mx-auto max-w-7xl">
          <h2 id="latest-articles-heading" className="text-3xl font-light tracking-tight text-white sm:text-4xl">
            Latest articles
          </h2>

          {gridPosts.length === 0 ? (
            <p className="mt-12 text-base text-neutral-500">No articles in this category yet.</p>
          ) : (
            <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post) => (
                <li key={post.slug}>
                  <BlogPostCard post={post} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
