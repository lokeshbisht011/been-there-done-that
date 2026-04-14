"use client";

import { ProfileStats } from "./ProfileStats";
import { SocialLinks } from "./SocialLinks";
import { ProfileBadges } from "./ProfileBadges";
import Image from "next/image";
import { MapPin, Compass, Palette } from "lucide-react";

export default function ProfileHeader({ user, isOwner }) {
  if (!user) return null;

  const hasMeta = user.homeBase || user.currentlyIn || user.travelStyle;
  const accentStyle = user.accentColor
    ? { borderColor: user.accentColor, color: user.accentColor }
    : {};

  return (
    <section className="relative">
      {/* Banner with overlay */}
      <div className="relative h-[220px] sm:h-[280px] w-full overflow-hidden">
        {user.bannerImage ? (
          <Image
            src={user.bannerImage}
            alt={`${user.name} banner`}
            fill
            priority
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-muted" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      <div className="container relative max-w-5xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:items-start -mt-16">
          <div className="order-2 sm:order-1 flex justify-center sm:justify-start sm:pt-24">
            <ProfileStats user={user} align="left" />
          </div>

          <div className="order-1 sm:order-2 flex flex-col items-center">
            <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-background bg-muted shadow-lg">
              {user.avatar && (
                <Image
                  src={user.avatar}
                  alt={user.name ?? "Profile"}
                  fill
                  className="object-cover"
                />
              )}
            </div>

            <div className="mt-4 text-center">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {user.name ?? "Traveler"}
              </h1>

              {user.username && (
                <p className="mt-1 text-sm text-muted-foreground">
                  @{user.username}
                </p>
              )}

              {user.tagline && (
                <p className="mx-auto mt-2 max-w-xl text-sm font-medium text-foreground/90">
                  {user.tagline}
                </p>
              )}

              {user.bio && (
                <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                  {user.bio}
                </p>
              )}

              {hasMeta && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  {user.homeBase && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full border bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur"
                      style={accentStyle}
                    >
                      <MapPin className="h-3 w-3" />
                      {user.homeBase}
                    </span>
                  )}
                  {user.currentlyIn && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full border bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur"
                      style={accentStyle}
                    >
                      <Compass className="h-3 w-3" />
                      {user.currentlyIn}
                    </span>
                  )}
                  {user.travelStyle && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full border bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur"
                      style={accentStyle}
                    >
                      <Palette className="h-3 w-3" />
                      {user.travelStyle}
                    </span>
                  )}
                </div>
              )}

              {((user.featuredPlaceIds && user.featuredPlaceIds.length > 0) ||
                (user.featuredActivityIds && user.featuredActivityIds.length > 0)) && (
                <p className="mt-3 text-xs text-muted-foreground">
                  Featured adventures below
                </p>
              )}
            </div>
          </div>

          <div className="order-3 flex flex-col items-center sm:items-end gap-3 sm:pt-24">
            <SocialLinks socials={user.socials || []} />
            <ProfileBadges badges={user.badges || []} />
          </div>
        </div>
      </div>
    </section>
  );
}
