"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import type {
  ProductMarketingNavGroup,
  ProductMarketingNavItem,
  ProductMarketingNavMegaMenuVariant,
} from "../sections/product-marketing/product-marketing.types";

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10l5 5 5-5" />
    </svg>
  );
}

function NavMegaItemContent({ item }: { item: ProductMarketingNavItem }) {
  return (
    <>
      <span className="af-marketing-nav-mega-item-title">
        {item.title}
        {item.comingSoon ? (
          <span className="af-marketing-nav-mega-badge">Coming soon</span>
        ) : null}
      </span>
      <span className="af-marketing-nav-mega-item-desc">{item.description}</span>
    </>
  );
}

function NavMegaItemRow({ item }: { item: ProductMarketingNavItem }) {
  if (item.comingSoon || !item.href) {
    return (
      <div className="af-marketing-nav-mega-item af-marketing-nav-mega-item--soon">
        <NavMegaItemContent item={item} />
      </div>
    );
  }

  return (
    <Link href={item.href} className="af-marketing-nav-mega-item">
      <NavMegaItemContent item={item} />
    </Link>
  );
}

type MegaMenuPanelProps = {
  group: ProductMarketingNavGroup;
  panelId: string;
  isOpen: boolean;
  onCancelTimers: () => void;
  onScheduleClose: (panelId: string) => void;
};

