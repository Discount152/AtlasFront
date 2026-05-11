export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  /** Organization or project attribution (shown as “source”). */
  company: string;
  /** Optional city or region string for display. */
  location?: string;
};
