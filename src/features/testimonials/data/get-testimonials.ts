import { testimonials } from "../../../content/testimonials/testimonials.content";
import type { Testimonial } from "../types/testimonial.types";

export function getTestimonials(): Testimonial[] {
  return testimonials;
}
