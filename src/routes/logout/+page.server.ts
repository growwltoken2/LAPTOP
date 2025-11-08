import { redirect } from '@sveltejs/kit';

export const load = async ({ cookies }) => {
  // Delete your session or auth cookie
  cookies.delete('session', { path: '/' });

  // Redirect to login page
  throw redirect(302, '/login');
};
