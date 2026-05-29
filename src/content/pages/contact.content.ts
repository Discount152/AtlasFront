import type { ContactPageModel } from "@/features/contact/types/contact.types";

export const contactPageContent = {
  eyebrow: "Contact",
  title: "Contact",
  intro:
    "Tell us about your project timeline, goals, and the experience you want visitors to feel on day one.",
  formLabels: {
    name: "Full name",
    email: "Email",
    message: "How can we help?",
  },
  officeNote:
    "Studio visits are available by appointment once a project moves into the collaboration phase.",
  formNote:
    "The form POSTs to /api/contact. Delivery is a stub (501) until you wire email or a CRM—submissions are not sent anywhere yet.",
} satisfies ContactPageModel;
