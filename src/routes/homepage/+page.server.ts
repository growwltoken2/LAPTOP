// src/routes/homepage/+page.server.ts
import { redirect, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
  validateRequest,
  invalidateSession,
  deleteSessionTokenCookie
} from '$lib/server/auth';

export const load: PageServerLoad = async (event) => {
  const { user, session } = await validateRequest(event);
  if (!user) throw redirect(302, '/login');

  event.locals.session = session;

  const incomeData = user.isAdmin
    ? [
        { month: 'Jan', income: 12000 },
        { month: 'Feb', income: 18500 },
        { month: 'Mar', income: 14200 },
        { month: 'Apr', income: 21000 },
        { month: 'May', income: 19500 }
      ]
    : [];

  return {
    user,
    incomeData
  };
};

export const actions: Actions = {
  logout: async (event) => {
    const { user, session } = await validateRequest(event);
    if (!user || !session) return fail(401);

    await invalidateSession(session.id);
    deleteSessionTokenCookie(event);
    throw redirect(302, '/login');
  }
};
