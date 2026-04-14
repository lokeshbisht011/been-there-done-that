"use client";

import { useState } from "react";
import ProfileHeader from "@/components/profile/ProfileHeader";
import PlacesVisitedSection from "@/components/profile/PlacesVisitedSection";
import ActivitiesSection from "@/components/profile/ActivitiesSection";
import MapSection from "@/components/profile/MapSection";
import FeaturedStrip from "@/components/profile/FeaturedStrip";
import CollectionsSection from "@/components/profile/CollectionsSection";
import { ProfileBadges } from "@/components/profile/ProfileBadges";
import EditProfileButton from "@/components/profile/EditProfileButton";
import CustomizeProfileModal from "@/components/profile/CustomizeProfileModal";
import { getEffectiveLayout } from "@/components/profile/profileLayoutUtils";
import { LayoutGrid } from "lucide-react";

export default function ProfileClient({ initialUser, isOwner, username }) {
  const [user, setUser] = useState(initialUser);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  const handleUserUpdate = (updatedFields) => {
    setUser((prev) => ({
      ...prev,
      ...updatedFields,
    }));
  };

  const layout = getEffectiveLayout(user);

  const sectionMap = {
    map: (
      <MapSection
        key="map"
        username={username}
        places={user.places}
        activities={user.activities}
      />
    ),
    featured: (
      <FeaturedStrip
        key="featured"
        user={user}
        username={username}
        isOwner={isOwner}
        onUpdate={handleUserUpdate}
      />
    ),
    collections: (
      <CollectionsSection
        key="collections"
        user={user}
        isOwner={isOwner}
        onUpdate={handleUserUpdate}
      />
    ),
    places: (
      <PlacesVisitedSection
        key="places"
        username={username}
        places={user.places}
        isOwner={isOwner}
      />
    ),
    activities: (
      <ActivitiesSection
        key="activities"
        username={username}
        activities={user.activities}
        isOwner={isOwner}
      />
    ),
    badges: (
      <section key="badges" className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight">Badges</h2>
        <ProfileBadges badges={user.badges || []} />
      </section>
    ),
  };

  return (
    <div className="max-w-5xl mx-auto border-l border-r border-b rounded-b-lg pb-16">
      {isOwner && (
        <>
          <EditProfileButton user={user} onChange={handleUserUpdate} />
          <button
            type="button"
            onClick={() => setCustomizeOpen(true)}
            className="fixed bottom-6 right-24 z-50 flex items-center gap-2 rounded-full border bg-background px-4 py-3 text-sm shadow-lg transition hover:bg-muted active:scale-95"
            aria-label="Customize profile sections"
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden sm:inline">Customize profile</span>
          </button>
          <CustomizeProfileModal
            open={customizeOpen}
            onOpenChange={setCustomizeOpen}
            user={user}
            onSave={handleUserUpdate}
          />
        </>
      )}

      <ProfileHeader user={user} isOwner={isOwner} />

      <div className="container max-w-5xl space-y-10 md:mt-8">
        {layout
          .filter((s) => s.visible)
          .map((s) => sectionMap[s.id])
          .filter(Boolean)}
      </div>
    </div>
  );
}
