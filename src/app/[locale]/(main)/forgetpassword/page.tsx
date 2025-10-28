import { Metadata } from "next";
import ForgetPasswordClient from "@/components/Forget/ForgetClient";


export const metadata: Metadata = {
  title: "Forget Password",
  description: "Forget your password? Enter your email to receive a reset link and regain access to your account.",
}


const ForgotPassword = () => {
  

  return (
   <ForgetPasswordClient/>
  );
};

export default ForgotPassword;