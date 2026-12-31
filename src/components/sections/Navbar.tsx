"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { loadGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function Navbar() {
  const { navigation, profile } = portfolioData;
  const [activeId, setActiveId] = useState<string | null>(null);
  const navListRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pendingSectionRef = useRef<string | null>(null);
  const hasPlacedIndicatorRef = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const prefetch = window.setTimeout(() => {
      void loadGsap();
    }, 1200);
    return () => window.clearTimeout(prefetch);
  }, []);

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollPosition = () => {
      if (window.scrollY < 80) {
        setActiveId(null);
        return;
      }
      const scrolledBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (scrolledBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      }
    };

    window.addEventListener("scroll", handleScrollPosition, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollPosition);
    };
  }, [navigation]);

  useEffect(() => {
    const updateIndicator = () => {
      const indicatorEl = indicatorRef.current;
      if (!indicatorEl) return;
      const activeEl = activeId ? linkRefs.current[activeId] : null;
      const listEl = navListRef.current;
      if (!activeEl || !listEl) {
        indicatorEl.style.opacity = "0";
        return;
      }

      const listRect = listEl.getBoundingClientRect();
      const linkRect = activeEl.getBoundingClientRect();
      const x = linkRect.left - listRect.left;
      const width = linkRect.width;

      if (reducedMotion || !hasPlacedIndicatorRef.current) {
        indicatorEl.style.transform = `translate3d(${x}px, 0, 0)`;
        indicatorEl.style.width = `${width}px`;
        indicatorEl.style.opacity = "1";
        hasPlacedIndicatorRef.current = true;
        return;
      }

      void loadGsap().then(({ gsap }) => {
        if (!indicatorRef.current) return;
        gsap.to(indicatorEl, {
          x,
          width,
          opacity: 1,
          duration: 0.28,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeId, reducedMotion]);

  // Light-dismiss fallback for browsers without <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };

    dialog.addEventListener("click", handleBackdropClick);
    return () => dialog.removeEventListener("click", handleBackdropClick);
  }, []);

  // Anchor scroll is ignored while a modal dialog is still in the top layer; defer past close + focus restore.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      const id = pendingSectionRef.current;
      pendingSectionRef.current = null;
      if (!id) return;
      // Chrome cancels a smooth scroll started earlier while it finishes dialog close + focus restore.
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }, 50);
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [reducedMotion]);

  const openMenu = () => {
    dialogRef.current?.showModal();
  };

  const closeMenu = () => {
    dialogRef.current?.close();
  };

  const handleMenuNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    setActiveId(id);
    pendingSectionRef.current = id;
    window.history.pushState(null, "", `#${id}`);
    closeMenu();
  };

  return (
    <header className="glass-nav sticky top-0 z-40 border-b border-[var(--line)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a
          href="#top"
          className="pressable inline-flex min-h-[44px] items-center gap-2.5 text-[var(--fg)] no-underline"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-strong)] font-display text-sm font-bold tracking-tight text-[var(--accent-ink)]">
            {profile.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <div className="relative">
            <ul ref={navListRef} className="flex items-center gap-1" role="list">
              {navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      ref={(node) => {
                        linkRefs.current[item.id] = node;
                      }}
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => setActiveId(item.id)}
                      className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 text-[15px] font-medium transition-colors ${
                        isActive
                          ? "nav-link-active text-[var(--fg)]"
                          : "text-[var(--muted)] hover:text-[var(--fg)]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--status)] opacity-0"
            />
          </div>

          <a
            href={profile.cvPath}
            download={profile.cvFilename}
            className="btn-ghost pressable inline-flex min-h-[44px] items-center px-4 text-sm font-semibold"
          >
            Download CV
          </a>
        </nav>

        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-controls="mobile-nav-drawer"
          className="btn-ghost pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-sm font-semibold lg:hidden"
        >
          <span className="visually-hidden">Open navigation menu</span>
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <line x1="2" y1="5" x2="18" y2="5" />
            <line x1="2" y1="10" x2="18" y2="10" />
            <line x1="2" y1="15" x2="18" y2="15" />
          </svg>
        </button>
      </div>

      <dialog
        id="mobile-nav-drawer"
        ref={dialogRef}
        aria-labelledby="mobile-nav-title"
        {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
        className="nav-drawer"
      >
        <div className="flex min-h-full flex-col p-6">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
            <h2 id="mobile-nav-title" className="font-display text-lg font-semibold">
              Navigation
            </h2>
            <button
              type="button"
              onClick={closeMenu}
              className="btn-ghost pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center"
            >
              <span className="visually-hidden">Close navigation menu</span>
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <line x1="3" y1="3" x2="15" y2="15" />
                <line x1="15" y1="3" x2="3" y2="15" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-6 flex-1">
            <ul className="space-y-1.5" role="list">
              {navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => handleMenuNavigate(event, item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-lg font-medium transition-colors ${
                        isActive
                          ? "nav-link-active text-[var(--accent)]"
                          : "text-[var(--fg)] hover:bg-[var(--soft-bg)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[var(--status)]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-8 border-t border-[var(--line)] pt-6">
            <a
              href={profile.cvPath}
              download={profile.cvFilename}
              onClick={closeMenu}
              className="btn-primary pressable flex min-h-[48px] w-full items-center justify-center px-4 font-semibold"
            >
              Download CV
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
