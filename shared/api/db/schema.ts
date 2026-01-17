import { pgTable, text, timestamp, boolean, uuid, jsonb, bigint, integer, date, AnyPgColumn } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// --- Better-Auth Tables ---

export const user = pgTable("user", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    emailVerified: boolean("emailVerified").notNull(),
    image: text("image"),
    createdAt: timestamp("createdAt").notNull(),
    updatedAt: timestamp("updatedAt").notNull(),
    // Custom profile fields from requirements
    nickname: text("nickname"),
    avatarUrl: text("avatar_url"),
    lastOnboardedAt: timestamp("last_onboarded_at"),
    activePersonaId: bigint("active_persona_id", { mode: "number" }), // Stores the current active persona ID
    xp: integer("xp").notNull().default(0),
    level: integer("level").notNull().default(1),
});

export const session = pgTable("session", {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expiresAt").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("createdAt").notNull(),
    updatedAt: timestamp("updatedAt").notNull(),
    ipAddress: text("ipAddress"),
    userAgent: text("userAgent"),
    userId: text("userId").notNull().references(() => user.id)
});

export const account = pgTable("account", {
    id: text("id").primaryKey(),
    accountId: text("accountId").notNull(),
    providerId: text("providerId").notNull(),
    userId: text("userId").notNull().references(() => user.id),
    accessToken: text("accessToken"),
    refreshToken: text("refreshToken"),
    idToken: text("idToken"),
    accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
    refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("createdAt").notNull(),
    updatedAt: timestamp("updatedAt").notNull()
});

export const verification = pgTable("verification", {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expiresAt").notNull(),
    createdAt: timestamp("createdAt"),
    updatedAt: timestamp("updatedAt")
});

// --- Dito Application Tables ---

export const userPersonas = pgTable("user_personas", {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull().references(() => user.id),
    name: text("name"), // Preset name (e.g., 'Work', 'Hobby')
    traits: jsonb("traits").notNull().default({}),
    summary: text("summary"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const coachPresets = pgTable("coach_presets", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    description: text("description"),
    tonePrompt: text("tone_prompt").notNull(),
    avatarImageUrl: text("avatar_image_url"),
});

export const goals = pgTable("goals", {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull().references(() => user.id),
    userPersonaId: bigint("user_persona_id", { mode: "number" }).references(() => userPersonas.id), // Nullable for instant personas
    personaSnapshot: jsonb("persona_snapshot").notNull(), // Stores the persona state at goal creation
    coachPresetId: text("coach_preset_id").notNull().references(() => coachPresets.id),
    title: text("title").notNull(),
    description: text("description"),
    status: text("status").notNull().default("ACTIVE"), // ACTIVE, COMPLETED, ARCHIVED
    startDate: date("start_date").notNull().defaultNow(),
    endDate: date("end_date"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    noteContent: text("note_content"), // Markdown content for goal notes
});

export const tasks = pgTable("tasks", {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    goalId: bigint("goal_id", { mode: "number" }).notNull().references(() => goals.id),
    title: text("title").notNull(),
    type: text("type").notNull().default("MILESTONE"), // MILESTONE, ROUTINE
    dueDate: date("due_date"),
    frequency: jsonb("frequency"),
    orderIndex: integer("order_index").notNull().default(0),
    parentId: bigint("parent_id", { mode: "number" }).references((): AnyPgColumn => tasks.id), // Self-reference for sub-tasks
});

export const taskHistory = pgTable("task_history", {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    taskId: bigint("task_id", { mode: "number" }).notNull().references(() => tasks.id),
    userId: text("user_id").notNull().references(() => user.id),
    completionDate: date("completion_date").notNull().defaultNow(),
    isCompleted: boolean("is_completed").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
});


export const activityLogs = pgTable("activity_logs", {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull().references(() => user.id),
    goalId: bigint("goal_id", { mode: "number" }).notNull().references(() => goals.id),
    taskId: bigint("task_id", { mode: "number" }).references(() => tasks.id),
    content: text("content"),
    imageUrl: text("image_url"),
    sentiment: text("sentiment"),
    durationMinutes: integer("duration_minutes"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const aiFeedback = pgTable("ai_feedback", {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    activityLogId: bigint("activity_log_id", { mode: "number" }).notNull().references(() => activityLogs.id),
    goalId: bigint("goal_id", { mode: "number" }).notNull().references(() => goals.id),
    coachId: text("coach_id").notNull(), // Stores the coach preset ID at the time of feedback
    content: text("content").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const chatSessions = pgTable("chat_sessions", {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull().references(() => user.id),
    goalId: bigint("goal_id", { mode: "number" }).references(() => goals.id),
    type: text("type").notNull().default("COACHING"), // ONBOARDING, COACHING
    messages: jsonb("messages").notNull().default([]),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const dailyBriefings = pgTable("daily_briefings", {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull().references(() => user.id),
    date: date("date").notNull().defaultNow(), // Should verify uniqueness per user per day in logic or composite index
    content: text("content").notNull(),
    quote: jsonb("quote"), // { text: string, author: string }
    createdAt: timestamp("created_at").notNull().defaultNow(),
});

// --- Relations ---

export const userRelations = relations(user, ({ one, many }) => ({
    personas: many(userPersonas),
    goals: many(goals),
    taskHistory: many(taskHistory),
    activityLogs: many(activityLogs),
    chatSessions: many(chatSessions),
}));

export const userPersonasRelations = relations(userPersonas, ({ one }) => ({
    user: one(user, {
        fields: [userPersonas.userId],
        references: [user.id],
    }),
}));

export const goalsRelations = relations(goals, ({ one, many }) => ({
    user: one(user, {
        fields: [goals.userId],
        references: [user.id],
    }),
    userPersona: one(userPersonas, {
        fields: [goals.userPersonaId],
        references: [userPersonas.id],
    }),
    coachPreset: one(coachPresets, {
        fields: [goals.coachPresetId],
        references: [coachPresets.id],
    }),
    tasks: many(tasks),
    activityLogs: many(activityLogs),
}));

export const coachPresetsRelations = relations(coachPresets, ({ many }) => ({
    goals: many(goals),
}));

export const tasksRelations = relations(tasks, ({ one, many }) => ({
    goal: one(goals, {
        fields: [tasks.goalId],
        references: [goals.id],
    }),
    history: many(taskHistory),
    activityLogs: many(activityLogs),
}));

export const taskHistoryRelations = relations(taskHistory, ({ one }) => ({
    task: one(tasks, {
        fields: [taskHistory.taskId],
        references: [tasks.id],
    }),
    user: one(user, {
        fields: [taskHistory.userId],
        references: [user.id],
    }),
}));

export const activityLogsRelations = relations(activityLogs, ({ one }) => ({
    user: one(user, {
        fields: [activityLogs.userId],
        references: [user.id],
    }),
    goal: one(goals, {
        fields: [activityLogs.goalId],
        references: [goals.id],
    }),
    task: one(tasks, {
        fields: [activityLogs.taskId],
        references: [tasks.id],
    }),
    aiFeedback: one(aiFeedback, {
        fields: [activityLogs.id],
        references: [aiFeedback.activityLogId],
    }),
}));

export const aiFeedbackRelations = relations(aiFeedback, ({ one }) => ({
    activityLog: one(activityLogs, {
        fields: [aiFeedback.activityLogId],
        references: [activityLogs.id],
    }),
}));

