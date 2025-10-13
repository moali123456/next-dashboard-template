'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function logout() {
  const cookieStore = cookies();

  // Delete cookies
  cookieStore.delete('token');
  cookieStore.delete('userData');

  // Redirect to login or landing page
  redirect('/login');
}
