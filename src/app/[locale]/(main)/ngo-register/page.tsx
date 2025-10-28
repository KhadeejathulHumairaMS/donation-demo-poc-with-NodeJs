"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { handleNGORegistration } from "@/lib/actions/ngoAction";

export type NGOFormValues = {
  ngoName: string;
  acronym: string;
  website: string;
  ngoType: string;
  activity: string;
  social_media: string;
  mobile_number: string;
  city: string;

};

export default function RegisterNGO() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NGOFormValues>({
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const [success, setSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const t = useTranslations("RegisterNGOPage");
  const selected_lang = useLocale()

  const onSubmit: SubmitHandler<NGOFormValues> = (data) => {
    // Replace with your API call
    setSuccess(true);
    reset();
    setIsSubmitting(false);
    setFocusedField(null);
    handleNGORegistration(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#f4f4fc] to-[#e6e6f5] px-4 sm:px-6 lg:px-8 py-10 " dir={selected_lang === "ar" ? "rtl" : "ltr"}>
      {/* Animated background */}
      {/* <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200/40 to-pink-200/40 rounded-full animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-200/40 to-indigo-200/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-to-br from-yellow-200/40 to-orange-200/40 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
      </div> */}

      <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-8 lg:p-10 rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md border border-white/20 relative z-10 transform transition-all duration-500 hover:shadow-3xl" style={{ animation: 'fadeInUp 0.6s ease-out' }}>
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#00B4D8] bg-clip-text mb-3" style={{ backgroundSize: '200% 200%', animation: 'gradientText 3s ease infinite' }}>
            {t("title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#00B4D8] mx-auto rounded-full" style={{ animation: 'slideIn 1s ease-out' }}></div>
        </div>
        {success && (
          <div className="mb-4 text-green-600 text-center font-medium">
            {t("success_message")}
          </div>
        )}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="text-left" dir={selected_lang === "ar" ? "rtl" : "ltr"}>
          {/* NGO Name */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label htmlFor="ngoName" className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
              {t("name_label")}
            </label>

            <div className="group">
              <div className="relative">
                <input
                  type="text"
                  id="ngoName"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  placeholder={t("name_placeholder")}
                  {...register("ngoName", { required: `${t('name_required')}` })}
                  onFocus={() => setFocusedField('ngoName')}
                />

                {focusedField === 'ngoName' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.ngoName && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }} >
                {errors.ngoName?.message}
              </p>
            )}
          </div>

          {/* Acronym */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label
              htmlFor="acronym"
              className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"
                }`}
            >
              {t("acronym")}
            </label>

            <div className="group">
              <div className="relative">
                <input
                  type="text"
                  id="acronym"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  placeholder={t("acronym_placeholder")}
                  {...register("acronym", { required: `${t("acronym_required")}` })}
                  onFocus={() => setFocusedField('acronym')}
                />
                {focusedField === 'acronym' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.acronym && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }}>
                {errors.acronym?.message}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >

            <label
              htmlFor="mobile_number"
              className="block text-sm font-medium text-primary"
            >
              {t("mobile_number_label")}
            </label>
            <div className="group">
              <div className="relative">
                <input
                  type="tel"
                  id="mobile_number"
                  dir={selected_lang === "ar" ? "rtl" : "ltr"}
                  placeholder={t("mobile_number_placeholder")}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  {...register("mobile_number", {
                    required: `${t("mobile_number_required")}`,
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: `${t("mobile_number_invalid")}`,
                    },
                  })}
                  onFocus={() => setFocusedField('mobile_number')}
                />
                {focusedField === 'mobile_number' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.mobile_number && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }}>
                {errors.mobile_number?.message}
              </p>
            )}
          </div>
          {/* Type */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label
              htmlFor="ngoType"
              className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"
                }`}
            >
              {t("type_lable")}
            </label>
            <div className="group">
              <div className="relative">
                <select
                  id="ngoType"
                  className="appearance-none w-full p-3 border-2 border-gray-200 rounded-xl bg-gray-50/50 text-sm sm:text-base text-gray-600 transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 pr-10"
                  {...register("ngoType", { required: `${t("type_required")}` })}
                  onFocus={() => setFocusedField('ngoType')}
                >
                  <option value="">{t("type_options.select")}</option>
                  <option value="education">{t("type_options.education")}</option>
                  <option value="healthcare">{t("type_options.healthcare")}</option>
                  <option value="environment">{t("type_options.environment")}</option>
                  <option value="community_development">{t("type_options.community_development")}</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 text-lg">
                  ▼
                </span>
                {focusedField === 'ngoType' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.ngoType && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }}>
                {errors.ngoType?.message}
              </p>
            )}
          </div>

          {/* Activity */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label
              htmlFor="activity"
              className={`block text-sm font-medium text-primary ${selected_lang === "ar" ? "text-right" : "text-left"
                }`}
            >
              {t("activity_label")}
            </label>
            <div className="group">
              <div className="relative">
                <select
                  id="activity"
                  className="appearance-none w-full p-3 border-2 border-gray-200 rounded-xl bg-gray-50/50 text-sm sm:text-base text-gray-600 transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 pr-10"
                  {...register("activity", { required: `${t("activity_required")}` })}
                  onFocus={() => setFocusedField('activity')}>
                  <option value="">{t("activity_options.select")}</option>
                  <option value="education">{t("activity_options.education")}</option>
                  <option value="healthcare">{t("activity_options.healthcare")}</option>
                  <option value="environment">{t("activity_options.environment")}</option>
                  <option value="poverty_relief">{t("activity_options.poverty_relief")}</option>
                  <option value="animal_welfare">{t("activity_options.animal_welfare")}</option>
                </select>
                <span className="pointer-events-none absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 text-lg">
                  ▼
                </span>
                {focusedField === 'activity' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.activity && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }}>
                {errors.activity?.message}
              </p>
            )}
          </div>

          {/* NGO Website */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label htmlFor="website" className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"}`}>
              {t("ngo_webite")}
            </label>
            <div className="group">
              <div className="relative">
                <input
                  type="url"
                  id="website"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  placeholder={t("website_placeholder")}
                  {...register("website", { required: `${t('website_required')}` })}
                  onFocus={() => setFocusedField('website')}
                />
                {focusedField === 'website' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.website && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }}>
                {errors.website?.message}
              </p>
            )}
          </div>

          {/* Social Link */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label htmlFor="social_media" className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"}`}>
              {t("social_media")}
            </label>
            <div className="group">
              <div className="relative">
                <input
                  type="url"
                  id="social_media"
                  placeholder={t("social_media_placeholder")}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  {...register("social_media", { required: `${t('social_media_required')}` })}
                  onFocus={() => setFocusedField('social_media')}
                />
                {focusedField === 'social_media' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.social_media && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }}>
                {errors.social_media?.message}
              </p>
            )}
          </div>

          {/* City */}
          <div className={`mb-4 ${selected_lang === 'ar' ? "text-right" : "text-left"}`} >
            <label htmlFor="city" className={`block text-sm font-medium text-primary ${selected_lang === 'ar' ? "text-right" : "text-left"}`}>
              {t("city_label")}
            </label>
            <div className="group">
              <div className="relative">
                <input
                  type="text"
                  id="city"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all duration-300 focus:outline-none focus:border-[#0077B6] focus:shadow-lg focus:shadow-[#00B4D8]/20 focus:scale-105 bg-gray-50/50 text-sm sm:text-base text-gray-600"
                  placeholder={t("city_placeholder")}
                  {...register("city", { required: `${t('city_required')}` })}
                  onFocus={() => setFocusedField('city')}
                />
                {focusedField === 'city' && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0077B6]/10 to-[#00B4D8]/10 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
            {errors.city && (
              <p className="text-red-500 text-sm mt-2" style={{ animation: 'shake 0.5s ease-in-out' }}>
                {errors.city?.message}
              </p>
            )}
          </div>



          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/50 text-sm sm:text-base ${isSubmitting
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-2xl hover:shadow-purple-500/30'
              }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Processing...</span>
              </div>
            ) : (
              t("submit_btn")
            )}
          </button>

        </form>
      </div>
    </div>
  );
}