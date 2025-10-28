"use client";

import { motion } from "framer-motion";
import { navLinks } from "@/lib/navBar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

const footerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  exit: { opacity: 0, y: 50, transition: { duration: 0.4 } },
};

export default function Footer() {
  const pathname = usePathname();
  const selected_lang = useLocale();
  const t = useTranslations("Footer");
  const isArabic = selected_lang === "ar";

  const isActive = (path: string) =>
    pathname === path ? "text-white font-bold" : "hover:text-white";

  return (
    <motion.footer
      className="bg-primary text-gray-700 pt-10 pb-6 border-t border-gray-200"
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ amount: 0.2, once: false }} // Trigger both enter and leave
    >
      <div
        className={`${
          isArabic ? "text-right" : ""
        } max-w-6xl mx-auto px-6 sm:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8`}
      >
        <div>
          <h4 className="font-semibold text-white mb-4">{t("section_1")}</h4>
          <p className="text-sm leading-relaxed text-hover">
            {t("about_details")}
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">{t("section_3")}</h4>
          <ul className="text-sm space-y-2 text-hover">
            {navLinks.map((link, index) =>
              selected_lang == "en" ? (
                <li key={index}>
                  <Link href={link.href} className={isActive(`/en${link.href}`)}>
                    {link.name}
                  </Link>
                </li>
              ) : (
                <li key={index}>
                  <Link href={link.href} className={isActive(`/ar${link.href}`)}>
                    {link.ar_name}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">{t("section_4")}</h4>
          <p className="text-sm mb-2 text-hover">{t("email")}</p>
          <p className="text-sm mb-2 text-hover">{t("phone")}</p>
          <p className="text-sm text-hover">{t("address")}</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 px-6 sm:px-12 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
        <div>© {new Date().getFullYear()} Saqaya. All rights reserved.</div>
        <div className="mt-2 sm:mt-0">
          Designed by <span className="text-white font-medium">CleverWorks</span>
        </div>
      </div>
    </motion.footer>
  );
}
