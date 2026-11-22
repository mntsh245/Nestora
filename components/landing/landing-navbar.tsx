"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Layers, ArrowRight, Menu, X, Sparkles } from "lucide-react";
import { SoundToggle } from "@/components/sound/sound-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function LandingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-surface/80 backdrop-blur-md border-b border-surface-border shadow-sm py-3"
        : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary via-violet-600 to-lavender-accent flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-xl tracking-tight bg-gradient-to-r from-primary via-violet-600 to-primary bg-clip-text text-transparent">
              NESTORA
            </span>
            <span className="text-[10px] text-foreground-secondary -mt-1 font-medium hidden sm:inline">
              Your Student World, Connected.
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground-secondary">
          <a href="#features" className="hover:text-primary transition-colors">
            Features
          </a>
          <a href="#resources" className="hover:text-primary transition-colors">
            Writing Services
          </a>
          <a href="#resources" className="hover:text-primary transition-colors">
            Resource Library
          </a>
          <a href="#hackathons" className="hover:text-primary transition-colors">
            Hackathons
          </a>
          <a href="#marketplace" className="hover:text-primary transition-colors flex items-center gap-1.5">
            Marketplace
            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-violet-accent/15 text-violet-accent border border-violet-accent/25">
              Soon
            </span>
          </a>
          <a href="#verification" className="hover:text-primary transition-colors flex items-center gap-1 text-gold-champagne">
            <Sparkles className="w-3.5 h-3.5" />
            Verified
          </a>
        </nav>

        {/* Right CTA & Controls */}
        <div className="flex items-center gap-3">
          <SoundToggle />
          <ThemeToggle />

          <Link
            href="/login"
            className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-foreground-secondary hover:text-foreground hover:bg-surface-subtle rounded-full transition-colors"
          >
            Sign In
          </Link>

          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-full shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <span>Join NESTORA</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-3 pb-6 border-b border-surface-border bg-surface/95 backdrop-blur-xl space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-2 text-sm font-medium">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-foreground-secondary hover:bg-surface-subtle"
            >
              Features
            </a>
            <a
              href="#resources"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-foreground-secondary hover:bg-surface-subtle"
            >
              Resource Library
            </a>
            <a
              href="#hackathons"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-foreground-secondary hover:bg-surface-subtle"
            >
              Hackathons
            </a>
            <a
              href="#marketplace"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-foreground-secondary hover:bg-surface-subtle flex items-center justify-between"
            >
              <span>Marketplace</span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-violet-accent/15 text-violet-accent">
                Soon
              </span>
            </a>
            <a
              href="#verification"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-gold-champagne hover:bg-surface-subtle flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              Verified College Shield
            </a>
          </nav>
          <div className="pt-2 border-t border-surface-border flex items-center gap-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2 text-center text-sm font-medium rounded-xl border border-surface-border hover:bg-surface-subtle"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2 text-center text-sm font-semibold rounded-xl bg-primary text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

