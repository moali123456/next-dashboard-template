"use server";

import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function loginAction({ email, password }) {
  try {
    const requestBody = {
      email,
      password,
      rememberMe: true,
      authType: 2,
      phoneNumber: "string",
      loginCountryId: 0,
    };

    const res = await fetch(`${BASE_URL}/Account/Login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Language: "1",
        Accept: "*/*",
      },
      body: JSON.stringify(requestBody),
      cache: "no-store",
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(
        errorData?.message || `Login failed with status: ${res.status}`
      );
    }

    const data = await res.json();
    const token = data?.data?.token;

    if (!token) {
      throw new Error("No token returned from API");
    }

    const userData = data.data;

    const cookieStore = cookies();

    // 1. Store token in httpOnly cookie (secure)
    cookieStore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    // 2. Store userData in accessible cookie (for client-side use)
    cookieStore.set("userData", JSON.stringify(userData), {
      httpOnly: false, // So it can be read in client components
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return {
      success: true,
      token,
      user: userData,
    };
  } catch (error) {
    console.error("Login failed:", error);
    return {
      success: false,
      error: error.message || "An unknown error occurred.",
    };
  }
}
