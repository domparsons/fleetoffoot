// Single source of truth for page metadata. Used by scripts/prerender.mjs to
// write each page's <head> and sitemap, and by useSeo on client navigation.
export const siteUrl = "https://www.fleetoffoot.org";
export const siteName = "Fleet of Foot Walking Football Club";

export const socialImage = {
  url: `${siteUrl}/social-card.jpg`,
  width: 1200,
  height: 630,
  alt: "Fleet of Foot players together at a recent session",
};

export const pages = {
  "/": {
    title: "Fleet of Foot Walking Football Club | Fleet, Hampshire",
    description:
      "Walking football in Fleet, Hampshire. We play outdoors on 3G at Hart Leisure Centre every Tuesday and Thursday. New players are always welcome.",
  },
  "/information": {
    title: "Session Times, Venue & Costs | Fleet of Foot Walking Football",
    description:
      "Where we play, when we play and what it costs. Tuesdays and Thursdays, 1.30pm start, at Hart Leisure Centre, Hitches Lane, Fleet. £4 per session.",
  },
};

export const notFoundPage = {
  title: "Page not found | Fleet of Foot Walking Football Club",
  description: "",
  noindex: true,
};

export function canonicalUrl(path) {
  return `${siteUrl}${path}`;
}

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: siteName,
      alternateName: "Fleet of Foot",
      inLanguage: "en-GB",
      publisher: { "@id": `${siteUrl}/#club` },
    },
    {
      "@type": "SportsOrganization",
      "@id": `${siteUrl}/#club`,
      name: siteName,
      alternateName: "Fleet of Foot",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/images/logo.png`,
      image: socialImage.url,
      sport: "Walking football",
      sameAs: ["https://en-gb.facebook.com/foffoffoff/"],
      location: {
        "@type": "Place",
        name: "Hart Leisure Centre",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Hitches Lane",
          addressLocality: "Fleet",
          addressRegion: "Hampshire",
          addressCountry: "GB",
        },
      },
      memberOf: [
        { "@type": "SportsOrganization", name: "Walking Football Association" },
        { "@type": "SportsOrganization", name: "Hampshire FA" },
      ],
    },
  ],
};
