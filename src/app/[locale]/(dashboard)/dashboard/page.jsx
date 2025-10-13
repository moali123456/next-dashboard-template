import React from "react";
import { cookies } from "next/headers";

export default function DashboardPage() {
  const cookieStore = cookies();
  const userCookie = cookieStore.get("userData");

  let user = null;
  if (userCookie) {
    try {
      user = JSON.parse(decodeURIComponent(userCookie.value));
    } catch (e) {
      console.error("Error parsing userData:", e);
    }
  }

  if (!user) return <div>User not found</div>;
  return (
    <div>
      <h1>dashboard page</h1>

      <div>
        <h1>Welcome, {user.name}</h1>
        <p>Email: {user.email}</p>
      </div>
    </div>
  );
}
