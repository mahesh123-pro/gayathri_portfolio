"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { navigation, profile } from "@/data/profile";
export function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };
  const links = navigation.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={
        pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
          ? "page"
          : undefined
      }
      onClick={() => setOpen(false)}
    >
      {item.label}
    </Link>
  ));
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="monogram">
            ag<span>.</span>
          </span>
          <span>
            Adivi Gayathri<span className="brand-sub">DEVELOPER & TECH LEAD</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button theme-toggle"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle color theme"
          >
            <Moon size={18} className="moon-icon" />
            <Sun size={18} className="sun-icon" />
          </button>
          <Link href="/resume" className="button button-small header-resume">
            Resume <Download size={15} />
          </Link>
          <button
            ref={toggle}
            className="icon-button mobile-toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div
          ref={drawer}
          id="mobile-navigation"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
            if (event.key === "Tab") {
              const items = drawer.current?.querySelectorAll<HTMLElement>("a, button");
              if (!items?.length) return;
              const first = items[0],
                last = items[items.length - 1];
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
              }
            }
          }}
        >
          <button
            className="icon-button drawer-close"
            onClick={close}
            aria-label="Close navigation"
          >
            <X />
          </button>
          <nav aria-label="Mobile navigation">
            {links}
            <Link href="/resume" onClick={() => setOpen(false)}>
              Resume
            </Link>
          </nav>
          <a href={`mailto:${profile.email}`} className="drawer-email">
            {profile.email}
          </a>
        </div>
      )}
    </header>
  );
}
