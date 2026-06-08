import type { PublishValidationInput } from "@/platform/publishing/validation/publish-validation-input";
import {
  createPublishValidationResult,
  type PublishValidationIssue,
  type PublishValidationResult,
} from "@/platform/publishing/validation/publish-validation-types";
import { validatePublishPageDrafts } from "@/platform/publishing/validation/validate-publish-pages";
import { validatePublishSnapshotReadiness } from "@/platform/publishing/validation/validate-publish-snapshot-readiness";
import { validatePublishSiteLevel } from "@/platform/publishing/validation/validate-publish-site";

/** Pure publish-readiness validation over caller-supplied saved Site + PageDraft state. */
export function validatePublishReadiness(
  input: PublishValidationInput,
): PublishValidationResult {
  const issues: PublishValidationIssue[] = [];

  const siteContext = validatePublishSiteLevel(input, issues);
  if (!siteContext) {
    return createPublishValidationResult(issues);
  }

  const homePageId =
    input.homePageId?.trim() || siteContext.siteSchema.homePageId;

  const validatedPages = validatePublishPageDrafts(
    input.pageDrafts,
    homePageId,
    issues,
  );

  validatePublishSnapshotReadiness(
    siteContext.siteSchema,
    validatedPages,
    issues,
  );

  return createPublishValidationResult(issues);
}
