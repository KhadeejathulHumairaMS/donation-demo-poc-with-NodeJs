"use client";
import { useState } from 'react';
import { navLinks } from "@/lib/navBar";
import Link from 'next/link';
import LanguageSwitcher from "@/components/navbar/LanguageSelector";
import { useLocale, useTranslations } from "next-intl";
import { useSidebar } from '@/context/SidebarContext';
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function SideBarNav() {
  const { isOpen, setIsOpen } = useSidebar();
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };
  const selected_lang = useLocale();
  const t=useTranslations("SideBarNav")


  const handleLogout = () => {
    logout();
    setIsOpen(false);
    router.push("/login");
  };

  return (
    <div className="z-50">
      {/* Overlay */}
      {/* The ouside area  */}
      {isOpen && (
        <div
          className="fixed inset-0  backdrop-blur-sm  z-40"
          onClick={toggleSidebar}
        />
      )}
      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-primary transform ${isOpen ? 'translate-x-0' : 'translate-x-full'
          } transition-transform duration-300 ease-in-out z-50`}
        onClick={e => e.stopPropagation()} // Prevent sidebar clicks from closing it
      >
        <nav className="mt-16 flex flex-col space-y-4" dir={selected_lang === 'ar' ? 'rtl' : 'ltr'}>
          <button
            className={`${selected_lang==='ar'?"left-4":"right-4"} absolute top-4 text-2xl z-60`}
            onClick={toggleSidebar} 
          >
            &#x2715;
          </button>
          {navLinks.map((link) => (
            selected_lang == 'en' ?
              <Link
                key={link.name}
                href={link.href}
                className="text-white py-2 px-4 hover:bg-button_hover"
                onClick={toggleSidebar}>
                {link.name}
              </Link>
              :
              <Link
                key={link.name}
                href={link.href}
                className="text-white py-2 px-4 hover:bg-button_hover"
                onClick={toggleSidebar}>
                {link.ar_name}
              </Link>
          ))}
          
          {/* Show Logout button if logged in */}
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className={`${selected_lang==='ar'?"text-right":"text-left"} text-white py-2 px-4 hover:bg-button_hover `}
            >
              {t("logout")}
            </button>
          )}
        </nav>
        {/* Language Switcher at the bottom */}
        <div className="absolute bottom-6 left-0 w-full flex items-center justify-center space-x-2">
          <LanguageSwitcher />
          <span className="text-white text-sm bg-primary px-2 py-1 rounded">
            {selected_lang === "ar" ? "العربية" : selected_lang === "en" ? "English" : selected_lang}
          </span>
        </div>
      </div>
      {/* Sidebar Toggle Button */}
      <button
        className={`absolute bottom-4 right-3 text-2xl z-60 ${isOpen ? 'hidden' : 'block'} `}
        onClick={toggleSidebar}
      >
        ☰
      </button>
    </div>
  );
}