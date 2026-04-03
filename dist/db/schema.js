"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditLogs = exports.telemetryEvents = exports.userSettings = exports.activityLogs = exports.transactionIntents = exports.bundles = exports.contacts = exports.devices = exports.passwordResetTokens = exports.refreshTokens = exports.users = exports.telemetrySeverityEnum = exports.transactionStatusEnum = exports.operationTypeEnum = exports.bundleTypeEnum = exports.roleEnum = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
const drizzle_orm_1 = require("drizzle-orm");
exports.roleEnum = (0, pg_core_1.pgEnum)("role", ["user", "admin"]);
exports.bundleTypeEnum = (0, pg_core_1.pgEnum)("bundle_type", ["airtime", "daily", "weekly", "monthly", "night", "social", "other"]);
exports.operationTypeEnum = (0, pg_core_1.pgEnum)("operation_type", ["send_money", "buy_airtime", "buy_data", "check_balance"]);
exports.transactionStatusEnum = (0, pg_core_1.pgEnum)("transaction_status", ["pending", "initiated", "success", "failed", "cancelled", "timeout"]);
exports.telemetrySeverityEnum = (0, pg_core_1.pgEnum)("telemetry_severity", ["debug", "info", "warn", "error", "fatal"]);
exports.users = (0, pg_core_1.pgTable)("users", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    fullName: (0, pg_core_1.varchar)("full_name", { length: 120 }).notNull(),
    email: (0, pg_core_1.varchar)("email", { length: 255 }).notNull(),
    phoneNumber: (0, pg_core_1.varchar)("phone_number", { length: 20 }),
    passwordHash: (0, pg_core_1.text)("password_hash").notNull(),
    country: (0, pg_core_1.varchar)("country", { length: 80 }).notNull().default("Zimbabwe"),
    preferredCurrency: (0, pg_core_1.varchar)("preferred_currency", { length: 8 }).notNull().default("USD"),
    avatarUrl: (0, pg_core_1.text)("avatar_url"),
    role: (0, exports.roleEnum)("role").notNull().default("user"),
    tokenVersion: (0, pg_core_1.integer)("token_version").notNull().default(0),
    lastLoginAt: (0, pg_core_1.timestamp)("last_login_at", { withTimezone: true }),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)("updated_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    emailUnique: (0, pg_core_1.uniqueIndex)("users_email_unique").on(table.email),
    phoneUnique: (0, pg_core_1.uniqueIndex)("users_phone_unique").on(table.phoneNumber),
    roleIdx: (0, pg_core_1.index)("users_role_idx").on(table.role)
}));
exports.refreshTokens = (0, pg_core_1.pgTable)("refresh_tokens", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)("user_id").notNull().references(() => exports.users.id, { onDelete: "cascade" }),
    tokenHash: (0, pg_core_1.text)("token_hash").notNull(),
    expiresAt: (0, pg_core_1.timestamp)("expires_at", { withTimezone: true }).notNull(),
    revokedAt: (0, pg_core_1.timestamp)("revoked_at", { withTimezone: true }),
    replacedByTokenId: (0, pg_core_1.uuid)("replaced_by_token_id"),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    userIdx: (0, pg_core_1.index)("refresh_tokens_user_idx").on(table.userId),
    tokenHashUnique: (0, pg_core_1.uniqueIndex)("refresh_tokens_token_hash_unique").on(table.tokenHash),
    expiresIdx: (0, pg_core_1.index)("refresh_tokens_expires_idx").on(table.expiresAt)
}));
exports.passwordResetTokens = (0, pg_core_1.pgTable)("password_reset_tokens", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)("user_id").notNull().references(() => exports.users.id, { onDelete: "cascade" }),
    tokenHash: (0, pg_core_1.text)("token_hash").notNull(),
    otpCode: (0, pg_core_1.varchar)("otp_code", { length: 10 }).notNull(),
    expiresAt: (0, pg_core_1.timestamp)("expires_at", { withTimezone: true }).notNull(),
    usedAt: (0, pg_core_1.timestamp)("used_at", { withTimezone: true }),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    userIdx: (0, pg_core_1.index)("password_reset_tokens_user_idx").on(table.userId),
    tokenHashUnique: (0, pg_core_1.uniqueIndex)("password_reset_tokens_token_hash_unique").on(table.tokenHash),
    otpIdx: (0, pg_core_1.index)("password_reset_tokens_otp_idx").on(table.otpCode)
}));
exports.devices = (0, pg_core_1.pgTable)("devices", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    deviceId: (0, pg_core_1.varchar)("device_id", { length: 255 }).notNull(),
    userId: (0, pg_core_1.uuid)("user_id").notNull().references(() => exports.users.id, { onDelete: "cascade" }),
    deviceName: (0, pg_core_1.varchar)("device_name", { length: 120 }).notNull(),
    manufacturer: (0, pg_core_1.varchar)("manufacturer", { length: 120 }).notNull(),
    model: (0, pg_core_1.varchar)("model", { length: 120 }).notNull(),
    androidVersion: (0, pg_core_1.varchar)("android_version", { length: 30 }).notNull(),
    appVersion: (0, pg_core_1.varchar)("app_version", { length: 30 }).notNull(),
    simCount: (0, pg_core_1.integer)("sim_count").notNull().default(1),
    activeSimSlot: (0, pg_core_1.integer)("active_sim_slot"),
    pushToken: (0, pg_core_1.text)("push_token"),
    revokedAt: (0, pg_core_1.timestamp)("revoked_at", { withTimezone: true }),
    lastSeenAt: (0, pg_core_1.timestamp)("last_seen_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)("updated_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    userIdx: (0, pg_core_1.index)("devices_user_idx").on(table.userId),
    userDeviceUnique: (0, pg_core_1.uniqueIndex)("devices_user_device_unique").on(table.userId, table.deviceId),
    activeIdx: (0, pg_core_1.index)("devices_revoked_idx").on(table.revokedAt)
}));
exports.contacts = (0, pg_core_1.pgTable)("contacts", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)("user_id").notNull().references(() => exports.users.id, { onDelete: "cascade" }),
    contactName: (0, pg_core_1.varchar)("contact_name", { length: 120 }).notNull(),
    phoneNumber: (0, pg_core_1.varchar)("phone_number", { length: 20 }).notNull(),
    networkProvider: (0, pg_core_1.varchar)("network_provider", { length: 40 }),
    isFavorite: (0, pg_core_1.boolean)("is_favorite").notNull().default(false),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)("updated_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    userIdx: (0, pg_core_1.index)("contacts_user_idx").on(table.userId),
    recentIdx: (0, pg_core_1.index)("contacts_recent_idx").on(table.userId, table.updatedAt)
}));
exports.bundles = (0, pg_core_1.pgTable)("bundles", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    operator: (0, pg_core_1.varchar)("operator", { length: 40 }).notNull(),
    bundleType: (0, exports.bundleTypeEnum)("bundle_type").notNull(),
    title: (0, pg_core_1.varchar)("title", { length: 150 }).notNull(),
    description: (0, pg_core_1.text)("description").notNull(),
    amountUsd: (0, pg_core_1.decimal)("amount_usd", { precision: 10, scale: 2 }).notNull(),
    dataSize: (0, pg_core_1.varchar)("data_size", { length: 40 }),
    validityText: (0, pg_core_1.varchar)("validity_text", { length: 80 }).notNull(),
    isActive: (0, pg_core_1.boolean)("is_active").notNull().default(true),
    sortOrder: (0, pg_core_1.integer)("sort_order").notNull().default(0),
    badge: (0, pg_core_1.varchar)("badge", { length: 40 }),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)("updated_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    operatorTypeIdx: (0, pg_core_1.index)("bundles_operator_type_idx").on(table.operator, table.bundleType),
    activeSortIdx: (0, pg_core_1.index)("bundles_active_sort_idx").on(table.isActive, table.sortOrder)
}));
exports.transactionIntents = (0, pg_core_1.pgTable)("transaction_intents", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)("user_id").notNull().references(() => exports.users.id, { onDelete: "cascade" }),
    deviceId: (0, pg_core_1.uuid)("device_id").references(() => exports.devices.id, { onDelete: "set null" }),
    operationType: (0, exports.operationTypeEnum)("operation_type").notNull(),
    operator: (0, pg_core_1.varchar)("operator", { length: 40 }).notNull(),
    simSlot: (0, pg_core_1.integer)("sim_slot"),
    recipientNumber: (0, pg_core_1.varchar)("recipient_number", { length: 20 }),
    amount: (0, pg_core_1.decimal)("amount", { precision: 10, scale: 2 }),
    bundleId: (0, pg_core_1.uuid)("bundle_id").references(() => exports.bundles.id, { onDelete: "set null" }),
    status: (0, exports.transactionStatusEnum)("status").notNull().default("pending"),
    failureReason: (0, pg_core_1.text)("failure_reason"),
    clientReference: (0, pg_core_1.varchar)("client_reference", { length: 100 }).notNull(),
    serverReference: (0, pg_core_1.varchar)("server_reference", { length: 100 }).notNull(),
    metadata: (0, pg_core_1.jsonb)("metadata").$type().notNull().default((0, drizzle_orm_1.sql) `'{}'::jsonb`),
    initiatedAt: (0, pg_core_1.timestamp)("initiated_at", { withTimezone: true }).notNull().defaultNow(),
    completedAt: (0, pg_core_1.timestamp)("completed_at", { withTimezone: true })
}, (table) => ({
    userIdx: (0, pg_core_1.index)("transaction_intents_user_idx").on(table.userId),
    statusIdx: (0, pg_core_1.index)("transaction_intents_status_idx").on(table.status),
    initiatedIdx: (0, pg_core_1.index)("transaction_intents_initiated_idx").on(table.initiatedAt),
    clientRefUnique: (0, pg_core_1.uniqueIndex)("transaction_intents_client_ref_unique").on(table.userId, table.clientReference),
    serverRefUnique: (0, pg_core_1.uniqueIndex)("transaction_intents_server_ref_unique").on(table.serverReference)
}));
exports.activityLogs = (0, pg_core_1.pgTable)("activity_logs", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)("user_id").notNull().references(() => exports.users.id, { onDelete: "cascade" }),
    action: (0, pg_core_1.text)("action").notNull(),
    category: (0, pg_core_1.varchar)("category", { length: 40 }).notNull(),
    context: (0, pg_core_1.jsonb)("context").$type().notNull().default((0, drizzle_orm_1.sql) `'{}'::jsonb`),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    userCreatedIdx: (0, pg_core_1.index)("activity_logs_user_created_idx").on(table.userId, table.createdAt)
}));
exports.userSettings = (0, pg_core_1.pgTable)("user_settings", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)("user_id").notNull().references(() => exports.users.id, { onDelete: "cascade" }),
    darkMode: (0, pg_core_1.boolean)("dark_mode").notNull().default(false),
    notificationsEnabled: (0, pg_core_1.boolean)("notifications_enabled").notNull().default(true),
    biometricEnabled: (0, pg_core_1.boolean)("biometric_enabled").notNull().default(false),
    defaultSimSlot: (0, pg_core_1.integer)("default_sim_slot").notNull().default(1),
    preferredOperator: (0, pg_core_1.varchar)("preferred_operator", { length: 40 }),
    lowDataMode: (0, pg_core_1.boolean)("low_data_mode").notNull().default(false),
    language: (0, pg_core_1.varchar)("language", { length: 10 }).notNull().default("en"),
    quickActionsOrder: (0, pg_core_1.jsonb)("quick_actions_order").$type().notNull().default((0, drizzle_orm_1.sql) `'[]'::jsonb`),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)("updated_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    userUnique: (0, pg_core_1.uniqueIndex)("user_settings_user_unique").on(table.userId)
}));
exports.telemetryEvents = (0, pg_core_1.pgTable)("telemetry_events", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)("user_id").references(() => exports.users.id, { onDelete: "set null" }),
    deviceId: (0, pg_core_1.uuid)("device_id").references(() => exports.devices.id, { onDelete: "set null" }),
    eventType: (0, pg_core_1.varchar)("event_type", { length: 80 }).notNull(),
    severity: (0, exports.telemetrySeverityEnum)("severity").notNull().default("info"),
    message: (0, pg_core_1.text)("message").notNull(),
    errorCode: (0, pg_core_1.varchar)("error_code", { length: 50 }),
    context: (0, pg_core_1.jsonb)("context").$type().notNull().default((0, drizzle_orm_1.sql) `'{}'::jsonb`),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    eventIdx: (0, pg_core_1.index)("telemetry_events_type_idx").on(table.eventType),
    severityIdx: (0, pg_core_1.index)("telemetry_events_severity_idx").on(table.severity),
    createdIdx: (0, pg_core_1.index)("telemetry_events_created_idx").on(table.createdAt)
}));
exports.auditLogs = (0, pg_core_1.pgTable)("audit_logs", {
    id: (0, pg_core_1.uuid)("id").primaryKey().defaultRandom(),
    userId: (0, pg_core_1.uuid)("user_id").references(() => exports.users.id, { onDelete: "set null" }),
    action: (0, pg_core_1.varchar)("action", { length: 120 }).notNull(),
    resource: (0, pg_core_1.varchar)("resource", { length: 80 }).notNull(),
    resourceId: (0, pg_core_1.varchar)("resource_id", { length: 80 }),
    ipAddress: (0, pg_core_1.varchar)("ip_address", { length: 100 }),
    userAgent: (0, pg_core_1.text)("user_agent"),
    metadata: (0, pg_core_1.jsonb)("metadata").$type().notNull().default((0, drizzle_orm_1.sql) `'{}'::jsonb`),
    createdAt: (0, pg_core_1.timestamp)("created_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => ({
    actionIdx: (0, pg_core_1.index)("audit_logs_action_idx").on(table.action),
    createdIdx: (0, pg_core_1.index)("audit_logs_created_idx").on(table.createdAt)
}));
