"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import navigationData from "../data/navbar.json";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const { main, more, cta } = navigationData;

  // Detect scroll to show shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (p) => pathname === p;

  const NavLink = ({ item, onClick }) => (
    <Link
      href={item.path}
      onClick={onClick}
      className={`block rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        isActive(item.path)
          ? "bg-primary text-primary-foreground"
          : "text-foreground hover:bg-muted hover:text-primary"
      }`}
    >
      {item.name}
    </Link>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-background/90 backdrop-blur-md transition-all ${
        scrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* -------- Logo -------- */}
          <Link href="/homepage" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-daffodil to-spring-green flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-white rounded-full" />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              Daffodil
            </span>
          </Link>

          {/* -------- Desktop Nav -------- */}
          <nav className="hidden lg:flex items-center gap-1">
            {main.map((item) => (
              <NavLink key={item.path} item={item} />
            ))}

            {/* Dropdown - "More" */}
            <div className="relative group bg-white z-10">
              <button
                className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-white rounded-lg transition-all"
                aria-haspopup="true"
              >
                More{" "}
                <ChevronDown
                  size={16}
                  className="transition-transform group-hover:rotate-180"
                />
              </button>

              <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-border bg-popover shadow-lg opacity-0 invisible translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  {more.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`block px-4 py-2 text-sm rounded-md transition-colors ${
                        isActive(item.path)
                          ? "text-primary font-medium bg-muted/50"
                          : "text-popover-foreground hover:bg-muted"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* -------- Desktop CTA -------- */}
          <div className="hidden md:flex items-center gap-3">
            {cta.map((btn, idx) => (
              <Link
                key={idx}
                href={btn.href || "#"}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-slate-500 hover:bg-blue-700 hover:text-white transition-colors"
              >
                {btn.label}
              </Link>
            ))}
          </div>

          {/* -------- Mobile Button -------- */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 rounded-lg hover:bg-muted transition-colors lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* -------- Mobile Menu -------- */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background animate-slide-down">
          <div className="px-4 py-4 space-y-2">
            {main.map((item) => (
              <NavLink
                key={item.path}
                item={item}
                onClick={() => setMobileOpen(false)}
              />
            ))}

            <div className="border-t border-border/50 mt-3 pt-3">
              <p className="px-4 mb-2 text-xs uppercase font-semibold tracking-wider text-muted-foreground">
                More
              </p>
              {more.map((item) => (
                <NavLink
                  key={item.path}
                  item={item}
                  onClick={() => setMobileOpen(false)}
                />
              ))}
            </div>

            <div className="border-t border-border/50 mt-4 pt-4 space-y-2">
              {cta.map((btn, idx) => (
                <Link
                  key={idx}
                  href={btn.href || "#"}
                  onClick={() => setMobileOpen(false)}
                  className="block w-full rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground text-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {btn.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
