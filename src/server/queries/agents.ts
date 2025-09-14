import { cache } from "react";
import { db } from "~/server/db";
import { users, userRoles } from "~/server/db/vestaschema";
import { eq, and } from "drizzle-orm";

/**
 * Get the admin agent ID for property listing assignment
 * Returns the specific admin user who will handle initial property distribution
 */
export const getAdminAgent = cache(async (): Promise<string> => {
  try {
    const [adminAgent] = await db
      .select({ id: users.id })
      .from(users)
      .leftJoin(userRoles, eq(users.id, userRoles.userId))
      .where(
        and(
          eq(users.id, "CoRtMBo1GtjvJd1y0JHHN6Nr8Ms99yYm"),
          eq(userRoles.roleId, 3n) // BigInt for role_id = 3
        )
      )
      .limit(1);

    if (!adminAgent) {
      throw new Error(
        "Admin agent not found or does not have correct role permissions"
      );
    }

    return adminAgent.id;
  } catch (error) {
    console.error("Failed to get admin agent:", error);
    throw new Error(
      `Unable to assign listing to admin agent: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );
  }
});