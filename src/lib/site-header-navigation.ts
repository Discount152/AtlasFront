export type SiteHeaderNavigationMode =
  | "default"
  | "minimal"
  | "none"
  | "action-led";

export type SiteHeaderPrimaryAction = {
  label: string;
  href: string;
};

export type ResolvedSiteHeaderNavigation = {
  mode: SiteHeaderNavigationMode;
  showNavigation: boolean;
  showPrimaryAction: boolean;
  navClassName: string;
  listClassName: string;
};

const DEFAULT_NAV_CLASS = "w-full sm:w-auto";
const DEFAULT_LIST_CLASS =
  "flex flex-wrap items-center gap-2 text-sm text-muted-foreground sm:gap-4";

const MINIMAL_LIST_CLASS =
  "flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:gap-3";

export function resolveSiteHeaderNavigation(
  mode: SiteHeaderNavigationMode = "default",
  primaryAction?: SiteHeaderPrimaryAction,
): ResolvedSiteHeaderNavigation {
  if (mode === "none") {
    return {
      mode,
      showNavigation: false,
      showPrimaryAction: false,
      navClassName: DEFAULT_NAV_CLASS,
      listClassName: DEFAULT_LIST_CLASS,
    };
  }

  if (mode === "action-led") {
    return {
      mode,
      showNavigation: true,
      showPrimaryAction: Boolean(primaryAction?.label.trim() && primaryAction.href.trim()),
      navClassName: DEFAULT_NAV_CLASS,
      listClassName: DEFAULT_LIST_CLASS,
    };
  }

  if (mode === "minimal") {
    return {
      mode,
      showNavigation: true,
      showPrimaryAction: false,
      navClassName: DEFAULT_NAV_CLASS,
      listClassName: MINIMAL_LIST_CLASS,
    };
  }

  return {
    mode: "default",
    showNavigation: true,
    showPrimaryAction: false,
    navClassName: DEFAULT_NAV_CLASS,
    listClassName: DEFAULT_LIST_CLASS,
  };
}
