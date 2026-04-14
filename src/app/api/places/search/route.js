import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");

  if (!query || query.length < 2) {
    return NextResponse.json({ places: [] });
  }

  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?` +
      new URLSearchParams({
        q: query,
        format: "json",
        addressdetails: "1",
        limit: "10",
        "accept-language": "en",
      }),
    {
      headers: {
        "User-Agent": "beentheredonethat.me",
      },
    }
  );

  const data = await res.json();

  return NextResponse.json({
    places: data.map((p) => ({
      placeId: p.place_id,
      title: p.display_name.split(",")[0],
      address: p.display_name,
      lat: parseFloat(p.lat),
      lng: parseFloat(p.lon),
      country: p.address?.country,
      city:
        p.address?.city ||
        p.address?.town ||
        p.address?.village ||
        null,
    })),
  });
}