function MegaMenuPanel({
  group,
  panelId,
  isOpen,
  onCancelTimers,
  onScheduleClose,
}: MegaMenuPanelProps) {
  return (
    <div
      id={panelId}
      className={cn(
        "af-marketing-nav-mega-panel",
        `af-marketing-nav-mega-panel--${group.layout}`,
        isOpen && "is-open",
      )}
      onMouseEnter={onCancelTimers}
      onMouseLeave={() => onScheduleClose(panelId)}
    >
      <div className="af-marketing-nav-mega-inner">
        <h3 className="af-marketing-nav-mega-column-header">
          {group.columnHeader}
        </h3>
        {group.items.map((item) => (
          <NavMegaItemRow key={item.title} item={item} />
        ))}
        {group.footer ? (
          <div className="af-marketing-nav-mega-footer">
            <Link href={group.footer.href}>{group.footer.label}</Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}

type DesktopMegaMenuProps = {
  variant: ProductMarketingNavMegaMenuVariant;
  groups: readonly ProductMarketingNavGroup[];
  openPanelId: string | null;
  onOpenPanel: (panelId: string, trigger: HTMLButtonElement) => void;
  onCloseAll: () => void;
  onScheduleOpen: (panelId: string, trigger?: HTMLButtonElement) => void;
  onScheduleClose: (panelId: string) => void;
  onCancelTimers: () => void;
  onNavEnter: () => void;
  onNavLeave: () => void;
};

export function DesktopMegaMenu({
  variant,
  groups,
  openPanelId,
  onOpenPanel,
  onCloseAll,
  onScheduleOpen,
  onScheduleClose,
  onCancelTimers,
  onNavEnter,
  onNavLeave,
}: DesktopMegaMenuProps) {
  if (variant === "detached-popover") {
    return (
      <nav
        aria-label="Primary"
        className="af-marketing-header-nav-links"
        onMouseEnter={onNavEnter}
        onMouseLeave={onNavLeave}
      >
        {groups.map((group) => {
          const panelId = `nav-panel-${group.id}`;
          const isOpen = openPanelId === panelId;

          return (
            <span
              key={group.id}
              className="af-marketing-nav-mega-trigger-wrap"
              onMouseEnter={(event) => {
                const trigger = event.currentTarget.querySelector("button");
                if (trigger instanceof HTMLButtonElement) {
                  onScheduleOpen(panelId, trigger);
                }
              }}
              onMouseLeave={() => onScheduleClose(panelId)}
            >
              <button
                type="button"
                className="af-marketing-nav-mega-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onFocus={(event) => onScheduleOpen(panelId, event.currentTarget)}
                onClick={(event) => {
                  onCancelTimers();
                  if (isOpen) {
                    onCloseAll();
                  } else {
                    onOpenPanel(panelId, event.currentTarget);
                  }
                }}
              >
                {group.label}
                <ChevronIcon />
              </button>
              <MegaMenuPanel
                group={group}
                panelId={panelId}
                isOpen={isOpen}
                onCancelTimers={onCancelTimers}
                onScheduleClose={onScheduleClose}
              />
            </span>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Primary" className="af-marketing-header-nav-links">
      {groups.map((group) => {
        const panelId = `nav-panel-${group.id}`;
        const isOpen = openPanelId === panelId;

        return (
          <button
            key={group.id}
            type="button"
            className="af-marketing-nav-mega-trigger"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onMouseEnter={(event) =>
              onScheduleOpen(panelId, event.currentTarget)
            }
            onMouseLeave={() => onScheduleClose(panelId)}
            onFocus={(event) => onScheduleOpen(panelId, event.currentTarget)}
            onClick={(event) => {
              onCancelTimers();
              if (isOpen) {
                onCloseAll();
              } else {
                onOpenPanel(panelId, event.currentTarget);
              }
            }}
          >
            {group.label}
            <ChevronIcon />
          </button>
        );
      })}
    </nav>
  );
}

type DesktopMegaPanelsProps = {
  groups: readonly ProductMarketingNavGroup[];
  openPanelId: string | null;
  onCancelTimers: () => void;
  onScheduleClose: (panelId: string) => void;
};

/** Full-bleed panels for the attached mega-menu variant (default). */
export function DesktopMegaPanels({
  groups,
  openPanelId,
  onCancelTimers,
  onScheduleClose,
}: DesktopMegaPanelsProps) {
  return (
    <>
      {groups.map((group) => {
        const panelId = `nav-panel-${group.id}`;
        const isOpen = openPanelId === panelId;

        return (
          <MegaMenuPanel
            key={group.id}
            group={group}
            panelId={panelId}
            isOpen={isOpen}
            onCancelTimers={onCancelTimers}
            onScheduleClose={onScheduleClose}
          />
        );
      })}
    </>
  );
}

type MobileMegaNavProps = {
  groups: readonly ProductMarketingNavGroup[];
  mobileNavId: string;
  menuOpen: boolean;
  onCloseMenu: () => void;
  signInHref?: string;
  signInSlot?: ReactNode;
};

export function MobileMegaNav({
  groups,
  mobileNavId,
  menuOpen,
  onCloseMenu,
  signInHref,
  signInSlot,
}: MobileMegaNavProps) {
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);

  return (
    <nav
      id={mobileNavId}
      aria-label="Mobile primary"
      className={cn("af-marketing-mobile-nav", menuOpen && "is-open")}
    >
      {groups.map((group) => {
        const itemsId = `mobnav-${group.id}`;
        const isOpen = openGroupId === group.id;

        return (
          <div key={group.id} className="af-marketing-mobile-nav-group">
            <button
              type="button"
              className="af-marketing-mobile-nav-group-trigger"
              aria-expanded={isOpen}
              aria-controls={itemsId}
              onClick={() => setOpenGroupId(isOpen ? null : group.id)}
            >
              {group.label}
              <ChevronIcon />
            </button>
            <div
              id={itemsId}
              className={cn(
                "af-marketing-mobile-nav-group-items",
                isOpen && "is-open",
              )}
            >
              {group.items.map((item) =>
                item.comingSoon || !item.href ? (
                  <span
                    key={item.title}
                    className="af-marketing-nav-mega-item af-marketing-nav-mega-item--soon"
                  >
                    <NavMegaItemContent item={item} />
                  </span>
                ) : (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={onCloseMenu}
                  >
                    <NavMegaItemContent item={item} />
                  </Link>
                ),
              )}
            </div>
          </div>
        );
      })}
      <span className="af-marketing-mobile-nav-sep" aria-hidden="true" />
      {signInSlot ??
        (signInHref ? (
          <Link href={signInHref} onClick={onCloseMenu}>
            Sign in
          </Link>
        ) : null)}
    </nav>
  );
}

export function useDesktopMegaMenu() {
  const [openPanelId, setOpenPanelId] = useState<string | null>(null);
  const [navHovered, setNavHovered] = useState(false);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navLeaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openPanelIdRef = useRef<string | null>(null);
  const activeTriggerRef = useRef<HTMLButtonElement | null>(null);

  const cancelTimers = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeAll = useCallback(
    (refocusTrigger = false) => {
      cancelTimers();
      const trigger = refocusTrigger ? activeTriggerRef.current : null;
      openPanelIdRef.current = null;
      setOpenPanelId(null);
      trigger?.focus();
    },
    [cancelTimers],
  );

  const openPanel = useCallback(
    (panelId: string, trigger?: HTMLButtonElement) => {
      cancelTimers();
      if (trigger) {
        activeTriggerRef.current = trigger;
      }
      openPanelIdRef.current = panelId;
      setOpenPanelId(panelId);
    },
    [cancelTimers],
  );

  const scheduleOpen = useCallback(
    (panelId: string, trigger?: HTMLButtonElement) => {
      cancelTimers();
      if (trigger) {
        activeTriggerRef.current = trigger;
      }
      openTimerRef.current = setTimeout(() => {
        openPanel(panelId, trigger);
      }, 120);
    },
    [cancelTimers, openPanel],
  );

  const scheduleClose = useCallback(
    (panelId: string) => {
      cancelTimers();
      closeTimerRef.current = setTimeout(() => {
        const panel = document.getElementById(panelId);
        const wrap = panel?.closest(".af-marketing-nav-mega-trigger-wrap");
        if (panel?.matches(":hover") || wrap?.matches(":hover")) {
          return;
        }
        openPanelIdRef.current = null;
        setOpenPanelId(null);
      }, 250);
    },
    [cancelTimers],
  );

  const onNavEnter = useCallback(() => {
    if (navLeaveTimerRef.current) {
      clearTimeout(navLeaveTimerRef.current);
      navLeaveTimerRef.current = null;
    }
    setNavHovered(true);
  }, []);

  const onNavLeave = useCallback(() => {
    if (navLeaveTimerRef.current) {
      clearTimeout(navLeaveTimerRef.current);
    }
    navLeaveTimerRef.current = setTimeout(() => {
      if (!openPanelIdRef.current) {
        setNavHovered(false);
      }
    }, 120);
  }, []);

  const isNavSurfaceActive = navHovered || openPanelId !== null;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !openPanelIdRef.current) {
        return;
      }
      closeAll(true);
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      if (
        !target.closest(".af-marketing-nav-mega-trigger") &&
        !target.closest(".af-marketing-nav-mega-panel") &&
        !target.closest(".af-marketing-nav-mega-trigger-wrap")
      ) {
        closeAll();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, [closeAll]);

  return {
    openPanelId,
    openPanel,
    closeAll,
    scheduleOpen,
    scheduleClose,
    cancelTimers,
    onNavEnter,
    onNavLeave,
    isNavSurfaceActive,
  };
}
