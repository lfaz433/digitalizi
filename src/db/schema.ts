import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  boolean,
  jsonb,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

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

export const serviceQuestions = pgTable("service_questions", {
  id: uuid("id").primaryKey().defaultRandom(),
  serviceId: uuid("service_id")
    .notNull()
    .references(() => services.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
  type: text("type").notNull().default("text"), // "choice" | "text"
  options: jsonb("options").notNull().default([]), // string[]
  placeholder: text("placeholder").notNull().default(""),
  position: integer("position").notNull().default(0),
});

export const servicesRelations = relations(services, ({ many }) => ({
  questions: many(serviceQuestions),
}));

export const serviceQuestionsRelations = relations(
  serviceQuestions,
  ({ one }) => ({
    service: one(services, {
      fields: [serviceQuestions.serviceId],
      references: [services.id],
    }),
  })
);

export const portfolioItems = pgTable("portfolio_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  category: text("category").notNull(), // sites | ads | design | resultats
  title: text("title").notNull(),
  imageUrl: text("image_url"),
  projectUrl: text("project_url"),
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
