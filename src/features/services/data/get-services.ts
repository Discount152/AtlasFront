import { services } from "../../../content/services/services.content";
import type { Service } from "../types/service.types";

export function getServices(): Service[] {
  return services;
}
