import { getUpcomingEvents } from "@/lib/luma";

export const revalidate = 900;

export async function GET() {
  try {
    const events = await getUpcomingEvents("pt", 3);
    return Response.json({ events });
  } catch {
    return Response.json({ events: [] });
  }
}
