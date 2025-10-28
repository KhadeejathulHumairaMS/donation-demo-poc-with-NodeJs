import LoginClient from "@/components/Login/LoginClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Login to access your personalized donation dashboard, track your contributions, and continue supporting impactful projects with Saqaya.",
}
export default function Login() {
  
  return (
    <LoginClient />
  );
}
