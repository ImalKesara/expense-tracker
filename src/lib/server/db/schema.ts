import {
	varchar,
	mysqlTable,
	primaryKey,
	serial,
	text,
	timestamp,
	int,
	bigint
} from 'drizzle-orm/mysql-core';

export const user = mysqlTable('users_table', {
	id: serial('id').primaryKey(),
	name: varchar({ length: 255 }).notNull(),
	email: varchar({ length: 255 }).notNull().unique(),
	emailVerified: varchar({ length: 255 }).notNull(),
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at').defaultNow().notNull()
});

export const account = mysqlTable(
	'account',
	{
		userId: bigint('user_id', { mode: 'number', unsigned: true })
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		provider: varchar({ length: 255 }).notNull(),
		providerAccountId: varchar({ length: 255 }).notNull(),
		access_token: text('access_token').notNull(),
		refresh_token: text('refresh_token').notNull(),
		expiresAt: timestamp('expires_at', { mode: 'date' }),
		tokenType: text('token_typpe').notNull(),
		scope: text('scope'),
		createAt: timestamp('created_at').defaultNow().notNull()
	},
	(table) => ({
		pk: primaryKey({
			columns: [table.userId, table.providerAccountId]
		})
	})
);

export const session = mysqlTable('session', {
	id: serial('id').primaryKey(),
	userId: bigint('user_id', { mode: 'number', unsigned: true })
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	activeExpires: timestamp('active_expires').notNull(),
	idleExpires: timestamp('idle_expires').notNull()
});
