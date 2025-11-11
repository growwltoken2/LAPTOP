import type { PageServerLoad } from './$types';
import { validateRequest } from '$lib/server/auth';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async (event) => {
  const { user } = await validateRequest(event);
  if (!user) throw redirect(302, '/login');

  let orders: any[] = [];
  try {
    const raw = event.cookies.get(`orders_${user.id}`);
    orders = raw ? JSON.parse(raw) : [];
  } catch {
    orders = [];
  }

  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === 'Pending').length,
    deliveredOrders: orders.filter((o) => o.status === 'Delivered').length,
    totalSpent: orders.reduce((sum, o) => sum + (o.total ?? 0), 0)
  };

  return {
    user: {
      id: user.id,
      username: user.username,
      // ✅ forward isAdmin so the navbar can see it
      isAdmin: (user as any).isAdmin
    },
    stats
  };
};
