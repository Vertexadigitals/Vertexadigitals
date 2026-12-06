import { DarkHero } from "@/components/dark/kit";

export function BlogIndexHero() {
  return (
    <DarkHero
      id="blog-index-heading"
      eyebrow="Insights"
      title="Premium insights for ambitious brands"
      description={
        <p>
          Deep dives into digital strategy, web development, SEO, mobile apps,
          branding, and content marketing — written for global founders and
          marketing leaders.
        </p>
      }
    />
  );
}
