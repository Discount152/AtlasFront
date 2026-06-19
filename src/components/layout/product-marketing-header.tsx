"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Container } from "./container";
import { cn } from "../../lib/cn";
import {
  DesktopMegaPanels,
  DesktopMegaTriggers,
  MobileMegaNav,
  useDesktopMegaMenu,
} from "./product-marketing-nav-mega-menu";
import { ProductMarketingCtaButton } from "../sections/product-marketing/product-marketing-cta-button";
import type {
  ProductMarketingCta,
  ProductMarketingNavGroup,
} from "../sections/product-marketing/product-marketing.types";

export type ProductMarketingHeaderProps = {
  siteName: string;
  navGroups: readonly ProductMarketingNavGroup[];
  primaryCta: ProductMarketingCta;
  signInHref?: string;
  className?: string;
};

function BrandMark() {
  return (
    <span
      className="relative size-[34px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-marketing-accent to-[oklch(58%_0.13_235)] shadow-[0_10px_28px_rgba(33,143,112,0.22)]"
      aria-hidden="true"
    >
      <span className="absolute left-2 top-[10px] h-1 w-[17px] rounded-full bg-white/85" />
      <span className="absolute bottom-[7px] right-[7px] size-[10px] rounded-full bg-white/85" />
    </span>
  );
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
  className,
}: ProductMarketingHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileNavId = useId();
  const {
    openPanelId,
    openPanel,
    closeAll,
    scheduleOpen,
    scheduleClose,
    cancelTimers,
  } = useDesktopMegaMenu();
  const headerCta = {
    ...primaryCta,
    icon: primaryCta.icon ?? "arrow-right",
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-[18px]",
        className,
      )}
    >
      <div className="af-marketing-header-shell">
        <Container
          size="marketing"
          className="af-marketing-header-container relative z-10 py-3"
        >
          <div className="af-marketing-header-bar">
            <Link
              href="/"
              className="af-marketing-header-brand inline-flex shrink-0 items-center gap-[11px] text-lg font-semibold tracking-[-0.01em] text-foreground"
              aria-label={`${siteName} homepage`}
            >
              <BrandMark />
              <span>{siteName}</span>
            </Link>

            <DesktopMegaTriggers
              groups={navGroups}
              openPanelId={openPanelId}
              onOpenPanel={openPanel}
              onCloseAll={() => closeAll()}
              onScheduleOpen={scheduleOpen}
              onScheduleClose={scheduleClose}
              onCancelTimers={cancelTimers}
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

        <DesktopMegaPanels
          groups={navGroups}
          openPanelId={openPanelId}
          onCancelTimers={cancelTimers}
          onScheduleClose={scheduleClose}
        />
      </div>
    </header>
  );
}
