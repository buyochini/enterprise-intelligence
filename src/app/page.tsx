"use client";

import ScrollAnimator from "./components/ScrollAnimator";
import Navbar from "./components/Navbar";
import BackToTop from "./components/BackToTop";
import { navItems } from "./constants";

/* ──────────────────── ICON COMPONENTS ──────────────────── */

function DataCentreIcon({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
    </svg>
  );
}

function AnalyticsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v-5.5m3 5.5V8.75m3 2.5V10.5" />
    </svg>
  );
}

function LogisticsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  );
}

function TradeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  );
}

/* ──────────────────── SECTION DATA ──────────────────── */

const sections = [
  {
    id: "datacentre",
    badge: "Infrastructure",
    title: "Data Centre & Digital Infrastructure",
    description:
      "We design and manage secure, high-performance infrastructure that ensures business continuity while protecting revenue from costly downtime and service disruption.",
    icon: DataCentreIcon,
    gradient: "from-blue-500/10 to-indigo-500/10",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600",
    badgeColor: "bg-blue-50 text-blue-700 ring-blue-600/10",
    capabilities: [
      "Enterprise-grade data centre architecture",
      "Hybrid & multi-cloud integration",
      "High availability & disaster recovery",
      "Edge infrastructure & network virtualization",
      "Performance monitoring & predictive maintenance",
    ],
    values: [
      "Prevents revenue loss caused by outages",
      "Improves service reliability & customer trust",
      "Reduces operational costs",
      "Supports scalable growth",
    ],
  },
  {
    id: "analytics",
    badge: "Intelligence",
    title: "Predictive Analytics & Intelligent Decisioning",
    description:
      "Transform data into foresight with AI-driven intelligence that detects fraud, predicts trends, and unlocks new revenue opportunities.",
    icon: AnalyticsIcon,
    gradient: "from-violet-500/10 to-purple-500/10",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600",
    badgeColor: "bg-violet-50 text-violet-700 ring-violet-600/10",
    capabilities: [
      "Predictive modelling & forecasting",
      "Fraud & anomaly detection",
      "Demand & customer behaviour insights",
      "Executive dashboards & real-time analytics",
      "Knowledge graphs & relationship intelligence",
    ],
    values: [
      "Detects revenue leakages early",
      "Improves financial forecasting",
      "Increases customer retention & lifetime value",
      "Enables data-driven growth strategies",
    ],
  },
  {
    id: "logistics",
    badge: "Optimization",
    title: "Logistics & Supply Chain Optimization",
    description:
      "Gain end-to-end visibility and predictive insight to reduce waste, improve delivery performance, and safeguard revenue across your supply chain.",
    icon: LogisticsIcon,
    gradient: "from-emerald-500/10 to-teal-500/10",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
    badgeColor: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
    capabilities: [
      "Real-time shipment tracking",
      "Dynamic route optimization",
      "Inventory intelligence",
      "Supplier risk monitoring",
      "Predictive logistics planning",
    ],
    values: [
      "Reduces transport & operational costs",
      "Prevents inventory loss & shrinkage",
      "Improves delivery speed & reliability",
      "Optimizes working capital efficiency",
    ],
  },
  {
    id: "trade",
    badge: "Commerce",
    title: "Trade & Digital Commerce Intelligence",
    description:
      "Improve transparency, compliance, and revenue assurance across trade ecosystems with integrated intelligence.",
    icon: TradeIcon,
    gradient: "from-amber-500/10 to-orange-500/10",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
    badgeColor: "bg-amber-50 text-amber-700 ring-amber-600/10",
    capabilities: [
      "Trade flow monitoring & analytics",
      "Compliance & tariff intelligence",
      "Fraud & under-invoicing detection",
      "Cross-border logistics coordination",
      "Trade network mapping",
    ],
    values: [
      "Improves revenue collection & compliance",
      "Detects financial leakages & fraud",
      "Speeds up clearance processes",
      "Enhances economic competitiveness",
    ],
  },
];

/* ──────────────────── PAGE ──────────────────── */

