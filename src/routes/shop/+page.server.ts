// src/routes/shop/+page.server.ts
import type { Actions, PageServerLoad } from './$types';
import { validateRequest } from '$lib/server/auth';
import { usdToPhp, laptops } from '$lib/data/laptops';
import { addToCart } from '$lib/server/cart';

export const load: PageServerLoad = async (event) => {
  const { user } = await validateRequest(event);

  if (!user) {
    return new Response('Unauthorized', {
      status: 302,
      headers: { Location: '/login' }
    });
  }

  return { user, laptops, usdToPhp };
};

export const actions: Actions = {
  addToCart: async ({ request, cookies }) => {
    const form = await request.formData();

    const name = form.get('name');
    const brand = form.get('brand');
    const spec = form.get('spec');
    const price = form.get('price');
    const image = form.get('image');

    if (
      typeof name !== 'string' ||
      typeof brand !== 'string' ||
      typeof spec !== 'string' ||
      typeof image !== 'string' ||
      typeof price !== 'string' ||
      isNaN(Number(price))
    ) {
      return { success: false, error: 'Invalid form data' };
    }

    const newItem = {
      name,
      brand,
      spec,
      price: Number(price),
      image,
      quantity: 1
    };

    addToCart(cookies, newItem);

    return { success: true, message: `${name} added to cart!` };
  }
};