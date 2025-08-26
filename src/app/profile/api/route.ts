import { cookies, headers } from "next/headers";

export async function GET() {
  const headersList = await headers();
  console.log(headersList.get("authorization"));

  const cookieStore = await cookies();
  cookieStore.set("theme", "dark");
  console.log(cookieStore.get("theme"));

  return new Response("<a href='https://www.lemontree.se'>Lemontree</a>", {
    headers: { "Content-Type": "text/html" },
  });
}
