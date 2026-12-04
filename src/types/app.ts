export type Locale = "pt" | "en";
export type StaffRole = "manager" | "waiter" | "kitchen";
export type RestaurantSummary = {
  id: string;
  slug: string;
  name: string;
  defaultLocale: Locale;
  supportedLocales: Locale[];
  currency: "MZN";
  status: "demo";
};
export type BranchSummary = { id: string; restaurantId: string; name: string; status: "demo" };
export type RestaurantContext = { restaurant: RestaurantSummary; branch: BranchSummary | null };
export type StateKind = "loading" | "empty" | "error" | "offline" | "confirmation" | "not-found";
