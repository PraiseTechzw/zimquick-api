import { db, pool } from "../db";
import { bundles } from "../db/schema";
import { logger } from "../config/logger";

const seed = async (): Promise<void> => {
  try {
    const sampleBundles: (typeof bundles.$inferInsert)[] = [
      {
        operator: "Econet",
        bundleType: "daily",
        title: "Daily 300MB",
        description: "Economical daily starter bundle",
        amountUsd: "1.00",
        dataSize: "300MB",
        validityText: "24 hours",
        isActive: true,
        sortOrder: 1,
        badge: "Popular"
      },
      {
        operator: "Econet",
        bundleType: "weekly",
        title: "Weekly 2GB",
        description: "Affordable weekly data bundle",
        amountUsd: "4.00",
        dataSize: "2GB",
        validityText: "7 days",
        isActive: true,
        sortOrder: 2,
        badge: "Best Value"
      },
      {
        operator: "NetOne",
        bundleType: "daily",
        title: "OneFi 500MB",
        description: "NetOne daily internet",
        amountUsd: "1.25",
        dataSize: "500MB",
        validityText: "24 hours",
        isActive: true,
        sortOrder: 3
      },
      {
        operator: "Telecel",
        bundleType: "airtime",
        title: "Airtime $2",
        description: "Top up airtime",
        amountUsd: "2.00",
        validityText: "No expiry",
        isActive: true,
        sortOrder: 4
      }
    ];

    await db.insert(bundles).values(sampleBundles);
    logger.info("Sample bundles seeded");
  } catch (err) {
    logger.error({ err }, "Failed to seed bundles");
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

void seed();
