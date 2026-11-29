// Reads upcoming events from the public IFLI Luma calendar.
export const LUMA_CALENDAR_ID = "cal-ALD4ESReEtrOYZN";
export const LUMA_CALENDAR_URL = "https://luma.com/ifli-languages";

// Sample data used only when LUMA_MOCK=1 (local previews without network access).
const MOCK = [
  { name: "Own Your Learning: How to Build Language Habits That Last | IFLI & Lauren Healy", start_at: "2026-12-12T15:00:00.000Z", end_at: "2026-12-12T16:30:00.000Z", url: "ccc2sypx", price: 2000 },
  { name: "Sessão Gratuita | Imersão em Inglês A1", start_at: "2026-12-15T18:00:00.000Z", end_at: "2026-12-15T19:00:00.000Z", url: "fls2gwi1" },
  { name: "Free Trial | Portuguese Immersion A1", start_at: "2026-12-15T19:15:00.000Z", end_at: "2026-12-15T20:15:00.000Z", url: "t5v4ev4p" },
  { name: "Sessão Gratuita | Imersão em Inglês A2", start_at: "2026-12-16T18:00:00.000Z", end_at: "2026-12-16T19:00:00.000Z", url: "t27tarpv" },
  { name: "Free Trial | Portuguese Immersion A2", start_at: "2026-12-16T19:15:00.000Z", end_at: "2026-12-16T20:15:00.000Z", url: "216th3vr" },
];

function normalise(entry) {
  const ev = entry.event || entry;
  const cents = entry.ticket_info?.price?.cents ?? entry.price ?? null;
  const free = entry.ticket_info ? entry.ticket_info.is_free : !cents;
  return {
    name: ev.name,
    start: ev.start_at,
    end: ev.end_at,
    url: `https://luma.com/${ev.url}`,
    price: free || !cents ? "Free" : `€${Math.round(cents / 100)}`,
    online: (ev.location_type || "online") !== "offline",
    cover: ev.cover_url
      ? ev.cover_url.replace(
          "images.lumacdn.com/",
          "images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,quality=80,width=112,height=112/"
        )
      : null,
  };
}

// site: "pt" shows Portuguese events, "en" shows English ones; general events show on both.
export async function getUpcomingEvents(site, limit = 3) {
  let entries;
  if (process.env.LUMA_MOCK === "1") {
    entries = MOCK;
  } else {
    const res = await fetch(
      `https://api.lu.ma/calendar/get-items?calendar_api_id=${LUMA_CALENDAR_ID}&period=future&pagination_limit=30`,
      { next: { revalidate: 900 }, headers: { accept: "application/json", "user-agent": "Mozilla/5.0 (compatible; IFLI-website)" } }
    );
    if (!res.ok) throw new Error(`Luma ${res.status}: ${(await res.text()).slice(0, 200)}`);
    entries = (await res.json()).entries || [];
  }
  const isPT = (n) => /portugu/i.test(n);
  const isEN = (n) => /ingl[eê]s|english/i.test(n);
  return entries
    .map(normalise)
    .filter((e) => new Date(e.end) > new Date())
    .filter((e) => (site === "pt" ? !isEN(e.name) || isPT(e.name) : !isPT(e.name) || isEN(e.name)))
    .sort((a, b) => new Date(a.start) - new Date(b.start))
    .slice(0, limit);
}
