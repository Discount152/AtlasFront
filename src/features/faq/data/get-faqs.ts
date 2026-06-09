import { faqs } from "../../../content/faqs/faqs.content";
import type { Faq } from "../types/faq.types";

export function getFaqs(): Faq[] {
  return faqs;
}
