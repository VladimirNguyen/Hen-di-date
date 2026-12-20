import {sqliteTable, text, integer} from "drizzle-orm/sqlite-core";
export const limits = sqliteTable("mail_limits", {
 slot:text("slot").primaryKey(), used:integer("used").notNull()
});
