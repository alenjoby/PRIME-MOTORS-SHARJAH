/**
 * PRIME MOTOR DRIVING SCHOOL — HOME PAGE
 * Design: Swiss International Typographic Style + Neo-Brutalism
 * Colors: Canvas #FEFAE0 | Red #5C1616 | Green #CCD5AE
 * Font: Space Grotesk
 * Layout: Asymmetric grid, thick borders, oversized numerals
 */

import { motion, useInView } from "framer-motion";
import {
  Award,
  Bus,
  Car,
  CheckCircle2,
  Clock,
  Globe,
  Languages,
  MapPin,
  Phone,
  Shield,
  Star,
  Users,
  Accessibility,
} from "lucide-react";
import { useRef } from "react";

/* ─── Animation helpers ─────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: "easeOut" as const, delay },
  }),
};

function RevealSection({
  children,
  className = "",
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={delay}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ─── Marquee strip data ─────────────────────────────────────── */
const marqueeItems = [
  "50 Years of Excellence",
  "Certified by Sharjah Police",
  "4.9 Stars · 1,300+ Reviews",
  "Male & Female Instructors",
  "Multilingual Training",
  "Automatic · Manual · Heavy-Duty",
  "Wheelchair Accessible",
  "Fast-Track Available",
];

/* ─── Advantage cards data ───────────────────────────────────── */
const advantages = [
  {
    icon: Shield,
    title: "Police Certified",
    desc: "Certified by Sharjah Police Driving Institute — the gold standard in the UAE.",
    wide: true,
  },
  {
    icon: Users,
    title: "20+ Expert Instructors",
    desc: "Male & Female trainers available for all students.",
    wide: false,
  },
  {
    icon: Languages,
    title: "Multilingual",
    desc: "Instruction available in multiple languages.",
    wide: false,
  },
  {
    icon: Car,
    title: "Full Fleet",
    desc: "Automatic, Manual, and Heavy-Duty Bus training vehicles.",
    wide: false,
  },
  {
    icon: Accessibility,
    title: "100% Accessible",
    desc: "Fully wheelchair accessible facility for all learners.",
    wide: false,
  },
];

/* ─── Pricing data ───────────────────────────────────────────── */
const pricingPhases = [
  {
    phase: "01",
    label: "Initial Setup",
    price: "AED 852",
    items: ["Eye Test", "File Opening", "Theory Classes"],
    highlight: false,
  },
  {
    phase: "02",
    label: "Parking Stage",
    price: "~AED 525",
    items: ["5 Classes", "Parking Manoeuvres", "Instructor Guidance"],
    highlight: false,
  },
  {
    phase: "03",
    label: "Assessment Stage",
    price: "~AED 1,260",
    items: ["15 Classes", "Road Assessment", "Hazard Perception"],
    highlight: true,
  },
  {
    phase: "04",
    label: "Final Stage",
    price: "~AED 945",
    items: ["10 Classes", "Test Preparation", "Final Road Test"],
    highlight: false,
  },
];

