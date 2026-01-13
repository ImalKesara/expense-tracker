import { mysqlTable, serial, int } from 'drizzle-orm/mysql-core';
import { varchar } from 'drizzle-orm/singlestore-core';

export const user = mysqlTable('users_table', {
	id: serial('id').primaryKey(),
	name: varchar({ length: 255 })
});
