import ActivityPageClient from "@/components/activity/ActivityPageClient";
import { notFound } from "next/navigation";

async function getActivity(username, slug) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/activities/${username}/${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) return null;
  return res.json();
}

export default async function ActivityPage({ params }) {
  const { username, slug } = await params;
  const data = await getActivity(username, slug);

  if (!data) notFound();

  const { activity, isOwner } = data;

  return <ActivityPageClient initialActivity={activity} isOwner={isOwner} />;
}
