"use client";
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import { useLocale, useTranslations } from "next-intl";
import React, { useState } from "react";
import { useForm } from "react-hook-form";



type FormValues = {
  email: string;
  password: string;
  confirmPassword: string;
};

const ForgetPasswordClient = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const t = useTranslations("ForgotPassword");
  const selected_lang = useLocale();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    // Handle password reset logic here
    console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#f4f4fc] to-[#e6e6f5] px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-xl shadow-md w-full max-w-sm sm:max-w-md lg:max-w-lg transition duration-500 transform">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center text-primary">
          {t("title")}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate dir={selected_lang === "ar" ? "rtl" : "ltr"}>
          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-primary">
              {t("email_label")}
            </label>
            <input
              type="email"
              id="email"
              className={`mt-1 w-full p-2 border-b-2 ${errors.email ? "border-red-500" : "border-gray-300"} focus:outline-none focus:border-primary text-sm`}
              placeholder={t("email_placeholder")}
              {...register("email", {
                required: t("email_required"),
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: t("email_invalid"),
                },
              })}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* New Password */}
          <div className="mb-4 relative">
            <label htmlFor="password" className="block text-sm font-medium text-primary">
              {t("password_label")}
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className={`mt-1 w-full p-2 border-b-2 ${errors.password ? "border-red-500" : "border-gray-300"} ${selected_lang == 'ar' ? "text-right" : "pr-10"} focus:outline-none focus:border-primary text-sm text-gray-600`}
              placeholder={t("password_placeholder")}
              {...register("password", {
                required: t("password_required"),
                minLength: {
                  value: 6,
                  message: t("password_invalid"),
                },
              })}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className={`${selected_lang === "ar" ? "left-3" : "right-3"} absolute  top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-600 text-lg`}
              aria-label="Toggle password visibility"
            >
              {showPassword ? "👁️" : "🔒"}
            </span>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-6 relative">
            <label htmlFor="confirm-password" className="block text-sm font-medium text-primary">
              {t("confirm_password_label")}
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirm-password"
              className={`mt-1 w-full p-2 border-b-2 ${errors.confirmPassword ? "border-red-500" : "border-gray-300"} ${selected_lang == 'ar' ? "text-right" : "pr-10"} focus:outline-none focus:border-primary text-sm text-gray-600`}
              placeholder={t("confirm_password_placeholder")}
              {...register("confirmPassword", {
                required: t("confirm_password_required"),
                validate: (value) =>
                  value === watch("password") || t("confirm_password_not_match"),
              })}
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className={`${selected_lang === "ar" ? "left-3" : "right-3"} absolute  top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-600 text-lg`}
              aria-label="Toggle confirm password visibility"
            >
              {showConfirmPassword ? "👁️" : "🔒"}
            </span>
            {errors.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-primary text-white py-2 rounded-md hover:bg-button transition duration-300 font-semibold text-sm sm:text-base"
          >
            {t("reset_btn")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPasswordClient;
