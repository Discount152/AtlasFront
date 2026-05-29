export type ContactFormLabels = {
  name: string;
  email: string;
  message: string;
};

/** Page-level contact copy consumed by `/contact` and `getContactPageContent()`. */
export type ContactPageModel = {
  eyebrow: string;
  title: string;
  intro: string;
  formLabels: ContactFormLabels;
  officeNote: string;
  formNote: string;
};
