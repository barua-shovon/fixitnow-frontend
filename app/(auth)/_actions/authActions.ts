"use server";

import { LoginState } from "@/lib/type";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt, { JwtPayload } from "jsonwebtoken";

export const LoginAction = async (
  prevState: LoginState,
  formData: FormData,
) => {
  const payload = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const res = await fetch(`${process.env.BACKEND_API_URL}/api/auth/login`, {
    method: "Post",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const result = await res.json();

  if (result.success) {
    const cookiesStore = await cookies();
    cookiesStore.set("accessToken", result.data.accessToken, {
      secure: true,
      httpOnly: true,
      maxAge: 60 * 60 * 24,
      sameSite: "lax",
    });

    cookiesStore.set("refreshToken", result.data.refreshToken, {
      secure: true,
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
    });

    const decodedToken = jwt.decode(result.data.accessToken) as JwtPayload;

 
    if (decodedToken?.role === "CUSTOMER") {
      redirect("/dashboard/customer", "replace");
    } else if (decodedToken?.role === "TECHNICIAN") {
      redirect("/dashboard/technician", "replace");
    } else if (decodedToken?.role === "ADMIN") {
      redirect("/dashboard/admin", "replace");
    }
  }

  return result;
};

export const RegisterAction = async (
  prevState: LoginState,
  formData: FormData,
) => {
  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  };

 
  const res = await fetch(`${process.env.BACKEND_API_URL}/api/users/register`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await res.json();

  if (result.success) {
    redirect("/login");
  }

  return result;
};
