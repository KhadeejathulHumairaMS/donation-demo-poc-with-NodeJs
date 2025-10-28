"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { loginUser } from "@/lib/actions/loginAction";
import { motion } from "framer-motion";

type FormValues = {
  email: string;
  password: string;
};

export default function LoginClient() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const t = useTranslations("Login");
  const selected_lang = useLocale();
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const form = useForm<FormValues>({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: ""
    }
  });
  const { register, handleSubmit, formState: { errors } } = form;


  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setLoading(true);
    const result = await loginUser(data);
    setLoading(false);
    if (result.success) {
      router.push("/otp");
    }
    else {
      setErrorMsg("Login failed");
    }
    setFocusedField(null);
  };

  if (errorMsg) {
    throw new Error(errorMsg);
  }

  return (
    <div className="min-h-screen flex items-center justify-around bg-gradient-to-r from-[#f4f4fc] to-[#e6e6f5] px-4 sm:px-6 lg:px-8 py-10">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-6 sm:p-8 lg:p-10 rounded-xl shadow-md w-full max-w-sm sm:max-w-md"
      >
        {/* Animated Background Elements */}

        {/* <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center text-primary">
          {t("title")}
        </h2> */}
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#00B4D8] bg-clip-text mb-3" style={{ backgroundSize: '200% 200%', animation: 'gradientText 3s ease infinite' }}>
            {t("title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#00B4D8] mx-auto rounded-full" style={{ animation: 'slideIn 1s ease-out' }}></div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className={`${selected_lang === "ar" ? "text-right" : "text-left"}`}>
          {/* Email */}
          {/* <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-primary">
              {t("email_label")}
            </label>
            <input
              type="email"
              id="email"
              dir={selected_lang === "ar" ? "rtl" : "ltr"}
              className={`mt-1 w-full p-2 border-b-2 border-gray-300 focus:outline-none focus:border-primary text-sm sm:text-base text-gray-600 ${selected_lang === "ar" ? "text-right" : ""
                }`}
              placeholder={t("email_placeholder")}
              {...register("email", {
                required: `${t("email_required")}`,
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: `${t("email_invalid")}`,
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div> */}

          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label htmlFor="email" className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
              {t("email_label")}
            </label>
            <div className="group">
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  className={`w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600 ${selected_lang === 'ar' ? "text-right" : "text-left"}`}
                  placeholder={t("email_placeholder")}
                  {...register("email", {
                    required: `${t("email_required")}`,
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: `${t("email_invalid")}`,
                    },
                  })}
                  onFocus={() => setFocusedField('email')}
                />
                {focusedField === 'email' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }} >
                {errors.email?.message}
              </p>
            )}
          </div>

          {/* Password */}
          {/* <div className="mb-4 relative">
            <label htmlFor="password" className="block text-sm font-medium text-primary">
              {t("password_label")}
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              dir={selected_lang === "ar" ? "rtl" : "ltr"}
              className={`mt-1 w-full p-2 border-b-2 border-gray-300 focus:outline-none focus:border-primary text-sm sm:text-base text-gray-600 ${
                selected_lang === "ar" ? "text-right" : "pr-10"
              }`}
              placeholder={t("password_placeholder")}
              {...register("password", {
                required: `${t("password_required")}`,
                minLength: {
                  value: 6,
                  message: `${t("password_invalid")}`,
                },
              })}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 text-lg ${
                selected_lang === "ar" ? "left-3" : "right-3"
              }`}
            >
              {showPassword ? "👁️" : "🔒"}
            </span>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div> */}

          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label htmlFor="password" className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
              {t("password_label")}
            </label>
            <div className="group">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  placeholder={t("password_placeholder")}
                  dir={selected_lang === "ar" ? "rtl" : "ltr"}
                  {...register("password", {
                    required: `${t("password_required")}`,
                    minLength: {
                      value: 6,
                      message: `${t("password_invalid")}`,
                    },
                  })}
                  onFocus={() => setFocusedField('password')}
                />
                {focusedField === 'password' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 text-lg ${selected_lang === "ar" ? "left-3" : "right-3"
                    }`}
                >
                  {showPassword ? "👁️" : "🔒"}
                </span>
              </div>
            </div>

            {errors.password && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }} >
                {errors.password?.message}
              </p>
            )}
          </div>

          {/* Links */}
          <div className="flex justify-between md:flex-row flex-col items-center">
            <div className="mb-6 text-right">
              <Link href="/forgetpassword" className="text-sm text-primary hover:underline">
                {t("forgot_password")}
              </Link>
            </div>
            <div className="mb-6 text-right">
              <Link href="/signup" className="text-sm text-primary hover:underline">
                {t("create_account")}
              </Link>
            </div>
          </div>

          {/* Animated Submit Button */}
          {/* <motion.button
            type="submit"
            disabled={!isValid || loading}
            whileHover={{ scale: !isValid || loading ? 1 : 1.05 }}
            whileTap={{ scale: !isValid || loading ? 1 : 0.95 }}
            className={`w-full px-6 py-2 rounded-md font-semibold transition-colors ${!isValid || loading
                ? "bg-gray-400 cursor-not-allowed opacity-70"
                : "bg-primary text-white"
              }`}
          >
            {loading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="border-2 border-white border-t-transparent rounded-full w-5 h-5 mx-auto"
              />
            ) : (
              t("login_btn")
            )}
          </motion.button> */}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/50 text-sm sm:text-base ${loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-2xl hover:shadow-purple-500/30'
              }`}
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Processing...</span>
              </div>
            ) : (
              t("login_btn")
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