export default function Home() {
  return (
    <>
      <ScrollAnimator />
      <Navbar />
      <BackToTop />

      {/* ────────── HERO ────────── */}
      <section
        className="grid-pattern relative min-h-[100vh] flex items-center justify-center px-6 pt-24 pb-32"
        style={{ background: 'linear-gradient(135deg, #0b1f3a 0%, #102a4a 40%, #1e3a5f 70%, #0b1f3a 100%)' }}
      >
        {/* Floating orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />
          <div className="absolute bottom-20 -left-20 h-80 w-80 rounded-full bg-indigo-500/5 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-400/3 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="animate-on-scroll mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-sm font-medium text-blue-200">
              AI-Powered Enterprise Solutions
            </span>
          </div>

          {/* Title */}
          <h1 className="animate-on-scroll stagger-1 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Intelligent Infrastructure
            <br />
            <span className="gradient-text">&amp; Economic Intelligence</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-on-scroll stagger-2 mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-blue-100 sm:text-xl">
            Enabling revenue growth, operational efficiency, and transparency
            through data-driven solutions.
          </p>

          {/* CTA Buttons */}
          <div className="animate-on-scroll stagger-3 mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#datacentre"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-primary shadow-xl shadow-black/20 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-0.5"
            >
              Explore Solutions
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="#cta"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/40"
            >
              Get in Touch
            </a>
          </div>

          {/* Stats row */}
          <div className="animate-on-scroll stagger-4 mt-20 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { value: "99.9%", label: "Uptime SLA" },
              { value: "40%", label: "Cost Reduction" },
              { value: "10x", label: "Faster Insights" },
              { value: "24/7", label: "Monitoring" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-blue-200/80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="h-6 w-6 text-white/60" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* ────────── SOLUTIONS SECTIONS ────────── */}
      {sections.map((section, idx) => {
        const Icon = section.icon;
        const isEven = idx % 2 === 0;

        return (
          <section
            key={section.id}
            id={section.id}
            className={`relative overflow-hidden py-24 sm:py-32 ${
              isEven ? "bg-white" : "bg-surface"
            }`}
          >
            {/* Subtle background gradient */}
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${section.gradient} opacity-40`}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
              {/* Section header */}
              <div className="animate-on-scroll mx-auto max-w-3xl text-center">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${section.badgeColor}`}
                >
                  {section.badge}
                </span>
                <div className="mt-6 flex items-center justify-center gap-4">
                  <div className={`rounded-2xl p-3 ${section.iconBg}`}>
                    <Icon className={`h-8 w-8 ${section.iconColor}`} />
                  </div>
                </div>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  {section.description}
                </p>
              </div>

              {/* Cards grid */}
              <div className="mt-16 grid gap-8 md:grid-cols-2">
                {/* Capabilities Card */}
                <div className="animate-on-scroll-left card-hover rounded-2xl border border-border bg-white p-8 shadow-sm sm:p-10">
                  <div className="flex items-center gap-3">
                    <div className={`rounded-xl p-2.5 ${section.iconBg}`}>
                      <svg
                        className={`h-5 w-5 ${section.iconColor}`}
                        aria-hidden="true"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Key Capabilities
                    </h3>
                  </div>
                  <ul className="mt-6 space-y-4">
                    {section.capabilities.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${section.iconBg}`}>
                          <svg
                            className={`h-3.5 w-3.5 ${section.iconColor}`}
                            aria-hidden="true"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </div>
                        <span className="text-[15px] leading-relaxed text-muted">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Business Value Card */}
                <div className="animate-on-scroll-right card-hover rounded-2xl border border-border bg-white p-8 shadow-sm sm:p-10">
                  <div className="flex items-center gap-3">
                    <div className={`rounded-xl p-2.5 ${section.iconBg}`}>
                      <svg
                        className={`h-5 w-5 ${section.iconColor}`}
                        aria-hidden="true"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Business Value
                    </h3>
                  </div>
                  <ul className="mt-6 space-y-4">
                    {section.values.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${section.iconBg}`}>
                          <svg
                            className={`h-3.5 w-3.5 ${section.iconColor}`}
                            aria-hidden="true"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </div>
                        <span className="text-[15px] leading-relaxed text-muted">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ────────── CTA SECTION ────────── */}
      <section id="cta" className="relative overflow-hidden bg-white py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-100/50 blur-3xl" />
        </div>
        <div className="animate-on-scroll relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-600/10">
            Partner With Us
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Drive Revenue Growth
            <br />
            <span className="gradient-text">&amp; Eliminate Leakages</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Partner with us to unlock operational efficiency, improve
            transparency, and maximize economic value across your enterprise.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:contact@graphai.com"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-primary/20 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5"
            >
              Start a Conversation
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="#datacentre"
              className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-surface hover:border-transparent"
            >
              View Solutions
            </a>
          </div>
        </div>
      </section>

      {/* ────────── FOOTER ────────── */}
      <footer
        className="border-t border-white/10 py-16"
        style={{ background: 'linear-gradient(135deg, #0b1f3a 0%, #102a4a 40%, #1e3a5f 70%, #0b1f3a 100%)' }}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <svg
                  className="h-5 w-5 text-white"
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <span className="text-lg font-semibold tracking-tight text-white">
                Enterprise<span className="text-accent-light font-light">IQ</span>
              </span>
            </div>

            {/* Nav */}
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white/70 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Numbers */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-white/70 sm:gap-8">
            <a href="tel:+447780634777" className="transition-colors hover:text-white">
              +44 778 063 4777
            </a>
            <a href="tel:+2348107887657" className="transition-colors hover:text-white">
              +234 810 788 7657
            </a>
            <a href="tel:+447506365737" className="transition-colors hover:text-white">
              +44 750 636 5737
            </a>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8 text-center">
            <p className="text-sm text-white/60">
              &copy; 2026 Enterprise Intelligence Solutions. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
