/**
 * Centralized environment configuration.
 * All replaceable values live in `.env.local` (see `.env.example`).
 */
function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is required. Set it in .env.local or repository variables.`);
  }
  return value;
}

export const env = {
  siteUrl: stripTrailingSlash(
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://marcelloryan.my.id",
  ),
  email: requireEnv("NEXT_PUBLIC_EMAIL"),
  whatsappUrl: requireEnv("NEXT_PUBLIC_WHATSAPP_URL"),
  whatsappDisplay: requireEnv("NEXT_PUBLIC_WHATSAPP_DISPLAY"),
  linkedinUrl: requireEnv("NEXT_PUBLIC_LINKEDIN_URL"),
  githubUrl: requireEnv("NEXT_PUBLIC_GITHUB_URL"),
  cvPath: process.env.NEXT_PUBLIC_CV_PATH?.trim() || "/cv/cv-marcello-ryan.pdf",
  cvFilename:
    process.env.NEXT_PUBLIC_CV_FILENAME?.trim() || "CV - Marcello Ryan.pdf",
  plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim() || "",
} as const;
