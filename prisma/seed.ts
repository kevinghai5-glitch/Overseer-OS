const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create demo user
  const hashedPassword = await bcrypt.hash("demo1234", 12);

  const user = await prisma.user.upsert({
    where: { email: "demo@overseer.ai" },
    update: {},
    create: {
      email: "demo@overseer.ai",
      name: "Alex Operator",
      password: hashedPassword,
    },
  });

  console.log(`✅ Created user: ${user.email}`);

  // Create subscription
  await prisma.subscription.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      plan: "PRO",
      status: "ACTIVE",
    },
  });

  // Create XP Events (simulate some history)
  const xpEvents = [
    { amount: 150, type: "MISSION_COMPLETE", description: "Completed: Launch landing page" },
    { amount: 200, type: "MISSION_COMPLETE", description: "Completed: 30-day challenge kickoff" },
    { amount: 60, type: "HABIT_COMPLETE", description: "Habit: Workout" },
    { amount: 60, type: "HABIT_COMPLETE", description: "Habit: Deep work" },
    { amount: 30, type: "FITNESS_LOG", description: "Workout logged: STRENGTH" },
    { amount: 30, type: "FITNESS_LOG", description: "Workout logged: CARDIO" },
    { amount: 45, type: "BUSINESS_ACTION", description: "Business: OUTREACH_DMS" },
    { amount: 100, type: "STREAK_BONUS", description: "7-day streak bonus" },
    { amount: 50, type: "HABIT_COMPLETE", description: "Habit: Read 30 min" },
    { amount: 50, type: "HABIT_COMPLETE", description: "Habit: Post content" },
  ];

  for (const xp of xpEvents) {
    await prisma.xPEvent.create({
      data: { userId: user.id, ...xp as any },
    });
  }
  console.log("✅ Created XP events");

  // Create Missions
  const missions = [
    { title: "Launch MVP to first 10 users", category: "BUSINESS", priority: "CRITICAL", xpReward: 200, type: "WEEKLY", status: "IN_PROGRESS" },
    { title: "Write and publish 3 content pieces", category: "BUSINESS", priority: "HIGH", xpReward: 100, type: "WEEKLY", status: "NOT_STARTED" },
    { title: "Complete morning workout routine", category: "FITNESS", priority: "HIGH", xpReward: 50, type: "DAILY", status: "COMPLETED", completedAt: new Date() },
    { title: "Send 15 outreach messages", category: "BUSINESS", priority: "HIGH", xpReward: 75, type: "DAILY", status: "NOT_STARTED" },
    { title: "Review and update financial tracking", category: "MONEY", priority: "MEDIUM", xpReward: 30, type: "WEEKLY", status: "NOT_STARTED" },
    { title: "Deep work session: product development", category: "BUSINESS", priority: "CRITICAL", xpReward: 100, type: "DAILY", status: "NOT_STARTED" },
    { title: "Hit $10K MRR", category: "MONEY", priority: "CRITICAL", xpReward: 500, type: "LONGTERM", status: "IN_PROGRESS" },
    { title: "Build 1000 email subscribers", category: "BUSINESS", priority: "HIGH", xpReward: 300, type: "LONGTERM", status: "IN_PROGRESS" },
  ];

  for (const mission of missions) {
    await prisma.mission.create({
      data: { userId: user.id, ...mission as any },
    });
  }
  console.log("✅ Created missions");

  // Create Habits
  const habits = [
    { name: "Workout", category: "FITNESS", xpReward: 25, streak: 12, longestStreak: 21 },
    { name: "Deep work (90 min)", category: "BUSINESS", xpReward: 30, streak: 3, longestStreak: 14 },
    { name: "Post content", category: "BUSINESS", xpReward: 20, streak: 5, longestStreak: 10 },
    { name: "Read (30 min)", category: "LEARNING", xpReward: 15, streak: 7, longestStreak: 30 },
    { name: "Outreach (10+)", category: "BUSINESS", xpReward: 25, streak: 2, longestStreak: 8 },
    { name: "Sleep before midnight", category: "HEALTH", xpReward: 20, streak: 4, longestStreak: 15 },
    { name: "Cold shower", category: "MINDSET", xpReward: 10, streak: 9, longestStreak: 20 },
  ];

  const createdHabits = [];
  for (const habit of habits) {
    const created = await prisma.habit.create({
      data: { userId: user.id, ...habit as any },
    });
    createdHabits.push(created);
  }
  console.log("✅ Created habits");

  // Create today's habit logs (some completed)
  const today = new Date(new Date().toISOString().split("T")[0]);
  for (let i = 0; i < createdHabits.length; i++) {
    await prisma.habitLog.upsert({
      where: { habitId_date: { habitId: createdHabits[i].id, date: today } },
      update: {},
      create: {
        userId: user.id,
        habitId: createdHabits[i].id,
        date: today,
        completed: i < 4, // First 4 habits completed today
      },
    });
  }

  // Fitness logs
  const fitnessLogs = [
    { type: "STRENGTH", duration: 65, calories: 380, weight: 178.5, sleepHours: 7.5, notes: "Chest + shoulders. New bench PR: 225lbs" },
    { type: "CARDIO", duration: 40, calories: 320, steps: 6500, sleepHours: 8, notes: "5km run, felt strong" },
    { type: "STRENGTH", duration: 70, calories: 420, weight: 178, notes: "Back + biceps" },
    { type: "HIIT", duration: 35, calories: 410, notes: "Tabata intervals" },
    { type: "REST", sleepHours: 9, notes: "Active recovery" },
    { type: "STRENGTH", duration: 60, calories: 360, weight: 177.5, sleepHours: 7 },
    { type: "CARDIO", duration: 45, calories: 340, steps: 8000 },
  ];

  for (let i = 0; i < fitnessLogs.length; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    await prisma.fitnessLog.create({
      data: {
        userId: user.id,
        date: new Date(date.toISOString().split("T")[0]),
        ...fitnessLogs[i] as any,
      },
    });
  }
  console.log("✅ Created fitness logs");

  // Money entries
  const moneyEntries = [
    { type: "INCOME", category: "BUSINESS", amount: 2400, description: "Client project - web app", recurring: false },
    { type: "INCOME", category: "FREELANCE", amount: 800, description: "Consulting hourly - strategy session", recurring: false },
    { type: "INCOME", category: "BUSINESS", amount: 1200, description: "SaaS MRR - product subscriptions", recurring: true },
    { type: "EXPENSE", category: "SUBSCRIPTIONS", amount: 29, description: "Notion", recurring: true },
    { type: "EXPENSE", category: "SUBSCRIPTIONS", amount: 20, description: "ChatGPT Plus", recurring: true },
    { type: "EXPENSE", category: "SUBSCRIPTIONS", amount: 49, description: "Framer", recurring: true },
    { type: "EXPENSE", category: "SUBSCRIPTIONS", amount: 12, description: "Spotify", recurring: true },
    { type: "EXPENSE", category: "FOOD", amount: 180, description: "Weekly grocery run", recurring: false },
    { type: "EXPENSE", category: "HEALTH", amount: 85, description: "Gym membership", recurring: true },
    { type: "SAVINGS", category: "OTHER", amount: 500, description: "Emergency fund contribution", recurring: true },
    { type: "INVESTMENT", category: "INVESTMENTS", amount: 1000, description: "Index fund - VOO", recurring: true },
    { type: "EXPENSE", category: "HOUSING", amount: 1800, description: "Rent", recurring: true },
  ];

  for (const entry of moneyEntries) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 15));
    await prisma.moneyEntry.create({
      data: {
        userId: user.id,
        date: new Date(date.toISOString().split("T")[0]),
        ...entry as any,
      },
    });
  }
  console.log("✅ Created money entries");

  // Business project
  const project = await prisma.businessProject.create({
    data: {
      userId: user.id,
      name: "SaaS Product Launch",
      description: "AI-powered productivity tool for solopreneurs",
      status: "ACTIVE",
      revenue: 4400,
      target: 10000,
    },
  });

  // Business metrics for this week
  const metrics = [
    { type: "OUTREACH_DMS", value: 15, note: "LinkedIn + Twitter" },
    { type: "CONTENT_POSTS", value: 3, note: "2 Twitter threads + 1 LinkedIn" },
    { type: "OUTREACH_EMAILS", value: 8, note: "Cold email sequence" },
    { type: "REVENUE", value: 1200, note: "New subscription sign-ups" },
    { type: "LEADS", value: 12, note: "Inbound from content" },
    { type: "SALES_CALLS", value: 3, note: "Discovery calls" },
  ];

  for (const metric of metrics) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 5));
    await prisma.businessMetric.create({
      data: {
        userId: user.id,
        projectId: project.id,
        date: new Date(date.toISOString().split("T")[0]),
        ...metric as any,
      },
    });
  }
  console.log("✅ Created business data");

  // Create daily scores for last 7 days
  const scores = [62, 78, 55, 88, 71, 82, 65];
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split("T")[0];
    await prisma.dailyScore.upsert({
      where: { userId_date: { userId: user.id, date: new Date(dateStr) } },
      update: {},
      create: {
        userId: user.id,
        date: new Date(dateStr),
        score: scores[i],
        habitScore: Math.round(scores[i] * 0.9),
        missionScore: Math.round(scores[i] * 0.8),
        fitnessScore: i % 2 === 0 ? 100 : 0,
        xpEarned: Math.round(scores[i] * 1.5),
      },
    });
  }
  console.log("✅ Created daily scores");

  // Overseer message
  await prisma.overseerMessage.create({
    data: {
      userId: user.id,
      role: "OVERSEER",
      content: "You're at 65% execution this week. Fitness is your strongest pillar — 6/7 days logged. Business output is your bottleneck. You sent 15 DMs but created only 3 pieces of content. Content compounds; DMs don't. Fix the ratio.",
      type: "WEEKLY_REVIEW",
    },
  });
  console.log("✅ Created Overseer message");

  console.log("\n✅ Seed complete!");
  console.log("\n📧 Demo login:");
  console.log("   Email: demo@overseer.ai");
  console.log("   Password: demo1234");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
