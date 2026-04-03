import {
  boolean,
  decimal,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const roleEnum = pgEnum("role", ["user", "admin"]);
export const bundleTypeEnum = pgEnum("bundle_type", ["airtime", "daily", "weekly", "monthly", "night", "social", "other"]);
export const operationTypeEnum = pgEnum("operation_type", ["send_money", "buy_airtime", "buy_data", "check_balance"]);
export const transactionStatusEnum = pgEnum("transaction_status", ["pending", "initiated", "success", "failed", "cancelled", "timeout"]);
export const telemetrySeverityEnum = pgEnum("telemetry_severity", ["debug", "info", "warn", "error", "fatal"]);

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    phoneNumber: varchar("phone_number", { length: 20 }),
    passwordHash: text("password_hash").notNull(),
    country: varchar("country", { length: 80 }).notNull().default("Zimbabwe"),
    preferredCurrency: varchar("preferred_currency", { length: 8 }).notNull().default("USD"),
    avatarUrl: text("avatar_url"),
    role: roleEnum("role").notNull().default("user"),
    tokenVersion: integer("token_version").notNull().default(0),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    emailUnique: uniqueIndex("users_email_unique").on(table.email),
    phoneUnique: uniqueIndex("users_phone_unique").on(table.phoneNumber),
    roleIdx: index("users_role_idx").on(table.role)
  })
);

export const refreshTokens = pgTable(
  "refresh_tokens",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    tokenHash: text("token_hash").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    replacedByTokenId: uuid("replaced_by_token_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    userIdx: index("refresh_tokens_user_idx").on(table.userId),
    tokenHashUnique: uniqueIndex("refresh_tokens_token_hash_unique").on(table.tokenHash),
    expiresIdx: index("refresh_tokens_expires_idx").on(table.expiresAt)
  })
);

export const passwordResetTokens = pgTable(
  "password_reset_tokens",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    tokenHash: text("token_hash").notNull(),
    otpCode: varchar("otp_code", { length: 10 }).notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    usedAt: timestamp("used_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    userIdx: index("password_reset_tokens_user_idx").on(table.userId),
    tokenHashUnique: uniqueIndex("password_reset_tokens_token_hash_unique").on(table.tokenHash),
    otpIdx: index("password_reset_tokens_otp_idx").on(table.otpCode)
  })
);

export const devices = pgTable(
  "devices",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    deviceId: varchar("device_id", { length: 255 }).notNull(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    deviceName: varchar("device_name", { length: 120 }).notNull(),
    manufacturer: varchar("manufacturer", { length: 120 }).notNull(),
    model: varchar("model", { length: 120 }).notNull(),
    androidVersion: varchar("android_version", { length: 30 }).notNull(),
    appVersion: varchar("app_version", { length: 30 }).notNull(),
    simCount: integer("sim_count").notNull().default(1),
    activeSimSlot: integer("active_sim_slot"),
    pushToken: text("push_token"),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    lastSeenAt: timestamp("last_seen_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    userIdx: index("devices_user_idx").on(table.userId),
    userDeviceUnique: uniqueIndex("devices_user_device_unique").on(table.userId, table.deviceId),
    activeIdx: index("devices_revoked_idx").on(table.revokedAt)
  })
);

export const contacts = pgTable(
  "contacts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    contactName: varchar("contact_name", { length: 120 }).notNull(),
    phoneNumber: varchar("phone_number", { length: 20 }).notNull(),
    networkProvider: varchar("network_provider", { length: 40 }),
    isFavorite: boolean("is_favorite").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    userIdx: index("contacts_user_idx").on(table.userId),
    recentIdx: index("contacts_recent_idx").on(table.userId, table.updatedAt)
  })
);

