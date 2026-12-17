"use client";

import { useEffect, useRef, useState } from "react";

const desktopLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#selected-work" },
];

const moreLinks = [
  { label: "Beyond the Code", href: "#beyond-the-code" },
  { label: "Contact", href: "#contact" },
];

const mobileLinks = [...desktopLinks, ...moreLinks];

export function SiteHeader() {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );
    const visibleSections = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = `#${entry.target.id}`;
          if (entry.isIntersecting) {
            visibleSections.set(id, entry.intersectionRatio);
          } else {
            visibleSections.delete(id);
          }
        }

        const mostVisibleSection = Array.from(visibleSections.entries()).sort(
          (a, b) => b[1] - a[1],
        )[0];
        setActiveSection(mostVisibleSection?.[0] ?? null);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!moreOpen && !mobileOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      if (moreOpen) {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }

      if (mobileOpen) {
        setMobileOpen(false);
        mobileButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen, mobileOpen]);

  function closeMenus() {
    setMoreOpen(false);
    setMobileOpen(false);
  }

  return (
    <header className="site-header" ref={headerRef}>
      <a className="site-identity" href="#home" aria-label="NR. home">
        <span className="site-wordmark">NR.</span>
        <span className="site-role">/ Software Engineer</span>
      </a>

      <nav className="desktop-navigation" aria-label="Main navigation">
        {desktopLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-current={activeSection === item.href ? "location" : undefined}
          >
            {item.label}
          </a>
        ))}

        <div className="more-navigation">
          <button
            className="more-navigation-trigger"
            type="button"
            aria-expanded={moreOpen}
            aria-current={moreLinks.some((item) => item.href === activeSection) ? "location" : undefined}
            aria-controls="more-navigation-panel"
            ref={moreButtonRef}
            onClick={() => {
              setMoreOpen((open) => !open);
              setMobileOpen(false);
            }}
          >
            More
            <span className="more-navigation-chevron" aria-hidden="true" />
          </button>
          <div
            className="navigation-panel"
            id="more-navigation-panel"
            hidden={!moreOpen}
          >
            {moreLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={activeSection === item.href ? "location" : undefined}
                onClick={closeMenus}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="mobile-navigation">
        <button
          className="mobile-navigation-trigger"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-panel"
          ref={mobileButtonRef}
          onClick={() => {
            setMobileOpen((open) => !open);
            setMoreOpen(false);
          }}
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
        <nav
          className="navigation-panel"
          id="mobile-navigation-panel"
          aria-label="Mobile navigation"
          hidden={!mobileOpen}
        >
          {mobileLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={activeSection === item.href ? "location" : undefined}
              onClick={closeMenus}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
