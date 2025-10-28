// components/LanguageSwitcher.tsx
'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { FaGlobe } from 'react-icons/fa';


export default function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();
    const locale = useLocale();
   

    const toggleLocale = () => {
        const newLocale = locale === 'en' ? 'ar' : 'en';
        router.push(pathname, { locale: newLocale });
    };

    return (
        <button
            onClick={toggleLocale}
            aria-label="Toggle language"
            className="ml-4 text-white hover:text-gray-300"
        >
            <FaGlobe size={20} />
        </button>
    );
}
