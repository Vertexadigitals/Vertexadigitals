import type { BlogPost } from "@/lib/blogs-content";
import { Stars } from "@/components/home/shapes";
import { BlogHeroImage } from "@/components/sections/blog/BlogHeroImage";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

type BlogHeroProps = {
  blog: BlogPost;
};

const rise = "animate-rise motion-reduce:animate-none";
const settle = "animate-settle motion-reduce:animate-none";

export function BlogHero({ blog }: BlogHeroProps) {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-12 pb-12 sm:pt-16">
      <Stars count={14} seed={blog.slug.length * 5} />
      <div className="mx-auto max-w-4xl text-center">
        <span
          className={`${rise} inline-flex rounded-full border border-white/15 bg-white/4 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-neutral-300 uppercase`}
        >
          {blog.category}
        </span>

        <h1
          className={`${settle} mt-7 text-4xl leading-[1.08] font-light tracking-tight text-white sm:text-5xl lg:text-6xl`}
          style={{ animationDelay: "0.1s" }}
        >
          {blog.hero.title}
        </h1>

        <p
          className={`${settle} mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg`}
          style={{ animationDelay: "0.2s" }}
        >
          {blog.hero.subtitle}
        </p>

        <p className={`${rise} mt-8 text-sm text-neutral-500`} style={{ animationDelay: "0.3s" }}>
          {blog.readTime} min read · {formatDate(blog.publishDate)} · {blog.authorName}
        </p>
      </div>

      <div className={`${rise} mx-auto mt-12 max-w-5xl`} style={{ animationDelay: "0.35s" }}>
        <BlogHeroImage
          title={blog.title}
          category={blog.category}
          variant="dark"
          className="aspect-video rounded-[2rem] border border-white/10 shadow-[0_0_90px_-35px_rgba(16,185,129,0.5)]"
        />
      </div>
    </section>
  );
}
