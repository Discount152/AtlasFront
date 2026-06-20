"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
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

const DETACHED_PANEL_WIDTHS = {
  products: 480,
  solutions: 640,
  resources: 400,
} as const;

function useDetachedPopoverPosition(
  triggerRef: React.RefObject<HTMLButtonElement | null>,
  panelRef: React.RefObject<HTMLDivElement | null>,
  layout: ProductMarketingNavGroup["layout"],
) {
  const panelWidth = DETACHED_PANEL_WIDTHS[layout];

  useLayoutEffect(() => {
    const trigger = triggerRef.current;
    const panel = panelRef.current;
    if (!trigger || !panel) {
      return;
    }

    const positionPanel = () => {
      const wrap = panel.offsetParent;
      if (!(wrap instanceof HTMLElement)) {
        return;
      }

      const wrapRect = wrap.getBoundingClientRect();
      const triggerRect = trigger.getBoundingClientRect();
      const triggerCenter =
        triggerRect.left + triggerRect.width / 2 - wrapRect.left;
      const viewportPad = 16;
      const effectivePanelWidth = Math.min(
        panelWidth,
        window.innerWidth - viewportPad * 2,
      );
      const half = effectivePanelWidth / 2;
      let panelCenter = triggerCenter;
      const absLeft = wrapRect.left + panelCenter - half;
      const absRight = wrapRect.left + panelCenter + half;

      if (absLeft < viewportPad) {
        panelCenter += viewportPad - absLeft;
      } else if (absRight > window.innerWidth - viewportPad) {
        panelCenter -= absRight - (window.innerWidth - viewportPad);
      }

      const panelLeft = panelCenter - half;
      const pointerLeft = triggerCenter - panelLeft;
      const clampedPointerLeft = Math.max(
        16,
        Math.min(effectivePanelWidth - 16, pointerLeft),
      );

      panel.style.setProperty("--nav-popover-left", `${panelCenter}px`);
      panel.style.setProperty(
        "--nav-popover-pointer-left",
        `${clampedPointerLeft}px`,
      );
    };

    positionPanel();
    window.addEventListener("resize", positionPanel);
    window.addEventListener("scroll", positionPanel, { passive: true });
    return () => {
      window.removeEventListener("resize", positionPanel);
      window.removeEventListener("scroll", positionPanel);
    };
  }, [layout, panelWidth, triggerRef, panelRef]);
}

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
  onPanelEnter?: () => void;
  onPanelLeave?: () => void;
  panelRef?: React.RefObject<HTMLDivElement | null>;
  variant?: ProductMarketingNavMegaMenuVariant;
};

