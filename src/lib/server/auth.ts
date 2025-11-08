import type { RequestEvent } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { sha256 } from '@oslojs/crypto/sha2';
import { encodeBase64url, encodeHexLowerCase } from '@oslojs/encoding';
import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';

const DAY_IN_MS = 1000 * 60 * 60 * 24;
export const sessionCookieName = 'auth-session';

// 🔐 Generate a secure session token
export function generateSessionToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(18));
  return encodeBase64url(bytes);
}

// 🧠 Create a session in the database
export async function createSession(token: string, userId: string) {
  const sessionId = encodeHexLowerCase(sha256(new TextEncoder().encode(token)));
  const session: table.Session = {
    id: sessionId,
    userId,
    expiresAt: new Date(Date.now() + DAY_IN_MS * 30)
  };
  await db.insert(table.session).values(session);
  return session;
}

// 🔍 Validate a session token and return user + session
export async function validateSessionToken(token: string) {
  const sessionId = encodeHexLowerCase(sha256(new TextEncoder().encode(token)));

  const [result] = await db
    .select({
      user: {
        id: table.user.id,
        username: table.user.username
        // ⚠️ No role field needed
      },
      session: table.session
    })
    .from(table.session)
    .innerJoin(table.user, eq(table.session.userId, table.user.id))
    .where(eq(table.session.id, sessionId));

  if (!result) return { session: null, user: null };

  const { session, user } = result;
  const now = Date.now();

  // ⏳ Expired session
  if (now >= session.expiresAt.getTime()) {
    await db.delete(table.session).where(eq(table.session.id, session.id));
    return { session: null, user: null };
  }

  // 🔄 Renew session if halfway expired
  if (now >= session.expiresAt.getTime() - DAY_IN_MS * 15) {
    session.expiresAt = new Date(now + DAY_IN_MS * 30);
    await db
      .update(table.session)
      .set({ expiresAt: session.expiresAt })
      .where(eq(table.session.id, session.id));
  }

  return {
    session,
    user: {
      ...user,
      isAdmin: user.username === 'admin' // ✅ Hardcoded admin check
    }
  };
}

export type SessionValidationResult = Awaited<ReturnType<typeof validateSessionToken>>;

// ❌ Invalidate a session manually
export async function invalidateSession(sessionId: string) {
  await db.delete(table.session).where(eq(table.session.id, sessionId));
}

// 🍪 Set session cookie
export function setSessionTokenCookie(event: RequestEvent, token: string, expiresAt: Date) {
  event.cookies.set(sessionCookieName, token, {
    expires: expiresAt,
    path: '/'
  });
}

// 🍪 Delete session cookie
export function deleteSessionTokenCookie(event: RequestEvent) {
  event.cookies.delete(sessionCookieName, { path: '/' });
}

// ✅ Validate request from `+page.server.ts`
export async function validateRequest(event: RequestEvent) {
  const token = event.cookies.get(sessionCookieName);
  if (!token) return { user: null, session: null };

  return await validateSessionToken(token);
}