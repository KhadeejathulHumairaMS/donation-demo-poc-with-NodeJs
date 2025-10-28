'use server';

import axios from "axios";
import { cookies } from "next/headers";
import { IsValidInput } from "./validation";

type FormData = {
  email: string;
  password: string;
};

export async function loginUser(data: FormData) {
  const { email, password } = data;

  // Simple validations
  if (
    IsValidInput(email) ||
    IsValidInput(password)
  ) {
    return { success: false, message: 'All fields are required.' };
  }

  // try {
  //   // Send request to your external login API
  //   const response = await axios.post('https://your-api.com/login', {
  //     email,
  //     password,
  //   });

  //   const result = response.data; // axios parses JSON automatically

  //   // Set token in cookies
  //   (await
  //     // Set token in cookies
  //     cookies()).set('token', result.token, {
  //     httpOnly: true,
  //     secure: process.env.NODE_ENV === 'development',
  //     sameSite: 'lax',
  //     path: '/',
  //     maxAge: 60 * 60 * 24 * 7, // 7 days
  //   });

  //   return {
  //     success: true,
  //     token: result.token,
  //   };

  // } catch (error: any) {
  //   const message =
  //     error.response?.data?.message || "Login failed. Please try again.";

  //   return {
  //     success: false,
  //     message,
  //   };
  // }

  return {email, password, success: false}; // Mock response for testing
}
