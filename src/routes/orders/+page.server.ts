import type { PageServerLoad, Actions } from './$types';
import { validateRequest } from '$lib/server/auth';
import { redirect } from '@sveltejs/kit';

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
        const updatedOrder = { ...o, status: newStatus };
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

  // ✅ New delete action (works regardless of status)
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
  }
};