import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

// Users table linked to Firebase Auth UID
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  name: text('name'),
  createdAt: timestamp('created_at').defaultNow(),
});

// User favorite teams
export const favoriteTeams = pgTable('favorite_teams', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  teamName: text('team_name').notNull(),
  sport: text('sport').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// User notes / match bookmarks
export const userNotes = pgTable('user_notes', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  matchId: text('match_id').notNull(),
  note: text('note').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  favoriteTeams: many(favoriteTeams),
  userNotes: many(userNotes),
}));

export const favoriteTeamsRelations = relations(favoriteTeams, ({ one }) => ({
  user: one(users, {
    fields: [favoriteTeams.userId],
    references: [users.id],
  }),
}));

export const userNotesRelations = relations(userNotes, ({ one }) => ({
  user: one(users, {
    fields: [userNotes.userId],
    references: [users.id],
  }),
}));
