import PlacePageClient from "@/components/place/PlacePageClient";
import { notFound } from "next/navigation";

async function getPlace(username, slug) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/places/${username}/${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) return null;
  return res.json();
}

export default async function PlacePage({ params }) {
  const { slug, username } = await params;
  const data = await getPlace(username, slug);

  if (!data) notFound();

  const { place, isOwner } = data;

  return (
    <PlacePageClient
      initialPlace={place}
      isOwner={isOwner}
    />
  );
}
