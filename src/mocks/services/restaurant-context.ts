import { DEMO_RESTAURANT_CONTEXT } from "@/mocks/fixtures/restaurants";
import type { RestaurantContext } from "@/types/app";

export interface RestaurantContextService {
  getBySlug(slug: string): Promise<RestaurantContext | null>;
}

/**
 * Deterministic frontend-only service. The special error slug exists solely to
 * demonstrate a safe service-error state; it contains no restaurant data.
 */
export const mockRestaurantContextService: RestaurantContextService = {
  async getBySlug(slug) {
    if (slug === "rohi-demo-error") {
      throw new Error("Synthetic context-service failure");
    }
    if (slug !== DEMO_RESTAURANT_CONTEXT.restaurant.slug) {
      return null;
    }
    return DEMO_RESTAURANT_CONTEXT;
  },
};
