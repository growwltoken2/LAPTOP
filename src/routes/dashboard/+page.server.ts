import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { validateRequest } from '$lib/server/auth';

export const load: PageServerLoad = async (event) => {
  const { user } = await validateRequest(event);
  if (!user || !user.isAdmin) throw redirect(302, '/homepage');

  const incomeData = [
    { month: 'Jan', income: 12000 },
    { month: 'Feb', income: 18500 },
    { month: 'Mar', income: 14200 },
    { month: 'Apr', income: 21000 },
    { month: 'May', income: 19500 }
  ];

  return { user, incomeData };
};