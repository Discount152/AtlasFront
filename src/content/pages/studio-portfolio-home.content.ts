import type { StudioPortfolioHomeContent } from "@/components/recipes/homepage/studio-portfolio-homepage.types";

/** Recipe: studioPortfolio — rhythm: media hero → editorial work → specialties → studio story.
 *  Generic starter only — omit optional keys to hide sections. No fake proof or images. */
export const studioPortfolioHomeContent = {
  hero: {
    eyebrow: "Visual studio homepage",
    title: "Lead with your work, process, and studio identity.",
    subtitle:
      "A portfolio-first homepage rhythm for artists, salons, photographers, design studios, and other visual service businesses.",
    primaryCta: { label: "Start an inquiry", href: "/contact" },
    secondaryCta: { label: "View gallery", href: "/gallery" },
  },
  mediaHero: {
    eyebrow: "Visual studio",
    title: "Lead with work, process, and studio identity.",
    description:
      "An image-led first viewport for portfolio-forward studios. Add a dominant work image when assets are ready — the slot stays intentional until then.",
    primaryCta: { label: "Start an inquiry", href: "/contact" },
    secondaryCta: { label: "View gallery", href: "/gallery" },
    noImage: {
      label: "Hero work slot",
      prompt: "Add a dominant studio or process image when assets are ready.",
      caption: "This slot leads the first viewport until an image is supplied.",
    },
  },
  editorialWork: {
    title: "Featured work",
    description:
      "Editorial work slots stay labeled until owner-supplied project images and captions are added.",
    dominant: {
      titlePrompt: "Project title — owner supplied",
      caption:
        "Use this area for a signature process shot, mural in progress, or studio wall detail.",
      noImage: {
        label: "Primary work slot",
        prompt: "Add a dominant editorial work image",
        metadataPrompt: "Format or medium — owner supplied",
      },
    },
    supporting: [
      {
        titlePrompt: "Supporting project — owner supplied",
        caption: "Secondary work detail, contact-sheet rhythm, or material cue.",
        noImage: {
          label: "Supporting work slot",
          prompt: "Add a detail or secondary project image",
        },
      },
      {
        titlePrompt: "Supporting project — owner supplied",
        caption: "Optional third slot for process detail or studio materials.",
        noImage: {
          label: "Supporting work slot",
          prompt: "Add contact-sheet or process detail",
          metadataPrompt: "Year or series — owner supplied",
        },
      },
    ],
  },
  specialties: {
    title: "Specialties",
    description:
      "Replace these generic slots with the studio's real service lines.",
    viewAllHref: "/services",
    viewAllLabel: "View all services",
    items: [
      {
        title: "Custom creative work",
        description:
          "Describe bespoke projects, commissions, or signature offerings.",
        href: "/services",
      },
      {
        title: "Consultations",
        description:
          "Offer a low-friction first conversation before booking or starting work.",
        href: "/services",
      },
      {
        title: "Portfolio-driven services",
        description:
          "Explain how clients experience the studio from inquiry through delivery.",
        href: "/services",
      },
    ],
  },
  studioIntro: {
    title: "Studio intro",
    body: "A studio-led homepage recipe for visual service businesses that need to lead with work, process, and personality. Replace this copy with the real studio story, team context, or artist background during fork customization.",
    ctaHref: "/team",
    ctaLabel: "Meet the team",
  },
  process: {
    title: "How inquiries work",
    description:
      "A simple process section — does not imply booking software or online scheduling exists.",
    steps: [
      {
        title: "1. Share the idea",
        body: "Describe the project, style direction, or service need through the contact form.",
      },
      {
        title: "2. Review the fit",
        body: "Confirm scope, timing, and expectations before work begins.",
      },
      {
        title: "3. Plan the session",
        body: "Agree on next steps — session, consultation, or project kickoff as appropriate.",
      },
    ],
  },
  cta: {
    title: "Ready to start a conversation?",
    body: "Reach out through the contact page. Contact form delivery must be configured before public launch.",
    ctaHref: "/contact",
    ctaLabel: "Contact the studio",
    secondaryCtaHref: "/gallery",
    secondaryCtaLabel: "Browse gallery",
  },
} satisfies StudioPortfolioHomeContent;