export const bundles = pgTable(
  "bundles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    operator: varchar("operator", { length: 40 }).notNull(),
    bundleType: bundleTypeEnum("bundle_type").notNull(),
    title: varchar("title", { length: 150 }).notNull(),
    description: text("description").notNull(),
    amountUsd: decimal("amount_usd", { precision: 10, scale: 2 }).notNull(),
    dataSize: varchar("data_size", { length: 40 }),
    validityText: varchar("validity_text", { length: 80 }).notNull(),
    isActive: boolean("is_active").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    badge: varchar("badge", { length: 40 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    operatorTypeIdx: index("bundles_operator_type_idx").on(table.operator, table.bundleType),
    activeSortIdx: index("bundles_active_sort_idx").on(table.isActive, table.sortOrder)
  })
);

export const transactionIntents = pgTable(
  "transaction_intents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    deviceId: uuid("device_id").references(() => devices.id, { onDelete: "set null" }),
    operationType: operationTypeEnum("operation_type").notNull(),
    operator: varchar("operator", { length: 40 }).notNull(),
    simSlot: integer("sim_slot"),
    recipientNumber: varchar("recipient_number", { length: 20 }),
    amount: decimal("amount", { precision: 10, scale: 2 }),
    bundleId: uuid("bundle_id").references(() => bundles.id, { onDelete: "set null" }),
    status: transactionStatusEnum("status").notNull().default("pending"),
    failureReason: text("failure_reason"),
    clientReference: varchar("client_reference", { length: 100 }).notNull(),
    serverReference: varchar("server_reference", { length: 100 }).notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
    initiatedAt: timestamp("initiated_at", { withTimezone: true }).notNull().defaultNow(),
    completedAt: timestamp("completed_at", { withTimezone: true })
  },
  (table) => ({
    userIdx: index("transaction_intents_user_idx").on(table.userId),
    statusIdx: index("transaction_intents_status_idx").on(table.status),
    initiatedIdx: index("transaction_intents_initiated_idx").on(table.initiatedAt),
    clientRefUnique: uniqueIndex("transaction_intents_client_ref_unique").on(table.userId, table.clientReference),
    serverRefUnique: uniqueIndex("transaction_intents_server_ref_unique").on(table.serverReference)
  })
);

export const activityLogs = pgTable(
  "activity_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    action: text("action").notNull(),
    category: varchar("category", { length: 40 }).notNull(),
    context: jsonb("context").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    userCreatedIdx: index("activity_logs_user_created_idx").on(table.userId, table.createdAt)
  })
);

export const userSettings = pgTable(
  "user_settings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    darkMode: boolean("dark_mode").notNull().default(false),
    notificationsEnabled: boolean("notifications_enabled").notNull().default(true),
    biometricEnabled: boolean("biometric_enabled").notNull().default(false),
    defaultSimSlot: integer("default_sim_slot").notNull().default(1),
    preferredOperator: varchar("preferred_operator", { length: 40 }),
    lowDataMode: boolean("low_data_mode").notNull().default(false),
    language: varchar("language", { length: 10 }).notNull().default("en"),
    quickActionsOrder: jsonb("quick_actions_order").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    userUnique: uniqueIndex("user_settings_user_unique").on(table.userId)
  })
);

export const telemetryEvents = pgTable(
  "telemetry_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    deviceId: uuid("device_id").references(() => devices.id, { onDelete: "set null" }),
    eventType: varchar("event_type", { length: 80 }).notNull(),
    severity: telemetrySeverityEnum("severity").notNull().default("info"),
    message: text("message").notNull(),
    errorCode: varchar("error_code", { length: 50 }),
    context: jsonb("context").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    eventIdx: index("telemetry_events_type_idx").on(table.eventType),
    severityIdx: index("telemetry_events_severity_idx").on(table.severity),
    createdIdx: index("telemetry_events_created_idx").on(table.createdAt)
  })
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    action: varchar("action", { length: 120 }).notNull(),
    resource: varchar("resource", { length: 80 }).notNull(),
    resourceId: varchar("resource_id", { length: 80 }),
    ipAddress: varchar("ip_address", { length: 100 }),
    userAgent: text("user_agent"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => ({
    actionIdx: index("audit_logs_action_idx").on(table.action),
    createdIdx: index("audit_logs_created_idx").on(table.createdAt)
  })
);
