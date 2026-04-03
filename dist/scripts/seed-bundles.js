"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = require("../db");
const schema_1 = require("../db/schema");
const logger_1 = require("../config/logger");
const seed = async () => {
    try {
        const sampleBundles = [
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
        await db_1.db.insert(schema_1.bundles).values(sampleBundles);
        logger_1.logger.info("Sample bundles seeded");
    }
    catch (err) {
        logger_1.logger.error({ err }, "Failed to seed bundles");
        process.exitCode = 1;
    }
    finally {
        await db_1.pool.end();
    }
};
void seed();
