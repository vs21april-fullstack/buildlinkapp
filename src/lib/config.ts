// Static configuration constants for UI dropdowns and filters.
// These are product-level enumerations, not mock data.

export const allTrades = [
  "Concrete",
  "Drywall",
  "Electrical",
  "Framing",
  "HVAC",
  "Lighting",
  "Painting",
  "Roofing",
] as const;

export type Trade = (typeof allTrades)[number];

export const budgetRanges = [
  "Under $50,000",
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "$250,000 – $500,000",
  "$500,000 – $1,000,000",
  "Over $1,000,000",
] as const;
