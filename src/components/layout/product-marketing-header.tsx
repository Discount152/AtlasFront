"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Container } from "./container";
import { ProductMarketingBrandLink } from "./product-marketing-brand-link";
import { cn } from "../../lib/cn";
import {
  DesktopMegaMenu,
  DesktopMegaPanels,
  MobileMegaNav,
  useDesktopMegaMenu,
} from "./product-marketing-nav-mega-menu";
import { ProductMarketingCtaButton } from "../sections/product-marketing/product-marketing-cta-button";
import type {
  ProductMarketingCta,
  ProductMarketingHeaderAppearance,
  ProductMarketingNavGroup,
  ProductMarketingNavMegaMenuVariant,
} from "../sections/product-marketing/product-marketing.types";

export type ProductMarketingHeaderProps = {
  siteName: string;
  navGroups: readonly ProductMarketingNavGroup[];
  primaryCta: ProductMarketingCta;
  signInHref?: string;
  /** Default keeps the sticky frosted bar + full-bleed mega panels. */
  appearance?: ProductMarketingHeaderAppearance;
  className?: string;
};

function resolveMegaMenuVariant(
  appearance: ProductMarketingHeaderAppearance,
): ProductMarketingNavMegaMenuVariant {
  return appearance === "detached-transparent"
    ? "detached-popover"
    : "attached-full-bleed";
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-5 stroke-current [fill:none] [stroke-width:2] [stroke-linecap:round]"
    >
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" />
      ) : (
        <>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </>
      )}
    </svg>
  );
}

/** Product-marketing header with brand mark, mega-menu nav, mobile accordion, and primary CTA. */
export function ProductMarketingHeader({
  siteName,
  navGroups,
  primaryCta,
  signInHref,
  appearance = "default",
  className,
}: ProductMarketingHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileNavId = useId();
  const megaMenuVariant = resolveMegaMenuVariant(appearance);
  const isDetached = appearance === "detached-transparent";
  const {
    openPanelId,
    openPanel,
    closeAll,
    scheduleOpen,
    scheduleClose,
    cancelTimers,
    onNavEnter,
    onNavLeave,
    onPanelEnter,
    onPanelLeave,
    isNavSurfaceActive,
  } = useDesktopMegaMenu();
  const headerCta = {
    ...primaryCta,
    icon: primaryCta.icon ?? "arrow-right",
  };

  useEffect(() => {
    if (!isDetached) {
      return;
    }

    const onScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isDetached]);

  const showDetachedSurface = isNavSurfaceActive || isScrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-30",
        isDetached
          ? cn(
              "af-marketing-header--detached-transparent",
              showDetachedSurface && "is-nav-surface-active",
            )
          : "border-b border-border/70 bg-background/90 backdrop-blur-[18px]",
        className,
      )}
    >
      <div className="af-marketing-header-shell">
        <Container
          size="marketing"
          className="af-product-header-frame af-marketing-header-container relative z-10"
        >
          <div className="af-product-header-bar af-marketing-header-bar">
            <ProductMarketingBrandLink siteName={siteName} href="/" />

            <DesktopMegaMenu
              variant={megaMenuVariant}
              groups={navGroups}
              openPanelId={openPanelId}
              onOpenPanel={openPanel}
              onCloseAll={() => closeAll()}
              onScheduleOpen={scheduleOpen}
              onScheduleClose={scheduleClose}
              onCancelTimers={cancelTimers}
              onNavEnter={isDetached ? onNavEnter : undefined}
              onNavLeave={isDetached ? onNavLeave : undefined}
              onPanelEnter={isDetached ? onPanelEnter : undefined}
              onPanelLeave={isDetached ? onPanelLeave : undefined}
            />

            <div className="af-marketing-header-actions">
              <button
                type="button"
                className="af-marketing-header-menu size-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface-muted"
                aria-expanded={menuOpen}
                aria-controls={mobileNavId}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span className="sr-only">
                  {menuOpen ? "Close menu" : "Open menu"}
                </span>
                <MenuIcon open={menuOpen} />
              </button>

              {signInHref ? (
                <Link href={signInHref} className="af-marketing-header-sign-in">
                  Sign in
                </Link>
              ) : null}

              <ProductMarketingCtaButton
                cta={headerCta}
                variant="primary"
                className="af-marketing-header-cta min-h-10 px-3.5 text-sm"
              />
            </div>
          </div>

          <MobileMegaNav
            groups={navGroups}
            mobileNavId={mobileNavId}
            menuOpen={menuOpen}
            onCloseMenu={() => setMenuOpen(false)}
            signInHref={signInHref}
          />
        </Container>

        {megaMenuVariant === "attached-full-bleed" ? (
          <DesktopMegaPanels
            groups={navGroups}
            openPanelId={openPanelId}
            onCancelTimers={cancelTimers}
            onScheduleClose={scheduleClose}
          />
        ) : null}
      </div>
    </header>
  );
}
