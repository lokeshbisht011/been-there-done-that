import { MapPin, Mountain, Globe } from "lucide-react";

export default function ExampleProfile() {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-brand/20 flex items-center justify-center font-semibold text-brand">
          LB
        </div>
        <div>
          <p className="font-medium">Lokesh Bisht</p>
          <p className="text-sm text-muted-foreground">
            Traveller • Adventure seeker
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3 text-center text-sm">
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="font-semibold text-foreground">18</p>
          <p className="text-muted-foreground">Countries</p>
        </div>
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="font-semibold text-foreground">42</p>
          <p className="text-muted-foreground">Cities</p>
        </div>
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="font-semibold text-foreground">27</p>
          <p className="text-muted-foreground">Experiences</p>
        </div>
      </div>

      {/* Highlights */}
      <div className="mt-6 space-y-3 text-sm">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-brand" />
          <span>Backpacked across Himachal</span>
        </div>
        <div className="flex items-center gap-2">
          <Mountain className="h-4 w-4 text-brand" />
          <span>Completed Kedarkantha trek</span>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-brand" />
          <span>Solo trip to Vietnam</span>
        </div>
      </div>
    </div>
  );
}
