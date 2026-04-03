import { Router } from "express";
import authRoutes from "../modules/auth/auth.route";
import usersRoutes from "../modules/users/users.route";
import devicesRoutes from "../modules/devices/devices.route";
import contactsRoutes from "../modules/contacts/contacts.route";
import bundlesRoutes from "../modules/bundles/bundles.route";
import transactionsRoutes from "../modules/transactions/transactions.route";
import activityRoutes from "../modules/activity/activity.route";
import settingsRoutes from "../modules/settings/settings.route";
import telemetryRoutes from "../modules/telemetry/telemetry.route";
import adminRoutes from "../modules/admin/admin.route";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", usersRoutes);
router.use("/devices", devicesRoutes);
router.use("/contacts", contactsRoutes);
router.use("/bundles", bundlesRoutes);
router.use("/transactions", transactionsRoutes);
router.use("/activity", activityRoutes);
router.use("/settings", settingsRoutes);
router.use("/telemetry", telemetryRoutes);
router.use("/admin", adminRoutes);

export default router;
