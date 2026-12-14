"use client";

import Logo from "./Logo";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Accommodation", href: "#accommodation" },
  { label: "Contact us", href: "#contact" },
  { label: "About us", href: "#about" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !container.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setIsOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={container}
      className="relative z-40"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setIsOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="h-20 border-b border-gray-100">
        <header className="mx-auto flex max-w-7xl items-center justify-center px-6 py-4 md:pt-7 md:pb-[27px]">
          <div className="flex w-full items-center justify-between gap-x-6">
            <Link
              onClick={() => setIsOpen(false)}
              href="#home"
              aria-label="Green Leaf Studio Apartments home"
              className="flex h-5 w-[250px] min-w-0 items-center max-[345px]:w-[calc(100vw-7.5rem)] lg:h-6 lg:w-[300px]"
            >
              <Logo />
            </Link>
            <nav aria-label="Main navigation" className="hidden md:block">
              <ul className="flex gap-x-6 text-base font-medium lg:gap-x-12">
                {links
                  .filter(({ href }) => href !== "#home")
                  .map(({ label, href }) => (
                    <li key={href}>
                      <Link className="site-link" href={href}>
                        {label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
            <button
              ref={toggle}
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-controls="mobile-nav"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((open) => !open)}
              className="rounded-full p-2.5 text-gray-600 active:text-primary-700 md:hidden"
            >
              <svg
                viewBox="0 0 28 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
                className="menu-icon size-7"
              >
                <path d="M4 14h20" />
                <path d="M4 14h20" />
              </svg>
            </button>
          </div>
        </header>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        inert={!isOpen}
        className={`absolute inset-x-0 top-full bg-white shadow-sm transition-[opacity,translate,visibility] duration-160 ease-out md:hidden ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {links.map(({ label, href }) => (
          <Link
            onClick={() => setIsOpen(false)}
            key={href}
            href={href}
            className="site-link block border-b border-gray-100 px-6 py-4 text-sm font-medium focus-visible:-outline-offset-4"
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
