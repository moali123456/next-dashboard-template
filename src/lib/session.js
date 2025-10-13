import { cookies } from 'next/headers';

export function getSession() {
  const token = cookies().get('token')?.value;
  return !!token;
}
