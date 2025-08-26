export const dynamic = "force-static"; // caches the response (in prod mode)
export const revalidate = 5; //revalidates every 5 sec

export async function GET() {
  return Response.json({ time: new Date().toLocaleTimeString() });
}
