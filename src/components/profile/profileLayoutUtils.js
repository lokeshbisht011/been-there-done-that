export const SECTION_IDS = [
  "map",
  "featured",
  "collections",
  "places",
  "activities",
  "badges",
];

export const SECTION_LABELS = {
  map: "Map",
  featured: "Featured",
  collections: "Collections",
  places: "Places visited",
  activities: "Activities",
  badges: "Badges",
};

const DEFAULT_LAYOUT = SECTION_IDS.map((id) => ({ id, visible: true }));

/**
 * Returns ordered list of { id, visible } for profile sections.
 * Uses user.profileLayout when valid; otherwise default order and visibility.
 */
export function getEffectiveLayout(user) {
  const stored = Array.isArray(user?.profileLayout) ? user.profileLayout : [];
  const byId = new Map(stored.map((s) => [s.id, s.visible]));
  const order =
    stored.length > 0 ? stored.map((s) => s.id).filter(Boolean) : SECTION_IDS;
  const missing = SECTION_IDS.filter((id) => !order.includes(id));
  const ordered = [...order, ...missing];
  return ordered.map((id) => ({
    id,
    visible: byId.has(id) ? byId.get(id) : true,
  }));
}
