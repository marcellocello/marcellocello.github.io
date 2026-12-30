import { z } from "zod";

const metricSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
  detail: z.string().min(1),
});

const navItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
});

const projectMetricSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
});

const caseStudySchema = z.object({
  id: z.enum(["smart-city", "enterprise-security", "industrial-ai"]),
  domain: z.string().min(1),
  title: z.string().min(1),
  clientContext: z.string().min(1),
  period: z.string().min(1),
  summary: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
  previewImage: z.string().min(1),
  previewAlt: z.string().min(1),
  metrics: z.tuple([projectMetricSchema, projectMetricSchema, projectMetricSchema]),
  context: z.string().min(1),
  architectureDecisions: z
    .array(
      z.object({
        title: z.string().min(1),
        detail: z.string().min(1),
      }),
    )
    .min(2),
  outcome: z.string().min(1),
  isEstimateOrPlaceholder: z.boolean().optional(),
  dataNote: z.string().optional(),
});

const expertiseItemSchema = z.object({
  id: z.enum(["architecture", "backend-security", "mobile-hardware", "leadership"]),
  title: z.string().min(1),
  summary: z.string().min(1),
  layerNote: z.string().min(1),
  proof: z.string().min(1),
  nodes: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        sublabel: z.string().min(1),
      }),
    )
    .min(3),
});

const experienceRoleSchema = z.object({
  id: z.string().min(1),
  role: z.string().min(1),
  company: z.string().min(1),
  period: z.string().min(1),
  concurrentNote: z.string().optional(),
  highlights: z.array(z.string().min(1)).min(1),
});

const stackGroupSchema = z.object({
  group: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
});

const complianceStandardSchema = z.object({
  standard: z.string().min(1),
  auditor: z.string().min(1),
  scope: z.string().min(1),
  status: z.string().min(1),
});

const certificationSchema = z.object({
  name: z.string().min(1),
  issuer: z.string().min(1),
  date: z.string().optional(),
});

const recommendationSchema = z.object({
  id: z.string().min(1),
  quote: z.string().min(1),
  author: z.string().min(1),
  role: z.string().min(1),
  relationship: z.string().min(1),
  isPlaceholder: z.boolean(),
});

export const portfolioSchema = z.object({
  meta: z.object({
    siteUrl: z.string().url(),
    siteName: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    locale: z.string().min(1),
  }),
  profile: z.object({
    name: z.string().min(1),
    initials: z.string().min(1).max(3),
    headline: z.string().min(1),
    location: z.string().min(1),
    experienceSpan: z.string().min(1),
    valueProposition: z.string().min(1),
    cvPath: z.string().min(1),
    cvFilename: z.string().min(1),
  }),
  contact: z.object({
    email: z.string().email(),
    whatsappUrl: z.string().url(),
    whatsappDisplay: z.string().min(1),
    linkedinUrl: z.string().url(),
    linkedinLabel: z.string().min(1),
    githubUrl: z.string().url(),
    githubLabel: z.string().min(1),
  }),
  navigation: z.array(navItemSchema).min(3),
  heroMetrics: z.tuple([metricSchema, metricSchema, metricSchema]),
  encryptionLab: z.object({
    heading: z.string().min(1),
    description: z.string().min(1),
    defaultMessage: z.string().min(1),
    inputLabel: z.string().min(1),
    inputHint: z.string().min(1),
    disclaimer: z.string().min(1),
  }),
  skillsMarquee: z.array(z.string().min(1)).min(8),
  selectedWork: z.tuple([caseStudySchema, caseStudySchema, caseStudySchema]),
  coreExpertise: z.tuple([
    expertiseItemSchema,
    expertiseItemSchema,
    expertiseItemSchema,
    expertiseItemSchema,
  ]),
  experience: z.object({
    roles: z.array(experienceRoleSchema).min(1),
    stackGroups: z.array(stackGroupSchema).min(1),
    compliance: z.array(complianceStandardSchema).min(2),
    education: z.object({
      degree: z.string().min(1),
      institution: z.string().min(1),
      period: z.string().min(1),
      gpa: z.string().min(1),
    }),
    certifications: z.array(certificationSchema).min(1),
    mobileApps: z.array(
      z.object({
        name: z.string().min(1),
        platforms: z.string().min(1),
        context: z.string().min(1).optional(),
        links: z
          .array(
            z.object({
              store: z.enum(["play", "appstore"]),
              url: z.string().url(),
            }),
          )
          .optional(),
      }),
    ),
  }),
  recommendations: z.tuple([
    recommendationSchema,
    recommendationSchema,
    recommendationSchema,
  ]),
  copyrightYear: z.number().int().min(2024),
});

export type PortfolioData = z.infer<typeof portfolioSchema>;
export type CaseStudy = z.infer<typeof caseStudySchema>;
export type ExpertiseItem = z.infer<typeof expertiseItemSchema>;
