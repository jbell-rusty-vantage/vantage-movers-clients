import { lookup } from "zipcodes";

export function GET(request: Request) {
  const prefix = new URL(request.url).searchParams.get("prefix");
  if (!prefix || !/^\d{3}$/.test(prefix)) {
    return Response.json({ error: "Enter a three-digit ZIP prefix." }, { status: 400 });
  }

  const suggestions = [];
  for (let suffix = 0; suffix < 100; suffix++) {
    const zip = prefix + String(suffix).padStart(2, "0");
    const match = lookup(zip);
    if (match) suggestions.push({ zip, region: `${match.city}, ${match.state}` });
  }
  return Response.json({ suggestions }, {
    headers: { "Cache-Control": "public, max-age=86400" },
  });
}
