"use client";

import React, { useState } from "react";
import {
  Bot,
  Zap,
  Sliders,
  TrendingUp,
  Activity,
  Menu,
  X,
  Workflow,
} from "lucide-react";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Inline portable utility
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ---------------------------------------------------------------------------
// Type Definitions
// ---------------------------------------------------------------------------

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavActionItem {
  label: string;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
}

export interface NavigationProps {
  logo?: {
    text: string;
    href?: string;
  };
  links?: NavLinkItem[];
  actions?: NavActionItem[];
}

export interface WorkflowNodeItem {
  id: string;
  title: string;
  iconName: "automation" | "scalability" | "flexibility" | "realtime";
  metric: string;
  description: string;
}

export interface LogoItem {
  name: string;
  symbol: React.ReactNode;
}

export interface HeroActionProps {
  label: string;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  target?: string;
  rel?: string;
}

export interface AiSaasHeroProps {
  className?: string;
  navigation?: NavigationProps | null;
  badge?: {
    text: string;
    href?: string;
  } | null;
  headline?: {
    line1?: string;
    line2?: string;
    highlight: string;
  };
  subheadline?: string;
  primaryAction?: HeroActionProps;
  secondaryAction?: HeroActionProps;
  workflow?: {
    nodes?: WorkflowNodeItem[];
  };
  socialProof?: {
    kicker?: string;
    logos?: LogoItem[];
  };
  customVisual?: React.ReactNode;
}

// ---------------------------------------------------------------------------
// Iconic 5-Pixel "X" Crosshair Accent (Directly from ai-saas-hero reference)
// ---------------------------------------------------------------------------

