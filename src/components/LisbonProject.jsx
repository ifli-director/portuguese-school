"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Globe, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

// Lisbon Project is always shown first; the others rotate in the carousel.
const LISBON_PROJECT = {
  name: "Lisbon Project",
  logo: "/lisbon-project.png",
  wide: true,
  text: "Supporting migrants and refugees as they build a new life in Portugal.",
  website: "https://www.lisbonproject.org",
  instagram: "lisbonprojectassociation",
  cta: { label: "Donate Here", href: "https://donorbox.org/ifli-proudly-supports-the-lisbon-project" },
};

// Button labels and links can be changed per partner.
const PARTNERS = [
  {
    name: "AI Monsoon",
    logo: "/partners/ai-monsoon.png",
    text: "Save, organise and send your best prompts to any AI in one click.",
    website: "https://aimonsoon.com",
    cta: { label: "Contact here", href: "https://aimonsoon.com/contact" },
  },
  {
    name: "Maria Lisboa Boa",
    logo: "/partners/maria-lisboa-boa.png",
    text: "Handmade Argentinian pastries, baked in Lisbon.",
    website: "https://marialisboaboa.com",
    instagram: "marialisboaboaok",
    cta: { label: "Contact here", href: "https://wa.me/351926902411" },
  },
  {
    name: "Life in Lisboa",
    logo: "/partners/life-in-lisboa.png",
    text: "A cultural comedy show about life in Lisbon. 20% off with code IFLI20.",
    instagram: "lifeinlisboacomedy",
    cta: { label: "Get 20% off", href: "https://fienta.com/life-in-lisboa-a-cultural-comedy-show-212511/discount/IFLI20" },
  },
  {
    name: "Next Digits",
    logo: "/partners/next-digits.png",
    wide: true,
    text: "IT consultancy helping businesses build, automate and scale.",
    website: "https://www.nextdigits.ma/en",
    instagram: "nextdigits",
    cta: { label: "Contact here", href: "https://www.nextdigits.ma/en" },
  },
];

function PartnerCard({ p, featured }) {
  return (
    <div
      className={`h-full flex flex-col items-center text-center bg-white rounded-3xl p-8 shadow-[0px_20px_40px_-16px_rgba(0,0,0,0.15)] border-2 ${
        featured ? "border-[#1F6A5C]/30" : "border-gray-100"
      }`}
    >
      <div className="h-24 w-full flex items-center justify-center mb-5">
        <Image
          src={p.logo}
          alt={`${p.name} logo`}
          width={p.wide ? 240 : 120}
          height={96}
          className={`${p.wide ? "max-h-20 max-w-[200px]" : "max-h-24"} w-auto h-auto object-contain`}
        />
      </div>
      <h3 className="text-xl font-bold text-[#1E3E71] mb-2">{p.name}</h3>
      <p className="text-[#4A5D78] leading-relaxed mb-5 flex-1">{p.text}</p>
      <div className="flex items-center justify-center gap-3 mb-6 min-h-10">
        {p.website && (
          <a
            href={p.website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.name} website`}
            className="w-10 h-10 rounded-full bg-[#E5F4EF] text-[#1F6A5C] flex items-center justify-center hover:bg-[#1F6A5C] hover:text-white transition-colors"
          >
            <Globe className="w-5 h-5" />
          </a>
        )}
        {p.instagram && (
          <a
            href={`https://www.instagram.com/${p.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.name} on Instagram`}
            className="w-10 h-10 rounded-full bg-[#E5F4EF] text-[#1F6A5C] flex items-center justify-center hover:bg-[#1F6A5C] hover:text-white transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
        )}
      </div>
      <a
        href={p.cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold transition-colors ${
          featured
            ? "bg-[#1F6A5C] hover:bg-[#174F45] text-white shadow-lg"
            : "border-2 border-[#1F6A5C] text-[#1F6A5C] hover:bg-[#1F6A5C] hover:text-white"
        }`}
      >
        {p.cta.label}
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
}

export default function LisbonProject() {
  const [start, setStart] = useState(0);
  const [perView, setPerView] = useState(2);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 1024 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setStart((s) => (s + 1) % PARTNERS.length), 4500);
    return () => clearInterval(t);
  }, [paused]);

  const visible = Array.from({ length: perView }, (_, k) => PARTNERS[(start + k) % PARTNERS.length]);
  const go = (d) => setStart((s) => (s + d + PARTNERS.length) % PARTNERS.length);

  return (
    <section id="partners" className="relative py-16 md:py-24 px-6 bg-[#E5F4EF]">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div className="text-center mb-12" {...fadeInUp}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-[#1E3E71]">Our Partners</h2>
          <p className="text-xl text-[#4A5D78] max-w-2xl mx-auto leading-relaxed">
            We&apos;re proud to support - and be supported by - organisations we believe in.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-full"
          >
            <PartnerCard p={LISBON_PROJECT} featured />
          </motion.div>

          <div
            className="lg:col-span-2"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className={`grid gap-6 h-full ${perView === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((p) => (
                  <motion.div
                    key={p.name}
                    layout
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.45 }}
                    className="h-full"
                  >
                    <PartnerCard p={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

            <div className="lg:col-start-2 lg:col-span-2 flex items-center justify-center gap-4">
              <button
                onClick={() => go(-1)}
                aria-label="Previous partner"
                className="w-9 h-9 rounded-full bg-white text-[#1E3E71] shadow flex items-center justify-center hover:bg-[#1E3E71] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {PARTNERS.map((p, i) => (
                  <button
                    key={p.name}
                    onClick={() => setStart(i)}
                    aria-label={`Show ${p.name}`}
                    className={`h-2.5 rounded-full transition-all ${i === start ? "w-6 bg-[#1F6A5C]" : "w-2.5 bg-[#1F6A5C]/30"}`}
                  />
                ))}
              </div>
              <button
                onClick={() => go(1)}
                aria-label="Next partner"
                className="w-9 h-9 rounded-full bg-white text-[#1E3E71] shadow flex items-center justify-center hover:bg-[#1E3E71] hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
        </div>
      </div>
    </section>
  );
}
