# Premium Profile Personalization – QA Checklist

Manual verification for the premium profile feature set.

## Data & API

- [ ] **Profile PATCH** – Update tagline, homeBase, currentlyIn, travelStyle, accentColor, themePreset via `/api/profile` (PATCH). Response includes new fields.
- [ ] **Avatar / banner** – Setting `avatar` and `bannerImage` (or legacy `profilePicture` / `coverPicture`) persists and appears on profile.
- [ ] **Featured API** – POST `/api/profile/featured` with `featuredPlaceIds` and/or `featuredActivityIds` (max 12 each, 24-char ids). Returns updated arrays.
- [ ] **Collections CRUD** – GET list, POST create (title required), PATCH/DELETE `/api/profile/collections/[id]` with auth. itemRefs as `[{ type: 'place'|'activity', id }]`.

## Profile page (public)

- [ ] New fields (tagline, homeBase, currentlyIn, travelStyle, accentColor) appear when set.
- [ ] Header shows tagline under name; meta row shows home base, currently in, travel style with optional accent color on chips.
- [ ] Sections render in default order: Map, Featured, Collections, Places, Activities, Badges.
- [ ] Featured strip shows featured places and activities (cards) when set; hidden when empty for non-owner.
- [ ] Collections section shows collection cards (title, description, cover, item count); hidden when empty for non-owner.

## Profile page (owner)

- [ ] “Edit Profile” and “Customize profile” buttons visible.
- [ ] **Featured** – “Edit” opens modal; check places/activities (max 12 each); Save updates strip and persists.
- [ ] **Collections** – “Add” opens editor (title, description, cover URL, place/activity checkboxes). Create/update/delete persists; list refreshes.
- [ ] **Customize profile** – Modal lists sections; drag to reorder and eye icon toggles visibility. Save updates section order/visibility and persists.

## Layout engine

- [ ] With no `profileLayout` in DB, default order and all sections visible.
- [ ] After saving custom order/visibility from Customize modal, profile reflects new order and hides unchecked sections.
- [ ] Invalid or partial `profileLayout` from DB is merged with defaults (missing sections appended, visibility default true).

## Edge cases

- [ ] Accent color: hex only (e.g. `#0ea5e9`); invalid values not applied.
- [ ] themePreset: only ocean, desert, forest, midnight, vintage accepted.
- [ ] Featured/collections APIs return 401 when not authenticated.
- [ ] Collection PATCH/DELETE returns 403/404 when collection belongs to another user.
