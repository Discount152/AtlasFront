export type PublishValidationSeverity = "blocker" | "warning";

export type PublishValidationIssue = {
  severity: PublishValidationSeverity;
  code: string;
  message: string;
  pageId?: string;
  sectionId?: string;
  fieldPath?: string;
};

export type PublishValidationResult = {
  canPublish: boolean;
  issues: PublishValidationIssue[];
};

export function hasPublishBlockers(issues: readonly PublishValidationIssue[]): boolean {
  return issues.some((issue) => issue.severity === "blocker");
}

export function createPublishValidationResult(
  issues: PublishValidationIssue[],
): PublishValidationResult {
  return {
    canPublish: !hasPublishBlockers(issues),
    issues,
  };
}

export function pushPublishIssue(
  issues: PublishValidationIssue[],
  issue: PublishValidationIssue,
): void {
  issues.push(issue);
}
