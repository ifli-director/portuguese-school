import { getUpcomingEvents } from "@/lib/luma";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const events = await getUpcomingEvents("pt", 3);
    return Response.json(
      { events },
      { headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600" } }
    );
  } catch (err) {
    const debug = new URL(request.url).searchParams.has("debug");
    return Response.json({ events: [], ...(debug && { error: String(err) }) });
  }
}
