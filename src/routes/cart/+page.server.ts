import type { Actions } from './$types';
import { validateRequest } from '$lib/server/auth';
import { redirect } from '@sveltejs/kit';

export const actions: Actions = {
  placeOrder: async (event) => {
    const { request, cookies } = event;
    const { user } = await validateRequest(event);
    if (!user) throw redirect(302, '/login');

    const formData = await request.formData();

    let customerInfo: any = {};
    try {
      customerInfo = JSON.parse(formData.get('customerInfo') as string);
    } catch {
      customerInfo = {};
    }

    const paymentMethod = (formData.get('paymentMethod') as string) ?? 'N/A';

    let cart: any[] = [];
    try {
      cart = JSON.parse(cookies.get(`cart_${user.id}`) ?? '[]');
    } catch {
      cart = [];
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const newOrder = {
      id: `ORD-${Date.now()}`,
      items: cart,
      total,
      paymentMethod,
      customerInfo,
      status: 'Pending',
      date: new Date().toLocaleString()
    };

    let orders: any[] = [];
    try {
      orders = JSON.parse(cookies.get(`orders_${user.id}`) ?? '[]');
    } catch {
      orders = [];
    }

    orders.push(newOrder);

    cookies.set(`orders_${user.id}`, JSON.stringify(orders), {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 30
    });

    cookies.set(`cart_${user.id}`, JSON.stringify([]), {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 30
    });

    throw redirect(302, '/orders');
  }
};