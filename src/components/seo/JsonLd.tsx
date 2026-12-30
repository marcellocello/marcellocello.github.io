import { portfolioData } from "@/data/portfolio";

export function JsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.profile.name,
    jobTitle: portfolioData.profile.headline,
    description: portfolioData.meta.description,
    url: portfolioData.meta.siteUrl,
    email: `mailto:${portfolioData.contact.email}`,
    telephone: portfolioData.contact.whatsappDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bogor",
      addressRegion: "West Java",
      addressCountry: "ID",
    },
    sameAs: [portfolioData.contact.linkedinUrl, portfolioData.contact.githubUrl],
    knowsAbout: [
      "Solution Architecture",
      "Technical Leadership",
      "Node.js",
      "Fastify",
      "Flutter",
      "Dart",
      "PostgreSQL",
      "ISO 9001",
      "ISO/IEC 27001",
      "Hardware Integration",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
    />
  );
}
