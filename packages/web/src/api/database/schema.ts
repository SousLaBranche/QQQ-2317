import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const orders = sqliteTable('shop_orders', {
 id: text('id').primaryKey(),
 customer: text('customer').notNull(),
 email: text('email').notNull(),
 phone: text('phone').notNull(),
 items: text('items').notNull(),
 total: integer('total').notNull(),
 checkoutId: text('checkout_id'),
 status: text('status').notNull().default('PENDING'),
 createdAt: integer('created_at').notNull(),
});

/**
 * Define your database schema here, then apply it with `bun run db:push`
 * (from packages/web). Re-export any generated schema from this file
 * (e.g. Better Auth's auth-schema.ts) so drizzle generates complete migrations.
 * Table patterns and conventions: skills/app/references/api.md
 */