export function PixelCrosshair({
  className,
  size = 18,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-primary flex-shrink-0 select-none", className)}
      aria-hidden="true"
    >
      {/* Top row */}
      <rect x="1" y="1" width="4.5" height="4.5" rx="0.5" />
      <rect x="12.5" y="1" width="4.5" height="4.5" rx="0.5" />
      {/* Center pixel */}
      <rect x="6.75" y="6.75" width="4.5" height="4.5" rx="0.5" />
      {/* Bottom row */}
      <rect x="1" y="12.5" width="4.5" height="4.5" rx="0.5" />
      <rect x="12.5" y="12.5" width="4.5" height="4.5" rx="0.5" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Default Brand Logos (Authentic Scalable Vector Geometry)
// ---------------------------------------------------------------------------

export const DEFAULT_LOGOS: LogoItem[] = [
  {
    name: "Galileo",
    symbol: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M12 3A9 9 0 0 1 12 21A5.5 5.5 0 0 0 12 3Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Hourglass",
    symbol: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 2H18V6L14 10V14L18 18V22H6V18L10 14V10L6 6V2Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Sisyphus",
    symbol: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Interlock",
    symbol: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M8 6A6 6 0 1 0 18.5 14L16.2 12.3A3.5 3.5 0 1 1 8 6Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle cx="15.5" cy="15.5" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    name: "CloudWatch",
    symbol: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M6 18A5 5 0 0 1 6.5 8.1A6 6 0 0 1 17.5 7.5A4.5 4.5 0 0 1 18 18H6Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "scale",
    symbol: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="13" width="7" height="8" rx="1.5" fill="currentColor" />
        <rect x="13" y="3" width="7" height="18" rx="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "ramp",
    symbol: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 19H19L19 14L9 14L19 5L16 5L4 16V19Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "BOOM",
    symbol: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3" fill="currentColor" />
        <path
          d="M12 2V6M12 18V22M2 12H6M18 12H22M4.9 4.9L7.8 7.8M16.2 16.2L19.1 19.1M4.9 19.1L7.8 16.2M16.2 7.8L19.1 4.9"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

// ---------------------------------------------------------------------------
// Default Workflow Nodes
// ---------------------------------------------------------------------------

export const DEFAULT_WORKFLOW_NODES: WorkflowNodeItem[] = [
  {
    id: "information",
    title: "01 Information",
    iconName: "automation",
    metric: "Daily business context",
    description: "Brings customers, projects, finances, and team activity together.",
  },
  {
    id: "growth",
    title: "04 Growth",
    iconName: "scalability",
    metric: "Run on Autopilot",
    description: "Helps founders and lean teams focus on growing the business.",
  },
  {
    id: "action",
    title: "03 Action",
    iconName: "flexibility",
    metric: "Guided workflows",
    description: "Turns clarity into coordinated tasks without constant manual chasing.",
  },
  {
    id: "intelligence",
    title: "02 Intelligence",
    iconName: "realtime",
    metric: "Living Understanding",
    description: "Understands how your business works beyond static reports.",
  },
];

// Helper to render node icons
function renderNodeIcon(name: WorkflowNodeItem["iconName"]) {
  switch (name) {
    case "automation":
      return <Bot className="h-3.5 w-3.5 text-primary" />;
    case "scalability":
      return <TrendingUp className="h-3.5 w-3.5 text-primary" />;
    case "flexibility":
      return <Sliders className="h-3.5 w-3.5 text-primary" />;
    case "realtime":
      return <Activity className="h-3.5 w-3.5 text-primary" />;
    default:
      return <Zap className="h-3.5 w-3.5 text-primary" />;
  }
}

// ---------------------------------------------------------------------------
// Main Component: AiSaasHero
// ---------------------------------------------------------------------------

export default function AiSaasHero({
  className,
  navigation = {
    logo: { text: "Meta-Morphosys" },
    links: [
      { label: "Information", href: "#information" },
      { label: "Intelligence", href: "#intelligence" },
      { label: "Action", href: "#action" },
      { label: "Growth", href: "#growth" },
    ],
    actions: [
      { label: "Request Demo", variant: "primary", href: "/#contact" },
    ],
  },
  badge = {
    text: "The AI-Powered Business Operating Platform",
    href: "#",
  },
  headline = {
    line1: "Meta-Morphosys:",
    line2: "run your business",
    highlight: "on Autopilot.",
  },
  subheadline = "Your business should not depend on you managing every single activity manually.",
  primaryAction = {
    label: "Try for free",
    href: "#",
  },
  secondaryAction = {
    label: "Book a demo",
    href: "#",
  },
  workflow = {
    nodes: DEFAULT_WORKFLOW_NODES,
  },
  socialProof = {
    kicker: "GROWTH FOR THE NEXT GENERATION",
    logos: DEFAULT_LOGOS,
  },
  customVisual,
}: AiSaasHeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNodeId, setActiveNodeId] = useState<string>(
    workflow.nodes?.[0]?.id ?? "automation"
  );
  const nodes = workflow.nodes ?? DEFAULT_WORKFLOW_NODES;
  const activeNode = nodes.find((node) => node.id === activeNodeId) ?? nodes[0];

  return (
    <section
      className={cn(
        "relative w-full overflow-x-clip bg-background text-foreground transition-colors duration-200",
        className
      )}
      aria-label="Metamorphosys AI Operating Platform Hero"
    >
      {/* Background Architectural Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] dark:opacity-[0.18]"
        aria-hidden="true"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="hero-grid-pattern"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-border/70"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid-pattern)" />
        </svg>
      </div>

      {/* Subtle radial spotlight glow behind hero */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[480px] w-full max-w-3xl -translate-x-1/2 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />

      {/* Architectural Corner Pixel Viewfinders */}
      <div className="pointer-events-none absolute left-8 top-6 hidden lg:block opacity-35">
        <PixelCrosshair size={14} className="text-muted-foreground" />
      </div>
      <div className="pointer-events-none absolute right-8 top-6 hidden lg:block opacity-35">
        <PixelCrosshair size={14} className="text-muted-foreground" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================================================================= */}
        {/* OPTIONAL NAVIGATION BAR (omitted when navigation === null)        */}
        {/* ================================================================= */}
        {navigation && (
          <header className="relative flex h-20 items-center justify-between border-b border-border/40">
            <a
              href={navigation.logo?.href ?? "/"}
              className="text-xl sm:text-2xl font-bold tracking-tight text-foreground hover:opacity-90 transition-opacity duration-200"
            >
              {navigation.logo?.text ?? "Metamorphosys"}
            </a>

            <nav
              className="hidden md:flex items-center gap-7 lg:gap-9"
              aria-label="Platform Navigation"
            >
              {navigation.links?.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs lg:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              {navigation.actions?.map((action) => {
                if (action.variant === "primary") {
                  return (
                    <a
                      key={action.label}
                      href={action.href ?? "#"}
                      onClick={action.onClick}
                      className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors duration-200"
                    >
                      {action.label}
                    </a>
                  );
                }
                return (
                  <a
                    key={action.label}
                    href={action.href ?? "#"}
                    onClick={action.onClick}
                    className="inline-flex h-10 items-center justify-center rounded-lg px-3.5 text-xs font-medium text-foreground hover:bg-muted transition-colors duration-200"
                  >
                    {action.label}
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground hover:bg-muted transition-colors duration-200"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            {mobileMenuOpen && (
              <div className="absolute left-0 top-full z-50 w-full rounded-xl border border-border bg-card p-6 shadow-xl md:hidden mt-2">
                <nav className="flex flex-col gap-4">
                  {navigation.links?.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="pt-4 border-t border-border flex flex-col gap-2.5">
                    {navigation.actions?.map((action) => (
                      <a
                        key={action.label}
                        href={action.href ?? "#"}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          action.onClick?.();
                        }}
                        className={cn(
                          "inline-flex h-10 items-center justify-center rounded-lg text-sm font-medium transition-colors duration-200",
                          action.variant === "primary"
                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                            : "border border-border text-foreground hover:bg-muted"
                        )}
                      >
                        {action.label}
                      </a>
                    ))}
                  </div>
                </nav>
              </div>
            )}
          </header>
        )}

        {/* ================================================================= */}
        {/* MAIN HERO SECTION (TWO-COLUMN ARCHITECTURE)                      */}
        {/* ================================================================= */}
        <div className="grid grid-cols-1 items-center gap-10 py-8 sm:py-12 lg:grid-cols-12 lg:gap-14 lg:py-14">
          {/* Left Column: Headline, Copy & CTAs */}
          <div className="flex flex-col items-start lg:col-span-6 xl:col-span-6">
            {/* Main Title */}
            <h1 id="meta-page-title" className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-bold tracking-tight text-foreground leading-[1.08] mb-4">
              {headline.line1 ?? "Metamorphosys"}{" "}
              <br className="hidden sm:inline" />
              {headline.line2 ?? "orchestrates"}{" "}
              <br className="hidden sm:inline" />
              <span className="text-accent font-bold">
                {headline.highlight}
              </span>
            </h1>

            {badge?.text && (
              <p className="home-product-subtitle mb-3 flex items-center gap-2 text-sm font-medium text-accent">
                <PixelCrosshair size={11} className="text-accent" />
                <span>{badge.text}</span>
              </p>
            )}

            {/* Subheadline Copy */}
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg mb-7">
              {subheadline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
              {primaryAction && (
                <a
                  href={primaryAction.href ?? "#"}
                  target={primaryAction.target}
                  rel={primaryAction.rel}
                  onClick={primaryAction.onClick}
                  className="site-button site-button--dots w-full sm:w-auto justify-center"
                >
                  {primaryAction.label}
                </a>
              )}
              {secondaryAction && (
                <a
                  href={secondaryAction.href ?? "#"}
                  target={secondaryAction.target}
                  rel={secondaryAction.rel}
                  onClick={secondaryAction.onClick}
                  className="site-button site-button--outline w-full sm:w-auto justify-center"
                >
                  {secondaryAction.label}
                </a>
              )}
            </div>
          </div>

          {/* Right Column: AI Workflow Diagram Canvas */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-center justify-center">
            {customVisual ? (
              customVisual
            ) : (
            <>
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Four Iconic Corner Pixel Accents */}
              <div className="absolute -top-3.5 -left-3.5 z-20">
                <PixelCrosshair size={18} className="text-primary" />
              </div>
              <div className="absolute -top-3.5 -right-3.5 z-20">
                <PixelCrosshair size={18} className="text-primary" />
              </div>
              <div className="absolute -bottom-3.5 -left-3.5 z-20">
                <PixelCrosshair size={18} className="text-primary" />
              </div>
              <div className="absolute -bottom-3.5 -right-3.5 z-20">
                <PixelCrosshair size={18} className="text-primary" />
              </div>

              {/* Card Container Frame */}
              <div className="relative min-h-[270px] sm:min-h-0 sm:aspect-[4/3.3] w-full overflow-clip rounded-2xl border border-border/80 bg-card/75 p-4 sm:p-8 shadow-xs">
                {/* Internal Dot Matrix Background */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-20"
                  aria-hidden="true"
                >
                  <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern
                        id="canvas-dot-grid"
                        width="18"
                        height="18"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle cx="2" cy="2" r="1" fill="currentColor" className="text-muted-foreground" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#canvas-dot-grid)" />
                  </svg>
                </div>

                {/* SVG Connecting Flow Lines */}
                <svg
                  className="absolute inset-0 h-full w-full pointer-events-none"
                  viewBox="0 0 460 360"
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id="packet-glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="1.5" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  <path d="M 230 158 C 230 90, 185 48, 140 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-border" />
                  <path d="M 230 158 C 230 90, 185 48, 140 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" className="text-primary animate-dash-flow opacity-70" />

                  <path d="M 230 158 C 230 90, 275 48, 320 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-border" />
                  <path d="M 230 158 C 230 90, 275 48, 320 48" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" className="text-primary animate-dash-flow opacity-70" />

                  <path d="M 230 202 C 230 270, 185 312, 140 312" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-border" />
                  <path d="M 230 202 C 230 270, 185 312, 140 312" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" className="text-primary animate-dash-flow opacity-70" />

                  <path d="M 230 202 C 230 270, 275 312, 320 312" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-border" />
                  <path d="M 230 202 C 230 270, 275 312, 320 312" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" className="text-primary animate-dash-flow opacity-70" />

                  <circle r="2.5" fill="currentColor" className="text-primary" filter="url(#packet-glow)">
                    <animateMotion path="M 230 158 C 230 90, 185 48, 140 48" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                  <circle r="2.5" fill="currentColor" className="text-primary" filter="url(#packet-glow)">
                    <animateMotion path="M 230 158 C 230 90, 275 48, 320 48" dur="2.8s" repeatCount="indefinite" />
                  </circle>
                  <circle r="2.5" fill="currentColor" className="text-primary" filter="url(#packet-glow)">
                    <animateMotion path="M 230 202 C 230 270, 185 312, 140 312" dur="3.1s" repeatCount="indefinite" />
                  </circle>
                  <circle r="2.5" fill="currentColor" className="text-primary" filter="url(#packet-glow)">
                    <animateMotion path="M 230 202 C 230 270, 275 312, 320 312" dur="2.6s" repeatCount="indefinite" />
                  </circle>
                </svg>

                {/* Nodes Layout Container */}
                <div className="relative h-full w-full flex flex-col justify-between">
                  {/* Top Nodes Row */}
                  <div className="flex items-center justify-between gap-2 w-full z-10">
                    {nodes[0] && (
                      <button
                        type="button"
                        onClick={() => setActiveNodeId(nodes[0].id)}
                        className={cn(
                          "group relative flex items-center gap-1.5 sm:gap-2 rounded-lg border bg-background/95 px-2.5 sm:px-3 py-1.5 text-left shadow-xs transition-colors duration-200 cursor-pointer",
                          activeNodeId === nodes[0].id
                            ? "border-primary ring-1 ring-primary/40"
                            : "border-border/80 hover:border-primary/50"
                        )}
                        aria-pressed={activeNodeId === nodes[0].id}
                        title={nodes[0].metric}
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-primary/10 text-primary shrink-0">
                          {renderNodeIcon(nodes[0].iconName)}
                        </span>
                        <span className="text-[11px] sm:text-xs font-medium text-foreground">
                          {nodes[0].title}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      </button>
                    )}

                    {nodes[1] && (
                      <button
                        type="button"
                        onClick={() => setActiveNodeId(nodes[1].id)}
                        className={cn(
                          "group relative flex items-center gap-1.5 sm:gap-2 rounded-lg border bg-background/95 px-2.5 sm:px-3 py-1.5 text-left shadow-xs transition-colors duration-200 cursor-pointer",
                          activeNodeId === nodes[1].id
                            ? "border-primary ring-1 ring-primary/40"
                            : "border-border/80 hover:border-primary/50"
                        )}
                        aria-pressed={activeNodeId === nodes[1].id}
                        title={nodes[1].metric}
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-primary/10 text-primary shrink-0">
                          {renderNodeIcon(nodes[1].iconName)}
                        </span>
                        <span className="text-[11px] sm:text-xs font-medium text-foreground">
                          {nodes[1].title}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      </button>
                    )}
                  </div>

                  {/* Center Hub Node */}
                  <div className="my-auto flex items-center justify-center z-10">
                    <div className="relative group">
                      <div className="absolute -inset-2 rounded-xl bg-primary/20 blur-xs" />
                      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/25 transition-transform duration-200 active:scale-95">
                        <Workflow className="h-5 w-5" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Nodes Row */}
                  <div className="flex items-center justify-between gap-2 w-full z-10">
                    {nodes[2] && (
                      <button
                        type="button"
                        onClick={() => setActiveNodeId(nodes[2].id)}
                        className={cn(
                          "group relative flex items-center gap-1.5 sm:gap-2 rounded-lg border bg-background/95 px-2.5 sm:px-3 py-1.5 text-left shadow-xs transition-colors duration-200 cursor-pointer",
                          activeNodeId === nodes[2].id
                            ? "border-primary ring-1 ring-primary/40"
                            : "border-border/80 hover:border-primary/50"
                        )}
                        aria-pressed={activeNodeId === nodes[2].id}
                        title={nodes[2].metric}
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-primary/10 text-primary shrink-0">
                          {renderNodeIcon(nodes[2].iconName)}
                        </span>
                        <span className="text-[11px] sm:text-xs font-medium text-foreground">
                          {nodes[2].title}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      </button>
                    )}

                    {nodes[3] && (
                      <button
                        type="button"
                        onClick={() => setActiveNodeId(nodes[3].id)}
                        className={cn(
                          "group relative flex items-center gap-1.5 sm:gap-2 rounded-lg border bg-background/95 px-2.5 sm:px-3 py-1.5 text-left shadow-xs transition-colors duration-200 cursor-pointer",
                          activeNodeId === nodes[3].id
                            ? "border-primary ring-1 ring-primary/40"
                            : "border-border/80 hover:border-primary/50"
                        )}
                        aria-pressed={activeNodeId === nodes[3].id}
                        title={nodes[3].metric}
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-primary/10 text-primary shrink-0">
                          {renderNodeIcon(nodes[3].iconName)}
                        </span>
                        <span className="text-[11px] sm:text-xs font-medium text-foreground">
                          {nodes[3].title}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Active node telemetry summary */}
            {activeNode && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
                <strong className="font-semibold text-foreground">{activeNode.title}</strong>
                <span>{activeNode.metric}:</span>
                <span>{activeNode.description}</span>
              </div>
            )}
            </>
            )}
          </div>
        </div>

        {/* ================================================================= */}
        {/* BOTTOM ECOSYSTEM / CAPABILITY STRIP                               */}
        {/* ================================================================= */}
        {socialProof?.logos && socialProof.logos.length > 0 && (
          <div className="mt-4 pb-10 border-t border-border/50 pt-7">
            {socialProof?.kicker && (
              <div className="flex items-center justify-center gap-2.5 mb-5">
                <PixelCrosshair size={11} className="text-muted-foreground/60" />
                <span className="text-xs font-medium text-muted-foreground">
                  {socialProof.kicker}
                </span>
                <PixelCrosshair size={11} className="text-muted-foreground/60" />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-8 opacity-85">
              {socialProof.logos.map((logo, index) => (
                <React.Fragment key={logo.name}>
                  <div
                    className="flex items-center gap-2 text-foreground/85 hover:text-foreground transition-colors duration-200 group cursor-default"
                    title={logo.name}
                  >
                    <span className="text-accent transition-colors duration-200">
                      {logo.symbol}
                    </span>
                    <span className="text-xs sm:text-sm font-medium tracking-tight">
                      {logo.name}
                    </span>
                  </div>
                  {index < (socialProof.logos?.length ?? 0) - 1 && (
                    <span className="hidden sm:inline-block text-border text-xs select-none" aria-hidden="true">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
