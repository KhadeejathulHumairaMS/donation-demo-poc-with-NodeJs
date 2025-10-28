"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
type errorProps = {
    reset: () => void;
}

export default function Error({reset}: errorProps) {
    const selected_lang = useLocale();
    const t = useTranslations("Login");
  return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 ">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-primary px-4 py-4 sm:px-8 sm:py-6 rounded shadow w-11/12 max-w-xs sm:max-w-md md:max-w-lg"
            dir={selected_lang === "ar" ? "rtl" : "ltr"}
          >
            <p className="text-white text-lg font-semibold mb-2">{t("login_failed")}</p>
            <p className="text-white text-sm break-words">Login Failed</p>
            <button
              className="mt-4 bg-white text-primary px-4 py-2 rounded w-full sm:w-auto" onClick={() => reset()}>       
              {t("close")}
            </button>
          </motion.div>
        </div>
  );
}