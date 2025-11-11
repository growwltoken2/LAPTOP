// src/routes/dashboard/+page.server.ts
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { validateRequest } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { orderSummary } from '$lib/server/db/schema';

export const load: PageServerLoad = async (event) => {
  const { user } = await validateRequest(event);
  if (!user || !user.isAdmin) throw redirect(302, '/homepage');

  // 🧾 Get ALL order summaries from ALL users
  const rows = await db
    .select()
    .from(orderSummary);

  // If there are no orders yet
  if (!rows.length) {
    return {
      user,
      incomeData: [],
      totalIncome: 0,
      averageIncome: 0,
      bestMonth: null,
      dataPoints: 0
    };
  }

  // Group per month (using createdAt)
  const byMonth = new Map<
    string,
    { month: string; income: number; monthIndex: number }
  >();

  for (const row of rows) {
    const createdAt = row.createdAt ?? new Date();
    const monthIndex = createdAt.getMonth(); // 0–11
    const monthLabel = createdAt.toLocaleString('en-US', { month: 'short' }); // "Jan"

    if (!byMonth.has(monthLabel)) {
      byMonth.set(monthLabel, {
        month: monthLabel,
        income: 0,
        monthIndex
      });
    }

    const entry = byMonth.get(monthLabel)!;
    entry.income += row.totalPhp ?? 0;
  }

  const incomeData = Array.from(byMonth.values()).sort(
    (a, b) => a.monthIndex - b.monthIndex
  );

  const totalIncome = incomeData.reduce((sum, m) => sum + m.income, 0);
  const averageIncome =
    incomeData.length > 0 ? Math.round(totalIncome / incomeData.length) : 0;

  const bestMonth =
    incomeData.length > 0
      ? incomeData.reduce(
          (best, m) => (m.income > best.income ? m : best),
          incomeData[0]
        )
      : null;

  return {
    user,
    incomeData,     // already in PHP
    totalIncome,    // PHP
    averageIncome,  // PHP
    bestMonth,
    dataPoints: incomeData.length
  };
};
