import { hash, verify } from '@node-rs/argon2';
import { encodeBase32LowerCase } from '@oslojs/encoding';
import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import * as auth from '$lib/server/auth';
import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	if (event.locals.user) {
		throw redirect(302, '/homepage');
	}
	return {};
};

export const actions: Actions = {
	login: async (event) => {
		const formData = await event.request.formData();
		const username = formData.get('username');
		const password = formData.get('password');

		if (!validateUsername(username)) {
			return fail(400, { message: 'Invalid username' });
		}
		if (!validatePassword(password)) {
			return fail(400, { message: 'Invalid password' });
		}

		const results = await db.select().from(table.user).where(eq(table.user.username, username));
		const existingUser = results.at(0);
		if (!existingUser) {
			return fail(400, { message: 'Incorrect username or password' });
		}

		const validPassword = await verify(existingUser.passwordHash, password, {
			memoryCost: 19456,
			timeCost: 2,
			outputLen: 32,
			parallelism: 1
		});
		if (!validPassword) {
			return fail(400, { message: 'Incorrect username or password' });
		}

		// ⭐ NEW: ensure this user exists in the "users" cookie used by the admin dashboard
		try {
			type SimpleUser = {
				id: string;
				username: string;
				isAdmin: boolean;
			};

			let users: SimpleUser[] = [];
			try {
				users = JSON.parse(event.cookies.get('users') ?? '[]');
			} catch {
				users = [];
			}

			if (!users.find((u) => u.id === existingUser.id)) {
				users.push({
					id: existingUser.id,
					username: existingUser.username,
					// if your table has isAdmin, great; otherwise default false
					isAdmin: (existingUser as any).isAdmin ?? false
				});
			}

			event.cookies.set('users', JSON.stringify(users), {
				path: '/',
				httpOnly: true,
				sameSite: 'strict',
				maxAge: 60 * 60 * 24 * 30 // 30 days
			});
		} catch {
			// If this fails, don't break login; dashboard will just not see this user in the cookie yet.
		}

		const sessionToken = auth.generateSessionToken();
		const session = await auth.createSession(sessionToken, existingUser.id);
		auth.setSessionTokenCookie(event, sessionToken, session.expiresAt);

		throw redirect(302, '/homepage');
	},

	register: async (event) => {
		const formData = await event.request.formData();
		const username = formData.get('username');
		const password = formData.get('password');

		if (!validateUsername(username)) {
			return fail(400, { message: 'Invalid username' });
		}
		if (!validatePassword(password)) {
			return fail(400, { message: 'Invalid password' });
		}

		const userId = generateUserId();
		const passwordHash = await hash(password, {
			memoryCost: 19456,
			timeCost: 2,
			outputLen: 32,
			parallelism: 1
		});

		try {
			// insert into DB
			await db.insert(table.user).values({ id: userId, username, passwordHash });

			// ⭐ NEW: also update the "users" cookie for admin dashboard / Users page
			type SimpleUser = {
				id: string;
				username: string;
				isAdmin: boolean;
			};

			let users: SimpleUser[] = [];
			try {
				users = JSON.parse(event.cookies.get('users') ?? '[]');
			} catch {
				users = [];
			}

			if (!users.find((u) => u.id === userId)) {
				users.push({
					id: userId,
					username: username as string,
					isAdmin: false // default; you can manually set admin in DB later
				});
			}

			event.cookies.set('users', JSON.stringify(users), {
				path: '/',
				httpOnly: true,
				sameSite: 'strict',
				maxAge: 60 * 60 * 24 * 30
			});

			// existing session logic
			const sessionToken = auth.generateSessionToken();
			const session = await auth.createSession(sessionToken, userId);
			auth.setSessionTokenCookie(event, sessionToken, session.expiresAt);
		} catch {
			return fail(500, { message: 'An error has occurred' });
		}

		throw redirect(302, '/homepage');
	}
};

function generateUserId() {
	const bytes = crypto.getRandomValues(new Uint8Array(15));
	return encodeBase32LowerCase(bytes);
}

function validateUsername(username: unknown): username is string {
	return (
		typeof username === 'string' &&
		username.length >= 3 &&
		username.length <= 31 &&
		/^[a-z0-9_-]+$/.test(username)
	);
}

function validatePassword(password: unknown): password is string {
	return typeof password === 'string' && password.length >= 6 && password.length <= 255;
}
