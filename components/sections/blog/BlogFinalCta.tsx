import { DarkCTA } from "@/components/dark/kit";

type BlogFinalCtaProps = {
  heading: string;
  subheading: string;
  buttonText: string;
  buttonLink: string;
};

export function BlogFinalCta({ heading, subheading, buttonText, buttonLink }: BlogFinalCtaProps) {
  return (
    <DarkCTA
      id="blog-final-cta-heading"
      heading={heading}
      text={<p>{subheading}</p>}
      primary={{ label: buttonText, href: buttonLink }}
      secondary={{ label: "Free Audit", href: "/audit" }}
    />
  );
}