function MegaMenuPanel({
  group,
  panelId,
  isOpen,
  onCancelTimers,
  onScheduleClose,
  onPanelEnter,
  onPanelLeave,
  panelRef,
  variant = "attached-full-bleed",
}: MegaMenuPanelProps) {
  const useSolutionsGrid =
    variant === "detached-popover" && group.layout === "solutions";

  return (
    <div
      ref={panelRef}
      id={panelId}
      className={cn(
        "af-marketing-nav-mega-panel",
        `af-marketing-nav-mega-panel--${group.layout}`,
        isOpen && "is-open",
      )}
      onMouseEnter={() => {
        onCancelTimers();
        onPanelEnter?.();
      }}
      onMouseLeave={() => {
        onPanelLeave?.();
        onScheduleClose(panelId);
      }}
    >
      <div className="af-marketing-nav-mega-inner">
        <h3 className="af-marketing-nav-mega-column-header">
          {group.columnHeader}
        </h3>
        {useSolutionsGrid ? (
          <div className="af-marketing-nav-mega-grid">
            {group.items.map((item) => (
              <NavMegaItemRow key={item.title} item={item} />
            ))}
          </div>
        ) : (
          group.items.map((item) => (
            <NavMegaItemRow key={item.title} item={item} />
          ))
        )}
        {group.footer ? (
          <div className="af-marketing-nav-mega-footer">
            <Link href={group.footer.href}>{group.footer.label}</Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}

type DetachedTriggerGroupProps = {
  group: ProductMarketingNavGroup;
  panelId: string;
  isOpen: boolean;
  onOpenPanel: (panelId: string, trigger: HTMLButtonElement) => void;
  onCloseAll: () => void;
  onScheduleOpen: (panelId: string, trigger?: HTMLButtonElement) => void;
  onScheduleClose: (panelId: string) => void;
  onCancelTimers: () => void;
  onPanelEnter?: () => void;
  onPanelLeave?: () => void;
};

function DetachedTriggerGroup({
  group,
  panelId,
  isOpen,
  onOpenPanel,
  onCloseAll,
  onScheduleOpen,
  onScheduleClose,
  onCancelTimers,
  onPanelEnter,
  onPanelLeave,
}: DetachedTriggerGroupProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useDetachedPopoverPosition(triggerRef, panelRef, group.layout);

  return (
    <span className="af-marketing-nav-mega-trigger-wrap">
      <button
        ref={triggerRef}
        type="button"
        className="af-marketing-nav-mega-trigger"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onMouseEnter={() => {
          if (triggerRef.current) {
            onScheduleOpen(panelId, triggerRef.current);
          }
        }}
        onMouseLeave={() => onScheduleClose(panelId)}
        onFocus={() => {
          if (triggerRef.current) {
            onScheduleOpen(panelId, triggerRef.current);
          }
        }}
        onClick={() => {
          onCancelTimers();
          if (isOpen) {
            onCloseAll();
          } else if (triggerRef.current) {
            onOpenPanel(panelId, triggerRef.current);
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
        onPanelEnter={onPanelEnter}
        onPanelLeave={onPanelLeave}
        panelRef={panelRef}
        variant="detached-popover"
      />
    </span>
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
  onNavEnter?: () => void;
  onNavLeave?: () => void;
  onPanelEnter?: () => void;
  onPanelLeave?: () => void;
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
  onPanelEnter,
  onPanelLeave,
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
            <DetachedTriggerGroup
              key={group.id}
              group={group}
              panelId={panelId}
              isOpen={isOpen}
              onOpenPanel={onOpenPanel}
              onCloseAll={onCloseAll}
              onScheduleOpen={onScheduleOpen}
              onScheduleClose={onScheduleClose}
              onCancelTimers={onCancelTimers}
              onPanelEnter={onPanelEnter}
              onPanelLeave={onPanelLeave}
            />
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
  const panelHoveredRef = useRef(false);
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

  const clearNavHoverUnlessOverNav = useCallback(() => {
    const navLinks = document.querySelector(
      ".af-marketing-header--detached-transparent .af-marketing-header-nav-links",
    );
    if (navLinks?.matches(":hover")) {
      return;
    }
    const hoveredPanel = document.querySelector(
      ".af-marketing-header--detached-transparent .af-marketing-nav-mega-panel.is-open:hover",
    );
    if (hoveredPanel) {
      return;
    }
    panelHoveredRef.current = false;
    setNavHovered(false);
  }, []);

  const closeAll = useCallback(
    (refocusTrigger = false) => {
      cancelTimers();
      const trigger = refocusTrigger ? activeTriggerRef.current : null;
      openPanelIdRef.current = null;
      setOpenPanelId(null);
      clearNavHoverUnlessOverNav();
      trigger?.focus();
    },
    [cancelTimers, clearNavHoverUnlessOverNav],
  );

  const openPanel = useCallback(
    (panelId: string, trigger?: HTMLButtonElement) => {
      cancelTimers();
      if (trigger) {
        activeTriggerRef.current = trigger;
      }
      openPanelIdRef.current = panelId;
      setOpenPanelId(panelId);
      setNavHovered(true);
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
        clearNavHoverUnlessOverNav();
      }, 250);
    },
    [cancelTimers, clearNavHoverUnlessOverNav],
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
        clearNavHoverUnlessOverNav();
      }
    }, 120);
  }, [clearNavHoverUnlessOverNav]);

  const onPanelEnter = useCallback(() => {
    if (navLeaveTimerRef.current) {
      clearTimeout(navLeaveTimerRef.current);
      navLeaveTimerRef.current = null;
    }
    panelHoveredRef.current = true;
    setNavHovered(true);
  }, []);

  const onPanelLeave = useCallback(() => {
    panelHoveredRef.current = false;
    onNavLeave();
  }, [onNavLeave]);

  const isNavSurfaceActive = navHovered;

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
    onPanelEnter,
    onPanelLeave,
    isNavSurfaceActive,
  };
}
