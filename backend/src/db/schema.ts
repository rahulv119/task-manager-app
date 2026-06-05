import {
    pgTable,
    serial,
    text,
    boolean,
    date,
    integer,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    username: text("username").notNull().unique(),
    password: text("password").notNull(),
});

export const lists = pgTable("lists", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    userId: integer("userId").references(() => users.id).notNull(),
});

export const tasks = pgTable("tasks", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    userId: integer("userId").references(() => users.id).notNull(),
    listId: integer("listId").references(() => lists.id).notNull(),
    deadline: date("deadline").notNull(),
    starred: boolean("starred").default(false).notNull(),
    completed: boolean("completed").default(false).notNull(),
});