"use client";
import {
  Check,
  X,
  Sparkles,
  Crown,
  Zap,
  MessageCircle,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { getNextCourseLabel } from "@/lib/courses";

const CLASSROOM_URL = "https://classroom.google.com/c/NzkyNzEyNzIzMzgw?cjc=clutbctc";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerItem = (index) => ({
  initial: { opacity: 0, y: 40, scale: 0.95 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: {
    duration: 0.5,
    delay: index * 0.15,
    ease: "easeOut",
  },
});

export default function PricingSection({ onSelectPlan }) {
  const sectionRef = useRef(null);
  const [hoveredPlan, setHoveredPlan] = useState(null);

  const plans = [
    {
      name: "Free Taster",
      price: "Free",
      subtitle: "All levels • No payment needed",
      description: "Get a feel for IFLI and take your first steps",
      icon: Zap,
      iconColor: "from-blue-400 to-blue-600",
      features: [
        { name: "Level assessment & feedback", included: true },
        { name: "Sample Google Classroom", included: true },
        { name: "Sample class recordings", included: true },
        { name: "Sample digital library", included: true },
        { name: "Free taster sessions", included: true },
        { name: "WhatsApp Community", included: true },
      ],
      cta: "Get Started",
      href: CLASSROOM_URL,
      featured: false,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "Full Experience",
      price: "345€",
      subtitle: "All levels • 1 year access",
      description: "The complete online live learning experience",
      icon: MessageCircle,
      iconColor: "from-orange-400 to-orange-600",
      features: [
        { name: "Level assessment & feedback", included: true },
        { name: "50hs of live online sessions", included: true },
        { name: "50hs of session recordings", included: true },
        { name: "Digital library", included: true },
        { name: "Exclusive WhatsApp Community", included: true },
        { name: "Additional 1-1 support included", included: false },
      ],
      cta: "Enroll Now",
      featured: true,
      badge: "Most Popular",
      gradient: "from-orange-400 to-red-500",
    },
    {
      name: "Premium Experience",
      price: "395€",
      subtitle: "All levels • 1 year access",
      description: "Maximum results with 1-on-1 support",
      icon: Crown,
      iconColor: "from-purple-400 to-purple-600",
      features: [
        { name: "Level assessment & feedback", included: true },
        { name: "50hs of live online sessions", included: true },
        { name: "50hs of session recordings", included: true },
        { name: "Digital library", included: true },
        { name: "Exclusive WhatsApp Community", included: true },
        { name: "Additional 1-1 support included*", included: true, note: "*4 × 30-min or 2 × 1-hour private sessions included" },
      ],
      cta: "Go Premium",
      featured: false,
      seatsLeft: 8,
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative py-16 md:py-24 px-6 bg-[#E5F4EF] text-[#1E3E71] overflow-hidden"
      data-testid="section-pricing"
    >
      <div className="absolute inset-x-0 top-0 h-2 bg-[#1F6A5C]" />
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-10 w-96 h-96 bg-white/60 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-72 h-72 bg-[#FF8A5C]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <motion.div className="text-center mb-16" {...fadeInUp}>
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2 bg-[#FF8A5C] text-white rounded-full mb-6 shadow-lg"
            data-testid="badge-seats-warning"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-semibold text-center leading-snug">
              Limited Seats Available
              <span className="hidden sm:inline"> - </span>
              <br className="sm:hidden" />
              {getNextCourseLabel()}
            </span>
          </motion.div>

          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-[#1E3E71]"
            data-testid="text-pricing-headline"
          >
            Choose Your Learning Path
          </h2>
          <p className="text-xl text-[#4A5D78] max-w-2xl mx-auto leading-relaxed">
            Paid plans include 1 year access to materials.
            </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            const hasBadge = plan.badge || plan.seatsLeft;

            return (
              <motion.div
                key={index}
                {...staggerItem(index)}
                onHoverStart={() => setHoveredPlan(index)}
                onHoverEnd={() => setHoveredPlan(null)}
              >
                <motion.div
                  className={`relative p-8 flex flex-col bg-white rounded-2xl overflow-hidden ${
                    plan.featured
                      ? "shadow-[0px_30px_60px_-12px_rgba(0,0,0,0.25)] ring-2 ring-[#FF8A5C]"
                      : "shadow-[0px_20px_40px_-12px_rgba(0,0,0,0.15)]"
                  }`}
                  style={{
                    height: "100%",
                    minHeight: hasBadge ? "720px" : "690px",
                  }}
                  data-testid={`card-plan-${plan.name.toLowerCase()}`}
                  whileHover={{
                    y: -12,
                    transition: { duration: 0.3 },
                  }}
                >
                  {/* Most Popular Badge */}
                  {plan.badge && (
                    <motion.div
                      className="absolute top-4 right-4 z-10"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="bg-gradient-to-r from-[#FF8A5C] to-[#FF7A4C] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                        ⭐ {plan.badge}
                      </div>
                    </motion.div>
                  )}

                  {/* Top gradient bar */}
                  <motion.div
                    className={`absolute top-0 left-0 right-0 h-2 bg-linear-to-br ${plan.gradient}`}
                    animate={
                      plan.featured
                        ? {
                            background: [
                              `linear-gradient(to right, #FB923C, #EF4444)`,
                              `linear-gradient(to right, #EF4444, #FB923C)`,
                              `linear-gradient(to right, #FB923C, #EF4444)`,
                            ],
                          }
                        : {}
                    }
                    transition={{ duration: 3, repeat: Infinity }}
                  />

                  {/* Plan Header */}
                  <div
                    className={`text-center ${
                      hasBadge ? "mb-6 mt-6" : "mb-8 mt-4"
                    }`}
                  >
                    <motion.div
                      className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-linear-to-br ${plan.iconColor} flex items-center justify-center shadow-lg`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </motion.div>

                    <h3 className="text-2xl font-bold mb-2 text-[#1E3E71]">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-[#4A5D78] mb-6 min-h-10">
                      {plan.description}
                    </p>

                    <div className="mb-2">
                      {/* Price Display */}
                      <div className="flex items-center justify-center gap-3 mb-1 flex-wrap">
                        <span
                          className={`text-5xl font-bold bg-linear-to-br ${plan.gradient} bg-clip-text text-transparent`}
                        >
                          {plan.price}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-[#4A5D78] mt-3">
                      {plan.subtitle}
                    </p>
                  </div>

                  {/* Features List - Equal Height */}
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        className="flex items-start gap-3"
                        data-testid={`text-feature-${index}-${featureIndex}`}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + featureIndex * 0.05 }}
                      >
                        {feature.included ? (
                          <div
                            className={`w-6 h-6 rounded-full bg-linear-to-br ${plan.gradient} flex items-center justify-center shrink-0`}
                          >
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                            <X className="w-4 h-4 text-gray-300" />
                          </div>
                        )}
                        <span
                          className={`text-sm ${
                            feature.included
                              ? "text-[#1E3E71]"
                              : "text-gray-400"
                          }`}
                        >
                          {feature.name}
                          {feature.note && (
                            <span className="block mt-1 text-xs text-[#4A5D78]">
                              {feature.note}
                            </span>
                          )}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button - Fixed at Bottom */}
                  <motion.a
                    href={plan.href || "#pricing"}
                    target={plan.href ? "_blank" : undefined}
                    rel={plan.href ? "noopener noreferrer" : undefined}
                    id={`btn-plan-${plan.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`w-full relative block text-center rounded-full py-6 text-base font-semibold text-white overflow-hidden shadow-lg mt-auto`}
                    onClick={(event) => { if (!plan.href) { event.preventDefault(); onSelectPlan?.(plan.name); } }}
                    data-testid={`button-select-${plan.name.toLowerCase().replace(/\s+/g, "-")}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div
                      className={`absolute inset-0 bg-linear-to-br ${plan.gradient}`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.div
                      className="absolute inset-0 bg-linear-to-br from-transparent via-white/30 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                    <span className="relative z-10">{plan.cta}</span>
                  </motion.a>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Payment Methods Notice */}
        <motion.div
          className="mt-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="bg-white rounded-2xl p-6 border border-[#C8DED6] text-center shadow-sm">
            <p className="text-[#1E3E71] text-lg mb-3 font-semibold">
              Multiple Payment Options Available
            </p>
            <p className="text-[#4A5D78] text-sm">
              We accept credit cards, MBWAY (Portugal), Bizum (Spain), and
              Revolut for your convenience. Choose your preferred payment method
              during checkout.
            </p>
          </div>
        </motion.div>

        {/* Bottom Trust Message */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 rounded-2xl border-2 border-[#1E3E71] bg-white px-6 py-4 shadow-md">
            <ShieldCheck className="w-8 h-8 shrink-0 text-[#1E3E71]" aria-hidden="true" />
            <p className="text-lg font-bold text-[#1E3E71]">5-day money-back guarantee</p>
          </div>
          <p className="mt-5 text-[#4A5D78] text-sm">
            🔒 Secure payment • 🌟 Join 200+ happy learners
          </p>
        </motion.div>
      </div>
    </section>
  );
}