/* ─── Hours data ─────────────────────────────────────────────── */
const hours = [
  { day: "Mon – Thu", time: "7:30 AM – 5:00 PM" },
  { day: "Friday", time: "8:00 AM – 11:00 AM" },
  { day: "Sat – Sun", time: "8:00 AM – 4:00 PM" },
];

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════ */
export default function Home() {
  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#FEFAE0", fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {/* ── NAV ────────────────────────────────────────────────── */}
      <nav
        style={{ borderBottom: "2px solid #5C1616", backgroundColor: "#FEFAE0" }}
        className="sticky top-0 z-50"
      >
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div
              style={{ backgroundColor: "#5C1616" }}
              className="w-8 h-8 flex items-center justify-center"
            >
              <span style={{ color: "#FEFAE0" }} className="text-xs font-bold tracking-tight">
                PM
              </span>
            </div>
            <span style={{ color: "#5C1616" }} className="font-bold text-sm tracking-widest uppercase">
              Prime Motor
            </span>
          </div>
          <a
            href="tel:+97165550297"
            style={{
              backgroundColor: "#5C1616",
              color: "#FEFAE0",
              border: "2px solid #5C1616",
            }}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-150 active:scale-95"
          >
            <Phone size={14} />
            +971 6 555 0297
          </a>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ borderBottom: "3px solid #5C1616" }}
      >
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663741083229/VEBEFpEy5NrpthjhijeH8n/hero-bg-texture-Kis3MKk7nXoFp4XCYVWGxv.webp)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="container relative z-10 py-20 lg:py-28">
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-start">
            {/* Left: Headline */}
            <div>
              {/* Trust badge */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0}
                className="inline-flex items-center gap-2 mb-8"
                style={{
                  border: "2px solid #5C1616",
                  backgroundColor: "#CCD5AE",
                  padding: "6px 14px",
                }}
              >
                <Star size={14} fill="#5C1616" style={{ color: "#5C1616" }} />
                <span style={{ color: "#5C1616" }} className="text-sm font-bold tracking-wide">
                  4.9 Stars · 1,300+ Reviews
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.06}
                className="font-extrabold leading-none tracking-tight"
                style={{
                  color: "#5C1616",
                  fontSize: "clamp(2.8rem, 7vw, 6.5rem)",
                  lineHeight: "0.95",
                }}
              >
                Drive with
                <br />
                <span style={{ color: "#1A0A0A" }}>Confidence.</span>
                <br />
                <span
                  style={{
                    color: "#5C1616",
                    fontSize: "clamp(1.4rem, 3.5vw, 3.2rem)",
                    fontWeight: 500,
                    display: "block",
                    marginTop: "0.5rem",
                    lineHeight: 1.2,
                  }}
                >
                  50 Years of Excellence.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.12}
                className="mt-6 text-lg font-medium max-w-xl"
                style={{ color: "#3a1a1a" }}
              >
                Sharjah's most trusted driving institute. Join thousands of safe drivers
                who earned their licence with Prime Motor.
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.18}
                className="mt-8 flex flex-wrap gap-4"
              >
                <a
                  href="tel:+97165550297"
                  style={{
                    backgroundColor: "#5C1616",
                    color: "#FEFAE0",
                    border: "3px solid #5C1616",
                    fontSize: "1.05rem",
                    letterSpacing: "0.04em",
                  }}
                  className="inline-flex items-center gap-2 px-8 py-4 font-bold uppercase tracking-widest transition-all duration-150 active:scale-[0.97] hover:bg-[#7a2020]"
                >
                  Start Your File Today
                </a>
                <a
                  href="#pricing"
                  style={{
                    backgroundColor: "transparent",
                    color: "#5C1616",
                    border: "3px solid #5C1616",
                    fontSize: "1.05rem",
                  }}
                  className="inline-flex items-center gap-2 px-8 py-4 font-bold uppercase tracking-widest transition-all duration-150 active:scale-[0.97] hover:bg-[#5C1616] hover:text-[#FEFAE0]"
                >
                  View Pricing
                </a>
              </motion.div>
            </div>

            {/* Right: Stats block */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.22}
              className="hidden lg:flex flex-col gap-0"
              style={{ border: "3px solid #5C1616", minWidth: "220px" }}
            >
              {[
                { num: "50", label: "Years Active" },
                { num: "1.3K+", label: "Happy Drivers" },
                { num: "20+", label: "Instructors" },
                { num: "4.9", label: "Star Rating" },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  style={{
                    borderBottom: i < 3 ? "2px solid #5C1616" : "none",
                    backgroundColor: i % 2 === 0 ? "#FEFAE0" : "#CCD5AE",
                    padding: "20px 24px",
                  }}
                >
                  <div
                    style={{ color: "#5C1616", fontSize: "2.4rem", fontWeight: 800, lineHeight: 1 }}
                  >
                    {stat.num}
                  </div>
                  <div
                    style={{ color: "#5C1616", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em" }}
                    className="uppercase mt-1"
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Mobile stats row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.24}
            className="lg:hidden mt-10 grid grid-cols-2 gap-0"
            style={{ border: "3px solid #5C1616" }}
          >
            {[
              { num: "50", label: "Years Active" },
              { num: "1.3K+", label: "Happy Drivers" },
              { num: "20+", label: "Instructors" },
              { num: "4.9★", label: "Star Rating" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  borderRight: i % 2 === 0 ? "2px solid #5C1616" : "none",
                  borderBottom: i < 2 ? "2px solid #5C1616" : "none",
                  backgroundColor: i % 2 === 0 ? "#FEFAE0" : "#CCD5AE",
                  padding: "16px 20px",
                }}
              >
                <div style={{ color: "#5C1616", fontSize: "2rem", fontWeight: 800, lineHeight: 1 }}>
                  {stat.num}
                </div>
                <div
                  style={{ color: "#5C1616", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em" }}
                  className="uppercase mt-1"
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── MARQUEE ────────────────────────────────────────────── */}
      <div
        className="overflow-hidden py-3 ruled-divider"
        style={{ backgroundColor: "#5C1616", borderTop: "none", borderBottom: "none" }}
      >
        <div className="marquee-track flex gap-0 whitespace-nowrap w-max">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4 px-8 text-sm font-bold uppercase tracking-widest"
              style={{ color: "#FEFAE0" }}
            >
              {item}
              <span style={{ color: "#CCD5AE", opacity: 0.6 }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── THE PRIME ADVANTAGE ────────────────────────────────── */}
      <section
        id="advantages"
        style={{ borderBottom: "3px solid #5C1616" }}
        className="py-20 lg:py-28"
      >
        <div className="container">
          {/* Section header */}
          <RevealSection className="flex items-end justify-between mb-12 gap-4">
            <div>
              <div
                style={{ color: "#5C1616", fontSize: "0.7rem", letterSpacing: "0.2em" }}
                className="font-bold uppercase mb-3"
              >
                — Section 01
              </div>
              <h2
                className="font-extrabold leading-none"
                style={{ color: "#5C1616", fontSize: "clamp(2rem, 5vw, 4rem)" }}
              >
                The Prime
                <br />
                Advantage
              </h2>
            </div>
            <div className="section-number hidden md:block">01</div>
          </RevealSection>

          {/* Road diagram image */}
          <RevealSection delay={0.06} className="mb-10">
            <div
              className="w-full max-w-xs mx-auto md:float-right md:ml-8 md:mb-4"
              style={{ border: "3px solid #5C1616" }}
            >
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663741083229/VEBEFpEy5NrpthjhijeH8n/road-abstract-BfHj5sJDhR93RLLKVbgBpV.webp"
                alt="Road intersection diagram"
                className="w-full block"
              />
            </div>
          </RevealSection>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0" style={{ border: "3px solid #5C1616" }}>
            {advantages.map((adv, i) => {
              const Icon = adv.icon;
              const isLastRow = i >= advantages.length - (advantages.length % 3 === 0 ? 3 : advantages.length % 3);
              const isLastCol = i % 3 === 2;
              return (
                <RevealSection
                  key={adv.title}
                  delay={i * 0.06}
                  className="p-8"
                  style={{
                    borderRight: !isLastCol ? "2px solid #5C1616" : "none",
                    borderBottom: !isLastRow ? "2px solid #5C1616" : "none",
                    backgroundColor: i === 0 ? "#5C1616" : i % 2 === 0 ? "#FEFAE0" : "#CCD5AE",
                  }}
                >
                  <div
                    style={{
                      color: i === 0 ? "#FEFAE0" : "#5C1616",
                      marginBottom: "16px",
                    }}
                  >
                    <Icon size={28} strokeWidth={1.8} />
                  </div>
                  <h3
                    className="font-bold text-lg mb-2"
                    style={{ color: i === 0 ? "#FEFAE0" : "#5C1616" }}
                  >
                    {adv.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: i === 0 ? "#e8d5d5" : "#3a1a1a" }}
                  >
                    {adv.desc}
                  </p>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PRICING ────────────────────────────────────────────── */}
      <section
        id="pricing"
        style={{ borderBottom: "3px solid #5C1616", backgroundColor: "#f7f3d0" }}
        className="py-20 lg:py-28"
      >
        <div className="container">
          <RevealSection className="flex items-end justify-between mb-12 gap-4">
            <div>
              <div
                style={{ color: "#5C1616", fontSize: "0.7rem", letterSpacing: "0.2em" }}
                className="font-bold uppercase mb-3"
              >
                — Section 02
              </div>
              <h2
                className="font-extrabold leading-none"
                style={{ color: "#5C1616", fontSize: "clamp(2rem, 5vw, 4rem)" }}
              >
                Pricing &amp;
                <br />
                Process
              </h2>
            </div>
            <div className="section-number hidden md:block">02</div>
          </RevealSection>

          {/* Pricing ledger */}
          <div style={{ border: "3px solid #5C1616" }}>
            {/* Header row */}
            <div
              className="grid grid-cols-3 text-xs font-bold uppercase tracking-widest"
              style={{
                backgroundColor: "#5C1616",
                color: "#FEFAE0",
                borderBottom: "2px solid #5C1616",
              }}
            >
              <div className="px-6 py-3" style={{ borderRight: "1px solid #7a2020" }}>Phase</div>
              <div className="px-6 py-3" style={{ borderRight: "1px solid #7a2020" }}>Includes</div>
              <div className="px-6 py-3">Price</div>
            </div>

            {pricingPhases.map((phase, i) => (
              <RevealSection
                key={phase.phase}
                delay={i * 0.07}
                className="grid grid-cols-3"
                style={{
                  borderBottom: i < pricingPhases.length - 1 ? "2px solid #5C1616" : "none",
                  backgroundColor: phase.highlight ? "#CCD5AE" : i % 2 === 0 ? "#FEFAE0" : "#e8edd8",
                } as React.CSSProperties}
              >
                <div
                  className="px-6 py-6"
                  style={{ borderRight: "2px solid #5C1616" }}
                >
                  <div
                    style={{ color: "#5C1616", fontSize: "0.65rem", letterSpacing: "0.15em" }}
                    className="font-bold uppercase mb-1"
                  >
                    Phase {phase.phase}
                  </div>
                  <div className="font-bold text-base" style={{ color: "#1A0A0A" }}>
                    {phase.label}
                  </div>
                </div>
                <div
                  className="px-6 py-6"
                  style={{ borderRight: "2px solid #5C1616" }}
                >
                  <ul className="space-y-1">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm" style={{ color: "#3a1a1a" }}>
                        <CheckCircle2 size={12} style={{ color: "#5C1616", flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-6 py-6 flex items-center">
                  <span
                    className="font-extrabold"
                    style={{ color: "#5C1616", fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)" }}
                  >
                    {phase.price}
                  </span>
                </div>
              </RevealSection>
            ))}
          </div>

          {/* Fast-track note */}
          <RevealSection delay={0.3}>
            <div
              className="mt-6 flex items-start gap-3 p-5"
              style={{ border: "2px solid #5C1616", backgroundColor: "#CCD5AE" }}
            >
              <Globe size={18} style={{ color: "#5C1616", flexShrink: 0, marginTop: 2 }} />
              <p className="text-sm font-medium" style={{ color: "#3a1a1a" }}>
                <strong style={{ color: "#5C1616" }}>Fast-Track Options available</strong> for UAE
                Nationals and existing foreign licence holders. Contact us to learn more about
                reduced course requirements.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── TESTIMONIAL ────────────────────────────────────────── */}
      <section
        id="testimonials"
        style={{ backgroundColor: "#5C1616", borderBottom: "3px solid #1A0A0A" }}
        className="py-20 lg:py-28"
      >
        <div className="container">
          <RevealSection className="flex items-end justify-between mb-12 gap-4">
            <div>
              <div
                style={{ color: "#CCD5AE", fontSize: "0.7rem", letterSpacing: "0.2em" }}
                className="font-bold uppercase mb-3"
              >
                — Section 03
              </div>
              <h2
                className="font-extrabold leading-none"
                style={{ color: "#FEFAE0", fontSize: "clamp(2rem, 5vw, 4rem)" }}
              >
                What Our
                <br />
                Drivers Say
              </h2>
            </div>
            <div className="section-number hidden md:block" style={{ color: "#FEFAE0" }}>
              03
            </div>
          </RevealSection>

          <RevealSection delay={0.1}>
            <div
              className="relative p-8 md:p-12"
              style={{ border: "3px solid #FEFAE0", backgroundColor: "#FEFAE0" }}
            >
              {/* Steering wheel image */}
              <div
                className="absolute top-0 right-0 w-24 h-24 md:w-36 md:h-36 opacity-20 overflow-hidden"
                style={{ borderLeft: "3px solid #5C1616", borderBottom: "3px solid #5C1616" }}
              >
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663741083229/VEBEFpEy5NrpthjhijeH8n/steering-wheel-icon-nZMYw2uZHF27H55XzNgDXr.webp"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#5C1616" style={{ color: "#5C1616" }} />
                ))}
              </div>

              <blockquote
                className="font-bold leading-snug mb-6"
                style={{
                  color: "#5C1616",
                  fontSize: "clamp(1.1rem, 2.5vw, 1.7rem)",
                  maxWidth: "700px",
                }}
              >
                "Patient, professional, and highly effective. Special thanks to{" "}
                <span style={{ textDecoration: "underline", textDecorationColor: "#CCD5AE" }}>
                  Mr. Sam Varghese
                </span>{" "}
                for the exceptional training."
              </blockquote>

              <div className="flex items-center gap-3">
                <div
                  style={{ backgroundColor: "#5C1616", color: "#FEFAE0" }}
                  className="w-10 h-10 flex items-center justify-center font-bold text-sm"
                >
                  GL
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: "#5C1616" }}>
                    Google Local Guide
                  </div>
                  <div className="text-xs font-medium" style={{ color: "#7a3a3a" }}>
                    Verified Review · Google Maps
                  </div>
                </div>
              </div>

              {/* Award badge */}
              <div
                className="mt-8 inline-flex items-center gap-2 px-4 py-2"
                style={{ border: "2px solid #5C1616", backgroundColor: "#CCD5AE" }}
              >
                <Award size={14} style={{ color: "#5C1616" }} />
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#5C1616" }}>
                  Sharjah's Most Trusted · Since 1974
                </span>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── FOOTER / CONTACT ───────────────────────────────────── */}
      <footer
        id="contact"
        style={{ borderTop: "3px solid #5C1616", backgroundColor: "#FEFAE0" }}
      >
        <div className="container">
          {/* Section header */}
          <div
            className="py-12 flex items-end justify-between gap-4"
            style={{ borderBottom: "2px solid #5C1616" }}
          >
            <div>
              <div
                style={{ color: "#5C1616", fontSize: "0.7rem", letterSpacing: "0.2em" }}
                className="font-bold uppercase mb-3"
              >
                — Section 04
              </div>
              <h2
                className="font-extrabold leading-none"
                style={{ color: "#5C1616", fontSize: "clamp(2rem, 5vw, 4rem)" }}
              >
                Find Us
              </h2>
            </div>
            <div className="section-number hidden md:block">04</div>
          </div>

          {/* Info matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Location */}
            <div
              className="py-10 pr-8"
              style={{ borderRight: "2px solid #5C1616", borderBottom: "2px solid #5C1616" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={16} style={{ color: "#5C1616" }} />
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "#5C1616" }}
                >
                  Location
                </span>
              </div>
              <p className="text-sm font-medium leading-relaxed" style={{ color: "#3a1a1a" }}>
                Office No. 1, Nasseriya Driving Schools Complex
                <br />
                (Near Municipality)
                <br />
                Al Nasseriya, Sharjah, UAE
              </p>
            </div>

            {/* Contact */}
            <div
              className="py-10 px-8"
              style={{ borderRight: "2px solid #5C1616", borderBottom: "2px solid #5C1616" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Phone size={16} style={{ color: "#5C1616" }} />
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "#5C1616" }}
                >
                  Contact
                </span>
              </div>
              <div className="space-y-2">
                <a
                  href="tel:+97165550297"
                  className="block text-sm font-bold transition-colors hover:underline"
                  style={{ color: "#5C1616" }}
                >
                  +971 6 555 0297
                </a>
                <a
                  href="tel:+971501055059"
                  className="block text-sm font-bold transition-colors hover:underline"
                  style={{ color: "#5C1616" }}
                >
                  +971 50 1055059
                </a>
              </div>
            </div>

            {/* Hours */}
            <div
              className="py-10 pl-8"
              style={{ borderBottom: "2px solid #5C1616" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} style={{ color: "#5C1616" }} />
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "#5C1616" }}
                >
                  Hours
                </span>
              </div>
              <div className="space-y-2">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4 text-sm">
                    <span className="font-bold" style={{ color: "#5C1616" }}>
                      {h.day}
                    </span>
                    <span className="font-medium" style={{ color: "#3a1a1a" }}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                style={{ backgroundColor: "#5C1616" }}
                className="w-7 h-7 flex items-center justify-center"
              >
                <span style={{ color: "#FEFAE0" }} className="text-xs font-bold">
                  PM
                </span>
              </div>
              <span className="text-sm font-bold" style={{ color: "#5C1616" }}>
                Prime Motor Driving School
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={12} style={{ color: "#5C1616" }} />
              <span className="text-xs font-medium" style={{ color: "#7a3a3a" }}>
                Certified by Sharjah Police Driving Institute
              </span>
            </div>
            <span className="text-xs" style={{ color: "#7a3a3a" }}>
              © {new Date().getFullYear()} Prime Motor. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
