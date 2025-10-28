'use server';

import { NGOFormValues } from "@/app/[locale]/(main)/ngo-register/page";
import { IsValidInput } from "./validation";
import axios from "axios";

type NGODetails={
  userId:Number;
 organisationName :string;
     acronym: string;
     type : string;
     activity :string;
     organisationPhone :string;
     city  :string;
     website :string;
     socialMediaLink :string;
     status:string;
}

export async function handleNGORegistration(data: NGOFormValues) {
  if (IsValidInput(data.ngoName) || IsValidInput(data.acronym) || IsValidInput(data.website) || IsValidInput(data.ngoType) || IsValidInput(data.activity) || IsValidInput(data.social_media) || IsValidInput(data.mobile_number) || IsValidInput(data.city)) {
    return { success: false, message: 'All fields are required.' };
  }

  const ngo_values:NGODetails={
    userId:1,
    organisationName:data.ngoName,
    acronym:data.acronym,
    type:data.ngoType,
    activity:data.activity,
    organisationPhone:data.mobile_number,
    city:data.city,
    website:data.website,
    socialMediaLink:data.social_media,
    status:'PENDING'
  }
  try {
    const response = axios.post('http://localhost:8080/api/auth/ngo-details', ngo_values);
    console.log(response);

  }
  catch (error: any) {
    const message = error.response?.data?.message || "NGO registration failed. Please try again.";
    return { success: false, message };
  }
  return { success: true, message: 'NGO registered successfully.' };
}