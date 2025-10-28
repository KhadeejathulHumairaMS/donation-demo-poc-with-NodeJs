"use client";
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { handleSignUp } from "@/lib/actions/signupAction";

type SignUpFormValues = {
  name: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  role: string;
};

export default function SignUpClient() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const t = useTranslations("SignUp");
  const selected_lang = useLocale();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm<SignUpFormValues>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const password = watch("password");

  const onSubmit: SubmitHandler<SignUpFormValues> = async (data) => {
    const result = await handleSignUp(data);
    if (result.success) {
      setShowSuccess(true);
      setLoading(true);
      setTimeout(() => {
        if (data.role === "NGO" || data.role === "donar" || data.role === "admin") {
          setLoading(false);
          router.push(`/otp?email=${encodeURIComponent(data.email)}`);
        } else {
          router.push("/login");
        }
        setShowSuccess(false);
      }, 2000);
      reset();
    } else {
      alert(result?.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#f4f4fc] to-[#e6e6f5] px-4 sm:px-6 lg:px-8 py-10 " dir={selected_lang === "ar" ? "rtl" : "ltr"}>
      {showSuccess && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-hover bg-opacity-40 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-primary px-6 py-6 rounded-lg shadow text-center w-11/12 max-w-md"
          >
            <p className="text-white text-lg font-semibold mb-2">
              {t("signup_success")}
            </p>
            <p className="text-white text-sm">{t("redirect_to_login")}</p>
          </motion.div>
        </motion.div>
      )}
      <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-8 lg:p-10 rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md border border-white/20 relative z-10 transform transition-all duration-500 hover:shadow-3xl" style={{ animation: 'fadeInUp 0.6s ease-out' }}>
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#00B4D8] bg-clip-text mb-3" style={{ backgroundSize: '200% 200%', animation: 'gradientText 3s ease infinite' }}>
            {t("title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#00B4D8] mx-auto rounded-full" style={{ animation: 'slideIn 1s ease-out' }}></div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="text-left" dir={selected_lang === "ar" ? "rtl" : "ltr"}>
          {/* Name */}
          {/* <motion.div whileFocus={{ scale: 1.02 }}>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-primary"
          >
            {t("name_label")}
          </label>
          <input
            type="text"
            id="name"
            placeholder={t("name_placeholder")}
            className={`mt-1 w-full p-2 border-b-2 ${errors.name ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:border-primary text-sm`}
            {...register("name", { required: `${t("name_required")}` })}
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">
              {errors.name.message}
            </p>
          )}
        </motion.div> */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label htmlFor="name" className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
              {t("name_label")}
            </label>
            <div className="group">
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  placeholder={t("name_placeholder")}
                  {...register("name", { required: `${t('name_required')}` })}
                  onFocus={() => setFocusedField('name')}
                />

                {focusedField === 'name' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.name && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }} >
                {errors.name?.message}
              </p>
            )}
          </div>

          {/* Email */}
          {/* <motion.div whileFocus={{ scale: 1.02 }}>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-primary"
          >
            {t("email_label")}
          </label>
          <input
            type="email"
            id="email"
            placeholder={t("email_placeholder")}
            className={`mt-1 w-full p-2 border-b-2 ${errors.email ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:border-primary text-sm`}
            {...register("email", {
              required: `${t("email_required")}`,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: `${t("email_invalid")}`,
              },
            })}
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1">
              {errors.email.message}
            </p>
          )}
        </motion.div> */}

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

          {/* Mobile */}
          {/* <motion.div whileFocus={{ scale: 1.02 }}>
          <label
            htmlFor="phoneNumber"
            className="block text-sm font-medium text-primary"
          >
            {t("mobile_label")}
          </label>
          <input
            type="tel"
            id="phoneNumber"
            dir={selected_lang === "ar" ? "rtl" : "ltr"}
            placeholder={t("mobile_placeholder")}
            className={`mt-1 w-full p-2 border-b-2 ${errors.phoneNumber ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:border-primary text-sm`}
            {...register("phoneNumber", {
              required: `${t("mobile_required")}`,
              pattern: {
                value: /^[0-9]{10}$/,
                message: `${t("mobile_invalid")}`,
              },
            })}
          />
          {errors.phoneNumber && (
            <p className="text-xs text-red-500 mt-1">
              {errors.phoneNumber.message}
            </p>
          )}
        </motion.div> */}

          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-primary">
              {t("mobile_label")}
            </label>
            <div className="group">
              <div className="relative">
                <input
                  type="tel"
                  id="phoneNumber"
                  dir={selected_lang === "ar" ? "rtl" : "ltr"}
                  placeholder={t("mobile_placeholder")}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  {...register("phoneNumber", {
                    required: `${t("mobile_required")}`,
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: `${t("mobile_invalid")}`,
                    },
                  })}
                  onFocus={() => setFocusedField('phoneNumber')}
                />
                {focusedField === 'phoneNumber' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.phoneNumber && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }}>
                {errors.phoneNumber?.message}
              </p>
            )}
          </div>

          {/* Role */}
          {/* <div>
            <label
              htmlFor="role"
              className="block text-sm font-medium text-primary"
            >
              {t("role_label")}
            </label>
            <select
              id="role"
              className="mt-1 w-full p-2 border-b-2 border-gray-300 focus:outline-none focus:border-primary text-sm"
              {...register("role", { required: `${t("role_required")}` })}
            >
              <option value="">{t("role_options.select")}</option>
              <option value="NGO">{t("role_options.ngo")}</option>
              <option value="donar">{t("role_options.donar")}</option>
            </select>
            {errors.role && (
              <p className="text-xs text-red-500 mt-1">
                {errors.role.message}
              </p>
            )}
          </div> */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label
              htmlFor="role"
              className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"
                }`}>
              {t("role_label")}
            </label>
            <div className="group">
              <div className="relative">
                <select
                  id="role"
                  className="appearance-none w-full p-3 border-2 border-gray-200 rounded-xl bg-gray-50/50 text-sm sm:text-base text-gray-600 transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 pr-10"
                  {...register("role", { required: `${t("role_required")}` })}
                  onFocus={() => setFocusedField('role')}>
                  <option value="">{t("role_options.select")}</option>
                  <option value="NGO">{t("role_options.ngo")}</option>
                  <option value="donar">{t("role_options.donar")}</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 text-lg">
                  ▼
                </span>
                {focusedField === 'role' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.role && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }}>
                {errors.role?.message}
              </p>
            )}
          </div>

          {/* Password */}
          {/* <div className="relative">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-primary"
            >
              {t("password_label")}
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder={t("password_placeholder")}
              className={`mt-1 w-full p-2 border-b-2 ${errors.password ? "border-red-500" : "border-gray-300"
                } ${selected_lang == "ar" ? "text-right" : "pr-10"} focus:outline-none focus:border-primary text-sm`}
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
              className={`absolute top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 text-lg ${selected_lang === "ar" ? "left-3" : "right-3"
                }`}
            >
              {showPassword ? "👁️" : "🔒"}
            </span>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">
                {errors.password.message}
              </p>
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

          {/* Confirm Password */}
          {/* <div className="relative">
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-primary"
            >
              {t("confirm_password_label")}
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              placeholder={t("confirm_password_placeholder")}
              className={`mt-1 w-full p-2 border-b-2 ${errors.confirmPassword ? "border-red-500" : "border-gray-300"
                } ${selected_lang == "ar" ? "text-right" : "pr-10"} focus:outline-none focus:border-primary text-sm`}
              {...register("confirmPassword", {
                required: `${t("confirm_password_required")}`,
                validate: (value) =>
                  value === password || `${t("confirm_password_not_match")}`,
              })}
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className={`absolute top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 text-lg ${selected_lang === "ar" ? "left-3" : "right-3"
                }`}
            >
              {showConfirmPassword ? "👁️" : "🔒"}
            </span>
            {errors.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div> */}

          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label htmlFor="confirmPassword" className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
              {t("confirm_password_label")}
            </label>
            <div className="group">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "confirmPassword"}
                  id="confirmPassword"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  placeholder={t("confirm_password_placeholder")}
                  dir={selected_lang === "ar" ? "rtl" : "ltr"}
                  {...register("confirmPassword", {
                    required: `${t("confirm_password_required")}`,
                    validate: (value) =>
                      value === password || `${t("confirm_password_not_match")}`,
                  })}
                  onFocus={() => setFocusedField('password')}
                />
                {focusedField === 'confirmPassword' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
                <span
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className={`absolute top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 text-lg ${selected_lang === "ar" ? "left-3" : "right-3"
                    }`}
                >
                  {showConfirmPassword ? "👁️" : "🔒"}
                </span>
              </div>
            </div>

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }} >
                {errors.confirmPassword?.message}
              </p>
            )}
          </div>

          {/* Submit */}
          {/* <motion.button
            type="submit"
            whileHover={isValid ? { scale: 1.05 } : {}}
            whileTap={isValid ? { scale: 0.97 } : {}}
            disabled={!isValid}
            className={`w-full relative overflow-hidden group px-6 py-2 rounded-md font-semibold transition duration-300 ${!isValid
              ? "bg-gray-400 cursor-not-allowed opacity-70"
              : "bg-primary text-white"
              }`}
          >
            {t("signup_btn")}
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
              t("signup_btn")
            )}
          </button>
        </form>
      </div>
    </div >
  );
}
