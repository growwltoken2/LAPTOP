import { pgTable, serial, integer, text, timestamp } from 'drizzle-orm/pg-core';

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  age: integer('age'),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash').notNull()
});

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => user.id),
  expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

/** 🆕 Support tickets table – stores Help & Support messages */
export const supportTicket = pgTable('support_ticket', {
  id: serial('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => user.id),
  subject: text('subject').notNull(),
  category: text('category').notNull(), // 'order', 'payment', 'account', etc.
  message: text('message').notNull(),
  status: text('status').notNull().default('open'), // 'open' | 'in_review' | 'resolved'
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' })
    .defaultNow()
    .notNull()
});

/** 🆕 NEW: simple order summary per user for stats (money is in PHP) */
export const orderSummary = pgTable('order_summary', {
  id: serial('id').primaryKey(),
  orderId: text('order_id').notNull(), // same ID you already use in /orders cookie
  userId: text('user_id')
    .notNull()
    .references(() => user.id),
  totalPhp: integer('total_php').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' })
    .defaultNow()
    .notNull()
});

export type Session = typeof session.$inferSelect;
export type User = typeof user.$inferSelect;
export type SupportTicket = typeof supportTicket.$inferSelect;
export type OrderSummary = typeof orderSummary.$inferSelect;
