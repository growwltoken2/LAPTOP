import type { PageServerLoad, Actions } from './$types';
import { validateRequest } from '$lib/server/auth';
import { redirect } from '@sveltejs/kit';
// If you have an `auth` export (e.g. Lucia), uncomment this:
// import { auth } from '$lib/server/auth';

export const load: PageServerLoad = async (event) => {
  const { user } = await validateRequest(event);
  if (!user) throw redirect(302, '/login');

  let orders: any[] = [];
  try {
    orders = JSON.parse(event.cookies.get(`orders_${user.id}`) ?? '[]');
  } catch {
    orders = [];
  }

  const now = Date.now();
  let changed = false;

  const updatedOrders = orders.map((o) => {
    if (o.status === 'Shipped' && o.expectedDelivery) {
      const deliveryTime = new Date(o.expectedDelivery).getTime();
      if (now >= deliveryTime) {
        changed = true;
        return {
          ...o,
          status: 'Delivered',
          deliveredAt: new Date().toLocaleString()
        };
      }
    }
    return o;
  });

  if (changed) {
    event.cookies.set(`orders_${user.id}`, JSON.stringify(updatedOrders), {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 30
    });
  }

  return {
    user,
    orders: updatedOrders
  };
};

export const actions: Actions = {
  updateStatus: async (event) => {
    const { user } = await validateRequest(event);
    if (!user) throw redirect(302, '/login');

    const formData = await event.request.formData();
    const orderId = formData.get('orderId');
    const newStatus = formData.get('newStatus');

    let orders: any[] = [];
    try {
      orders = JSON.parse(event.cookies.get(`orders_${user.id}`) ?? '[]');
    } catch {
      orders = [];
    }

    const updated = orders.map((o) => {
      if (o.id === orderId) {
        const updatedOrder: any = { ...o, status: newStatus };
        if (newStatus === 'Shipped') {
          const deliveryTime = new Date(Date.now() + 60000); // 1 minute later
          updatedOrder.expectedDelivery = deliveryTime.toISOString();
        }
        if (newStatus === 'Delivered') {
          updatedOrder.deliveredAt = new Date().toLocaleString();
        }
        return updatedOrder;
      }
      return o;
    });

    event.cookies.set(`orders_${user.id}`, JSON.stringify(updated), {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 30
    });

    return { success: true };
  },

  cancel: async (event) => {
    const { user } = await validateRequest(event);
    if (!user) throw redirect(302, '/login');

    const formData = await event.request.formData();
    const orderId = formData.get('orderId');

    let orders: any[] = [];
    try {
      orders = JSON.parse(event.cookies.get(`orders_${user.id}`) ?? '[]');
    } catch {
      orders = [];
    }

    const updated = orders.filter((o) => o.id !== orderId);

    event.cookies.set(`orders_${user.id}`, JSON.stringify(updated), {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 30
    });

    return { success: true };
  },

  // ✅ deleteOrder action
  deleteOrder: async (event) => {
    const { user } = await validateRequest(event);
    if (!user) throw redirect(302, '/login');

    const formData = await event.request.formData();
    const orderId = formData.get('orderId');

    let orders: any[] = [];
    try {
      orders = JSON.parse(event.cookies.get(`orders_${user.id}`) ?? '[]');
    } catch {
      orders = [];
    }

    const updated = orders.filter((o) => o.id !== orderId);

    event.cookies.set(`orders_${user.id}`, JSON.stringify(updated), {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 30
    });

    return { success: true };
  },

  // ✅ NEW: logout action for this page
  logout: async (event) => {
    // If your validateRequest returns a session, you can use it here:
    // const { session } = await validateRequest(event);

    // Example for Lucia-style auth (adapt to your setup):
    // if (session) {
    //   await auth.invalidateSession(session.id);
    //   event.locals.auth.setSession(null);
    // }

    // If you store your own auth cookies, clear them here instead.
    // For example:
    // event.cookies.delete('auth_session', { path: '/' });

    // Finally redirect to login (or homepage)
    throw redirect(302, '/login');
  }
};
