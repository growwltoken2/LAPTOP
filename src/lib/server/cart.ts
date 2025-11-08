// src/lib/server/cart.ts
import type { Cookies } from '@sveltejs/kit';

export type CartItem = {
	name: string;
	brand: string;
	spec: string;
	price: number;
	image: string;
	quantity: number;
};

// Read cart from cookies
export function getCart(cookies: Cookies): CartItem[] {
	const raw = cookies.get('cart');
	return raw ? JSON.parse(raw) : [];
}

// Save cart to cookies
export function setCart(cookies: Cookies, cart: CartItem[]) {
	cookies.set('cart', JSON.stringify(cart), {
		path: '/',
		maxAge: 60 * 60 * 24 * 7 // 7 days
	});
}

// Add or increment an item
export function addToCart(cookies: Cookies, newItem: CartItem) {
	const cart = getCart(cookies);
	const match = cart.find((item) => item.name === newItem.name);
	if (match) {
		match.quantity += newItem.quantity;
	} else {
		cart.push(newItem);
	}
	setCart(cookies, cart);
	return cart;
}

// Update quantity
export function updateQuantity(cookies: Cookies, name: string, qty: number) {
	let cart = getCart(cookies);
	cart = cart.map((item) =>
		item.name === name ? { ...item, quantity: qty } : item
	);
	setCart(cookies, cart);
	return cart;
}

// Remove item
export function removeFromCart(cookies: Cookies, name: string) {
	const cart = getCart(cookies).filter((item) => item.name !== name);
	setCart(cookies, cart);
	return cart;
}