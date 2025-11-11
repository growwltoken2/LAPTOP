// src/routes/checkout/+page.server.ts
import { redirect, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { validateRequest } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { orderSummary } from '$lib/server/db/schema';
import { encodeBase32LowerCase } from '@oslojs/encoding';

const USD_TO_PHP = 56;

export const load: PageServerLoad = async (event) => {
  const { user } = await validateRequest(event);
  if (!user) throw redirect(302, '/login');

  return { user };
};

export const actions: Actions = {
  placeOrder: async (event) => {
    const { user } = await validateRequest(event);
    if (!user) throw redirect(302, '/login');

    const formData = await event.request.formData();

    const paymentMethod = formData.get('paymentMethod');
    const customerInfoRaw = formData.get('customerInfo');
    const cartRaw = formData.get('cart');

    if (
      typeof paymentMethod !== 'string' ||
      typeof customerInfoRaw !== 'string' ||
      typeof cartRaw !== 'string'
    ) {
      return fail(400, { message: 'Invalid form data' });
    }

    let customerInfo: any;
    let cart: any[];

    try {
      customerInfo = JSON.parse(customerInfoRaw);
      cart = JSON.parse(cartRaw);
    } catch {
      return fail(400, { message: 'Invalid JSON data' });
    }

    if (!Array.isArray(cart) || cart.length === 0) {
      return fail(400, { message: 'Your cart is empty.' });
    }

    // ✅ Compute totals
    const totalUsd = cart.reduce(
      (sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 1),
      0
    );
    const totalPhp = Math.round(totalUsd * USD_TO_PHP);

    // ✅ Generate order ID (similar style to user id)
    const orderId = generateOrderId();
    const now = new Date().toISOString();

    // ✅ Keep your existing cookie-based orders (so /orders & Track still work)
    let existingOrders: any[] = [];
    try {
      existingOrders = JSON.parse(event.cookies.get(`orders_${user.id}`) ?? '[]');
    } catch {
      existingOrders = [];
    }

    const newOrder = {
      id: orderId,
      items: cart,
      total: totalUsd, // still in USD (your UI multiplies by 56)
      paymentMethod,
      customerInfo,
      status: 'Pending',
      date: now
    };

    const updated = [newOrder, ...existingOrders];

    event.cookies.set(`orders_${user.id}`, JSON.stringify(updated), {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 30
    });

    // ✅ Also write a row into order_summary (this is what the ADMIN dashboard will use)
    await db.insert(orderSummary).values({
      orderId,
      userId: user.id,
      totalPhp
      // createdAt will default to NOW()
    });

    // You can redirect to /orders after placing order
    throw redirect(302, '/orders');
  }
};

function generateOrderId() {
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  return encodeBase32LowerCase(bytes);
}
