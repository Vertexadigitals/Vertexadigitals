import { siteConfig } from "@/lib/site-config";
import type { BlogPost } from "@/lib/blogs-content";

const logoUrl = `${siteConfig.url}${siteConfig.logo.src}`;
const sameAs = [
  siteConfig.social.facebook.href,
  siteConfig.social.instagram.href,
  siteConfig.social.linkedin.href,
  siteConfig.social.twitter.href,
];

/** Organization schema describing Vertexa Marketing as a business entity. */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.name,
    alternateName: ["Vertexa", "Vertexa Digital", "Vertexa Marketing Agency"],
    slogan: siteConfig.tagline,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
      slogan: siteConfig.tagline,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
    },
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
      width: 512,
      height: 512,
    },
    image: {
      "@type": "ImageObject",
      url: logoUrl,
      width: 512,
      height: 512,
    },
    description:
      "Premium digital agency for ambitious global brands. Web development, mobile apps, SEO, performance marketing, branding, and content marketing for US, UK, EU, and Australia markets.",
    email: siteConfig.contact.email,
    sameAs,
    foundingDate: siteConfig.foundingDate,
    founders: [
      { "@type": "Person", name: "Ajaypal Singh", jobTitle: "Founder · SEO & Marketing" },
      { "@type": "Person", name: "Manav Parihar", jobTitle: "Founder · Web Development" },
      { "@type": "Person", name: "Nayan Suthar", jobTitle: "Founder · Mobile Development" },
      { "@type": "Person", name: "Jayantilal Suthar", jobTitle: "Founder · Operations & Finance" },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: siteConfig.address.country,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.contact.email,
      contactType: "customer service",
      areaServed: ["US", "GB", "EU", "AU"],
      availableLanguage: ["English"],
    },
    mainEntityOfPage: {
      "@id": `${siteConfig.url}/#webpage`,
    },
    areaServed: siteConfig.areaServed,
    knowsAbout: [
      "Web Development",
      "Mobile App Development",
      "Search Engine Optimization",
      "Performance Marketing",
      "Branding and Design",
      "Content Marketing",
      "Social Media Marketing",
      "Digital Marketing",
      "Shopify Development",
      "UI/UX Design",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${siteConfig.name} Service Catalog`,
      itemListElement: siteConfig.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.description,
          url: `${siteConfig.url}${s.href}`,
        },
      })),
    },
  };
}

/** WebSite schema, makes the site eligible for a sitelinks search box. */
export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: ["Vertexa Marketing Agency", "Vertexa Digital"],
    url: siteConfig.url,
    description: "Premium digital agency for ambitious global brands",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    inLanguage: "en-US",
    copyrightHolder: {
      "@id": `${siteConfig.url}/#organization`,
    },
    copyrightYear: siteConfig.foundingDate,
  };
}

/** HomePage WebPage schema — links the homepage to the Organization and WebSite entities. */
export function getHomeWebPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}/#webpage`,
    name: `${siteConfig.name} | Your Complete Digital Growth Partner`,
    description:
      "Premium digital agency for ambitious global brands. Web development, mobile apps, SEO, performance marketing, branding, and content marketing.",
    url: siteConfig.url,
    inLanguage: "en-US",
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    about: {
      "@id": `${siteConfig.url}/#organization`,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteConfig.url,
        },
      ],
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: logoUrl,
    },
  };
}

type ServiceSchemaParams = {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  areaServed?: readonly string[];
  hasOfferCatalog?: {
    name: string;
    items: { name: string; description?: string }[];
  };
};

/** Service schema for individual /services/* pages. */
export function getServiceSchema(params: ServiceSchemaParams) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    url: params.url,
    serviceType: params.serviceType,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: params.areaServed ?? siteConfig.areaServed,
    ...(params.hasOfferCatalog && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: params.hasOfferCatalog.name,
        itemListElement: params.hasOfferCatalog.items.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.name,
            description: item.description,
          },
        })),
      },
    }),
  };
}

type ItemListEntry = {
  name: string;
  url: string;
};

/** ItemList schema for a list of named, linked entities (e.g. the services list). */
export function getItemListSchema(items: ItemListEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

type BreadcrumbItem = {
  name: string;
  url: string;
  position: number;
};

/** BreadcrumbList schema for page navigation trails. */
export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      name: item.name,
      item: item.url,
    })),
  };
}

type Faq = {
  question: string;
  answer: string;
};

/** FAQPage schema, makes FAQ sections eligible for rich snippets. */
export function getFAQSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

type ArticleSchemaParams = {
  headline: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified: string;
  image: string;
  url: string;
};

/** Article schema for blog posts. */
export function getArticleSchema(params: ArticleSchemaParams) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.headline,
    description: params.description,
    image: params.image,
    url: params.url,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: {
      "@type": "Person",
      name: params.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
    },
  };
}

/** BlogPosting schema for individual blog articles. */
export function getBlogPostingSchema(blog: BlogPost) {
  const url = `${siteConfig.url}/resources/blogs/${blog.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.metaDescription,
    author: {
      "@type": "Organization",
      name: blog.authorName,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
    },
    datePublished: blog.publishDate,
    dateModified: blog.updatedDate,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    keywords: [blog.primaryKeyword, ...blog.secondaryKeywords].join(", "),
  };
}

/** LocalBusiness schema for the contact page. */
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: logoUrl,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    sameAs,
    address: {
      "@type": "PostalAddress",
      addressCountry: siteConfig.address.country,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.address.latitude,
      longitude: siteConfig.address.longitude,
    },
    areaServed: siteConfig.areaServed,
    priceRange: "$$$",
  };
}

type PersonSchemaParams = {
  name: string;
  jobTitle: string;
  description?: string;
};

/** Person schema for team/founder bios (e.g. on the About page). */
export function getPersonSchema(params: PersonSchemaParams) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: params.name,
    jobTitle: params.jobTitle,
    description: params.description,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

type WebPageSchemaParams = {
  name: string;
  description: string;
  url: string;
};

/** Generic WebPage schema for simple pages like Privacy and Terms. */
export function getWebPageSchema(params: WebPageSchemaParams) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: params.name,
    description: params.description,
    url: params.url,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

type ContactPageSchemaParams = {
  name: string;
  description: string;
  url: string;
};

/** ContactPage schema for the contact page. */
export function getContactPageSchema(params: ContactPageSchemaParams) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: params.name,
    description: params.description,
    url: params.url,
  };
}
