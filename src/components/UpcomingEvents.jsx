"use client";
import { useEffect, useState } from "react";
import { Calendar, Clock, ExternalLink, Video, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

const CALENDAR_URL = "https://luma.com/ifli-languages?utm_source=landing_pt&utm_medium=website&utm_campaign=winter27_demos";
const TZ = "Europe/Lisbon";

const fmt = (d, opts) => new Intl.DateTimeFormat("en-GB", { timeZone: TZ, ...opts }).format(new Date(d));

// "Free Trial | Portuguese Immersion A1" -> tag "Free Trial", title "Portuguese Immersion A1"
// "Own Your Learning: ... | IFLI & Lauren Healy" -> title "Own Your Learning: ...", subtitle "IFLI & Lauren Healy"
function splitName(name) {
  const [first, ...rest] = name.split(" | ");
  const second = rest.join(" | ");
  if (second && first.split(" ").length <= 3) return { tag: first, title: second };
  return { title: first, subtitle: second };
}

function EventCard({ ev, i }) {
  const { tag, title, subtitle } = splitName(ev.name);
  const free = ev.price === "Free";
  return (
    <motion.a
      href={ev.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col bg-white rounded-3xl shadow-sm hover:shadow-xl border border-[#1E3E71]/10 overflow-hidden text-left transition-shadow"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: 0.1 * i }}
    >
      <div className="flex items-center gap-4 bg-[#1E3E71] text-white px-6 py-4">
        <div className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-white/10 shrink-0">
          <span className="text-xs font-semibold uppercase tracking-wider leading-none">
            {fmt(ev.start, { month: "short" })}
          </span>
          <span className="text-2xl font-bold leading-tight">{fmt(ev.start, { day: "numeric" })}</span>
        </div>
        <div className="min-w-0">
          <div className="font-semibold">{fmt(ev.start, { weekday: "long" })}</div>
          <div className="text-sm text-white/80 flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {fmt(ev.start, { hour: "2-digit", minute: "2-digit" })}–{fmt(ev.end, { hour: "2-digit", minute: "2-digit" })} Lisbon time
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex gap-4 items-start">
          {ev.cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={ev.cover}
              alt=""
              loading="lazy"
              className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover shrink-0 shadow-sm"
            />
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2 mb-3">
              {tag && (
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1F6A5C] bg-[#1F6A5C]/10 rounded-full px-3 py-1">
                  {tag}
                </span>
              )}
              <span
                className={`text-xs font-semibold uppercase tracking-wider rounded-full px-3 py-1 ${
                  free ? "text-[#1F6A5C] bg-[#E5F4EF]" : "text-[#C2410C] bg-[#FF8A5C]/15"
                }`}
              >
                {ev.price}
              </span>
            </div>
            <h3 className="text-xl font-bold text-[#1E3E71] leading-snug">{title}</h3>
            {subtitle && <p className="text-[#4A5D78] mt-1">{subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#4A5D78] mt-3">
          <Video className="w-4 h-4" /> Online · Google Meet
        </div>
        <div className="mt-auto pt-5 inline-flex items-center gap-2 font-semibold text-[#1F6A5C] group-hover:gap-3 transition-all">
          Save my spot <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.a>
  );
}

export default function UpcomingEvents() {
  const [events, setEvents] = useState(null);

  useEffect(() => {
    fetch("/api/events")
      .then((r) => r.json())
      .then((d) => setEvents(d.events || []))
      .catch(() => setEvents([]));
  }, []);

  return (
    <section
      id="upcoming-events"
      className="relative py-16 md:py-24 px-6 bg-[#F5F6F7] overflow-hidden"
      data-testid="section-upcoming-events"
    >
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#1F6A5C]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-[#FF8A5C]/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        <motion.div {...fadeInUp}>
          <div className="inline-flex items-center gap-2 text-[#1F6A5C] mb-4">
            <Calendar className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">Upcoming Events</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-[#1E3E71]">Join Us Live</h2>
          <p className="text-xl text-[#4A5D78] mb-10 max-w-2xl mx-auto leading-relaxed">
            Live sessions, workshops & free taster classes - join us online.
          </p>
        </motion.div>

        {events === null ? (
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[0, 1, 2].map((k) => (
              <div key={k} className="h-72 rounded-3xl bg-white/70 animate-pulse" />
            ))}
          </div>
        ) : events.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {events.map((ev, i) => (
              <EventCard key={ev.url} ev={ev} i={i} />
            ))}
          </div>
        ) : (
          <p className="text-[#1E3E71] text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            New events are announced regularly - browse the calendar and save your spot.
          </p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href={CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1F6A5C] hover:bg-[#174F45] text-white font-semibold rounded-full transition-colors shadow-lg hover:shadow-xl"
          >
            Book a free live online demo
            <ExternalLink className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
