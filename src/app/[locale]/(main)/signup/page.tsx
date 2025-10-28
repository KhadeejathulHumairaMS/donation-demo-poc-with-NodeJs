
import { Metadata } from "next";
import SignUpClient from "@/components/Signup/SignupClient";

export const metadata: Metadata = {
  title: "Signup",
  description: "Sign up to create your account and start your giving journey with Saqaya. Join us to support life-changing projects and make a lasting impact",
}
export default function SignUp() {
  return (
    <SignUpClient />
  );
}