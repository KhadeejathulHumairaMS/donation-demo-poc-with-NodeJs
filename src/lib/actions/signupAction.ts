import axios from "axios";
import { IsValidInput } from "./validation";

type SignUpFormValues = {
  name: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword?: string; // Optional, not used in the action
  role:string;
};
export async function handleSignUp(
  value: SignUpFormValues
) {
    // Example validation
    if (IsValidInput(value.name) || IsValidInput(value.email) || IsValidInput(value.phoneNumber) || IsValidInput(value.password) ||IsValidInput(value.role)) {
        return { success: false, message: 'All fields are required.' };
    }

     try{
    const response=axios.post('http://localhost:8080/api/auth/signup', value);
    console.log(response)
    }
    catch (error: any) {
      const message = error.response?.data?.message || "Signup failed. Please try again.";
      console.log(message)
      return { success: false, message };
    }

    return {   success: true, message: 'User signed up successfully.' };
}