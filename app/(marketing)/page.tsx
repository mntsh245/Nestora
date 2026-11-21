import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { AuroraMesh } from "@/components/landing/aurora-mesh";
import { TypewriterRotator } from "@/components/landing/typewriter-rotator";
import { FloatingHeroCards } from "@/components/landing/floating-hero-cards";
import { StatsStrip } from "@/components/landing/stats-strip";
import { MarqueeStrip } from "@/components/landing/marquee-strip";
import { InteractiveFeatures } from "@/components/landing/interactive-features";
import { MarketplaceTeaser } from "@/components/landing/marketplace-teaser";
import { VerifiedBadgeSection } from "@/components/landing/verified-badge-section";
import { TestimonialsSection } from "@/components/landing/testimonials";
import { FinalCtaFooter } from "@/components/landing/final-cta-footer";

export default function LandingPage() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* 1. Hero Section with Aurora Mesh */}
      <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <AuroraMesh />

        {/* Verified College Students Trust Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold verified-gold-badge mb-8 animate-fade-in">
          <ShieldCheck className="w-4 h-4 text-gold-champagne" />
          <span className="text-gold-champagne font-bold tracking-wide">
            Verified College Students Only
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold-champagne animate-ping" />
        </div>

        {/* Main Headline */}
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-foreground max-w-4xl leading-[1.1] mb-6">
          Your Student World,{" "}
          <span className="bg-gradient-to-r from-primary via-violet-600 to-lavender-accent bg-clip-text text-transparent">
            Connected.
          </span>
        </h1>

        {/* Typing Word Rotator Subtitle */}
        <div className="text-lg sm:text-2xl font-heading font-bold text-foreground-secondary mb-6 flex flex-wrap items-center justify-center gap-2">
          <span>Unifying</span>
          <TypewriterRotator />
        </div>

        {/* Sub-tagline */}
        <p className="text-base sm:text-lg text-foreground-secondary max-w-2xl leading-relaxed mb-10">
          Academics. Communities. Opportunities. Marketplace. All together in one mobile-first, domain-verified campus platform.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            href="/signup"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <span>Join NESTORA</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/login"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold text-foreground bg-surface hover:bg-surface-subtle border border-surface-border shadow-sm hover:shadow transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-violet-accent" />
            <span>Explore Demo</span>
          </Link>
        </div>

        {/* 2. Floating 3D Tilt Cards */}
        <FloatingHeroCards />
      </section>

      {/* 3. Animated Stats Strip with count-up */}
      <StatsStrip />

      {/* 4. Marquee Pill Row with "Soon" on Marketplace */}
      <MarqueeStrip />

      {/* 5. Feature Sections with Interactive Previews */}
      <InteractiveFeatures />

      {/* 6. Marketplace Teaser Card ("Coming Soon" + Waitlist Email Capture) */}
      <MarketplaceTeaser />

      {/* 7. Champagne-Gold Verified College Trust Section */}
      <VerifiedBadgeSection />

      {/* 8. Testimonials / Student Stories Carousel */}
      <TestimonialsSection />

      {/* 9. Final CTA & Footer */}
      <FinalCtaFooter />
    </div>
  );
}

