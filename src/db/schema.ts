import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const leads = pgTable("leads", {
  id: serial().primaryKey(),
  name: text().notNull(),
  email: text().notNull(),
  phone: text().notNull(),
  position: text(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const leadMemos = pgTable("lead_memos", {
  id: serial().primaryKey(),
  leadId: integer().notNull().references(() => leads.id, { onDelete: "cascade" }),
  author: text().notNull(),
  content: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});
