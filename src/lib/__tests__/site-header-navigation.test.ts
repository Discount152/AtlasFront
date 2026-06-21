import { describe, expect, it } from "vitest";
import { resolveSiteHeaderNavigation } from "../site-header-navigation";

describe("site-header-navigation", () => {
  it("preserves default navigation behavior when mode is omitted", () => {
    expect(resolveSiteHeaderNavigation()).toEqual({
      mode: "default",
      showNavigation: true,
      showPrimaryAction: false,
      navClassName: "w-full sm:w-auto",
      listClassName:
        "flex flex-wrap items-center gap-2 text-sm text-muted-foreground sm:gap-4",
    });
  });

  it("hides navigation in no-navigation mode", () => {
    expect(resolveSiteHeaderNavigation("none")).toMatchObject({
      mode: "none",
      showNavigation: false,
      showPrimaryAction: false,
    });
  });

  it("uses compact navigation styling in minimal mode", () => {
    expect(resolveSiteHeaderNavigation("minimal")).toMatchObject({
      mode: "minimal",
      showNavigation: true,
      listClassName:
        "flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:gap-3",
    });
  });

  it("shows a primary action only in action-led mode when configured", () => {
    expect(
      resolveSiteHeaderNavigation("action-led", {
        label: "Start an inquiry",
        href: "/contact",
      }),
    ).toMatchObject({
      mode: "action-led",
      showNavigation: true,
      showPrimaryAction: true,
    });

    expect(resolveSiteHeaderNavigation("action-led")).toMatchObject({
      showPrimaryAction: false,
    });
  });
});
