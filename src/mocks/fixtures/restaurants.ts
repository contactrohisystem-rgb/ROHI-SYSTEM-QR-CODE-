import type { RestaurantContext } from "@/types/app";

export const DEMO_RESTAURANT_CONTEXT: RestaurantContext = {
  restaurant: {
    id: "rest_demo_001",
    slug: "rohi-demo",
    name: "Restaurante Demonstração ROHI",
    defaultLocale: "pt",
    supportedLocales: ["pt", "en"],
    currency: "MZN",
    status: "demo",
  },
  branch: {
    id: "branch_demo_001",
    restaurantId: "rest_demo_001",
    name: "Unidade de demonstração",
    status: "demo",
  },
};
