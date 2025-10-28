"use client"

import Link from "next/link";
import { navLinks } from "@/lib/navBar";
import { usePathname, useRouter } from "next/navigation";
import SidebarNav from "@/components/navbar/Sidebar";
import { useLocale, useTranslations } from 'next-intl';
import LanguageSwitcher from "@/components/navbar/LanguageSelector";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { isLoggedIn, userName, logout } = useAuth();
  const selected_lang = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('Navbar');
  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <nav>
      <div className="flex bg-primary h-16 justify-between items-center p-4 sm:p-6 md:p-10 text-pink-50 text-base sm:text-lg font-semibold relative" >
        <span><Link href="/" className="flex items-center space-x-2 text-primary font-bold text-lg sm:text-xl">
          <img src="/logo.png" alt="Logo" className="w-10 h-10" />
          <span>Saqaya</span>
        </Link></span>
        
        {/* center nav menu */}
        <div className="md:flex hidden list-none gap-x-2 sm:gap-x-4">
          {
            navLinks.map((link) => (
              selected_lang == 'en' ?
                <Link key={link.name} href={link.href} className={`${pathname === `/en${link.href}` ? "bg-white p-2 text-primary rounded" : "p-2 hover:text-button_hover"}`}>{link.name}</Link>
                : <Link key={link.ar_name} href={link.href} className={`${pathname === `/ar${link.href}` ? "bg-white p-2 text-primary rounded" : "p-2 hover:text-button_hover"}`}>{link.ar_name}</Link>
            ))
          }
        </div>
        <div className="md:flex hidden list-none gap-x-2 sm:gap-x-4 items-center">
          {isLoggedIn && userName && (
            <div className="flex items-center gap-2 sm:gap-3 ml-2">
              <Link
                href="/profile"
                className="text-white px-3 py-1 rounded truncate max-w-[90px] sm:max-w-[140px]"
                title="Go to Profile"
              >
                {userName}
              </Link>
              <button
                onClick={handleLogout}
                className="bg-primary p-2 text-white rounded hover:text-button_hover transition-colors duration-200">
                {t('logout')}
              </button>
            </div>
          )}
          <LanguageSwitcher />
        </div>
        {/* For side Navbar feature */}
        <div className="md:hidden"><SidebarNav /></div>
      </div>
    </nav>
  )
}