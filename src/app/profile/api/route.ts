import { headers } from "next/headers";

export async function GET() {
  const headersList = await headers();
  console.log(headersList.get("authorization"));
  return new Response("<a href='https://www.lemontree.se'>Lemontree</a>", {
    headers: { "Content-Type": "text/html" },
  });
}
