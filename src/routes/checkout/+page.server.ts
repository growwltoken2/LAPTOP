import type { Actions } from './$types';
import { redirect } from '@sveltejs/kit';
import { validateRequest } from '$lib/server/auth';

export const actions: Actions = {
  placeOrder: async (event) => {
    const { user } = await validateRequest(event);
    if (!user) throw redirect(302, '/login');

    const form = await event.request.formData();

    const cart = JSON.parse(form.get('cart') as string);
    const customerInfo = JSON.parse(form.get('customerInfo') as string);
    const paymentMethod = form.get('paymentMethod') as string ?? 'N/A';

    const total = cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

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
      orders = JSON.parse(event.cookies.get(`orders_${user.id}`) ?? '[]');
    } catch {
      orders = [];
    }

    orders.push(newOrder);

    event.cookies.set(`orders_${user.id}`, JSON.stringify(orders), {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 30
    });

    throw redirect(302, '/orders');
  }
};