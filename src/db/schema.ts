import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  boolean,
  jsonb,
} from "drizzle-orm/pg-core";

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const leads = pgTable("leads", {
  id: uuid("id").primaryKey().defaultRandom(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  service: text("service").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  budget: text("budget").notNull(),
  outcome: text("outcome").notNull(), // "accepted" | "rejected"
  status: text("status").notNull().default("new"), // new | contacted | qualified | won | lost
  notes: text("notes").notNull().default(""),
  answers: jsonb("answers").notNull().default([]), // { question, answer }[]
});

export const services = pgTable("services", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  icon: text("icon").notNull().default("sparkles"),
  items: jsonb("items").notNull().default([]), // string[]
  position: integer("position").notNull().default(0),
  active: boolean("active").notNull().default(true),
});

export const portfolioItems = pgTable("portfolio_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  category: text("category").notNull(), // sites | ads | design | resultats
  title: text("title").notNull(),
  position: integer("position").notNull().default(0),
  active: boolean("active").notNull().default(true),
});

export const pricingPlans = pgTable("pricing_plans", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  priceLabel: text("price_label").notNull(),
  delayLabel: text("delay_label").notNull(),
  description: text("description").notNull(),
  features: jsonb("features").notNull().default([]), // string[]
  highlighted: boolean("highlighted").notNull().default(false),
  position: integer("position").notNull().default(0),
  active: boolean("active").notNull().default(true),
});
