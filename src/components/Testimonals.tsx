"use client"
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useLocale } from "next-intl";

const testimonials = [
    {
        name: 'Ayesha',
        ar_name: 'عائشة',
        message: 'This platform helped our NGO raise funds efficiently!',
        ar_message: 'ساعدتنا هذه المنصة على جمع التبرعات بكفاءة!'
    },
    {
        name: 'Rahul',
        ar_name: 'راهول',
        message: 'Donating was seamless and I could track the impact!',
        ar_message: 'كانت عملية التبرع سهلة وتمكنت من تتبع الأثر!'
    },
    {
        name: 'Fatima',
        ar_name: 'فاطمة',
        message: 'Saqaya gave our water project global visibility.',
        ar_message: 'ساعدتنا سقيا على جعل مشروع المياه لدينا معروفًا عالميًا.'
    },
    {
        name: 'John',
        ar_name: 'جون',
        message: 'The donation experience is intuitive and trustworthy.',
        ar_message: 'كانت تجربة التبرع سهلة الفهم وموثوقة.'
    },
    {
        name: 'Laila',
        ar_name: 'ليلى',
        message: 'We received generous support thanks to this platform.',
        ar_message: 'تلقينا دعمًا سخيًا بفضل هذه المنصة.'
    },
    {
        name: 'Aditya',
        ar_name: 'أديتيا',
        message: 'Amazing UI and great initiative for non-profits.',
        ar_message: 'واجهة مستخدم رائعة ومبادرة مميزة للمنظمات غير الربحية.'
    },
];

export default function SwiperHome() {
    const selected_lang = useLocale();
    return (
        <div className="px-4 sm:px-8 lg:px-16 py-8 max-w-7xl mx-auto" dir={selected_lang === "ar" ? "rtl" : "ltr"}>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary text-center mb-8 relative">
                {selected_lang === "ar" ? "الشهادات" : "Testimonials"}
                <span className="block w-16 sm:w-20 lg:w-24 h-1 bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#00B4D8] mx-auto mt-2 rounded-full"></span>
            </h1>
            <Swiper
                modules={[Pagination, Navigation, Autoplay]}
                pagination={{ clickable: true, el: '.custom-swiper-pagination' }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                spaceBetween={24}
                slidesPerView={1}
                breakpoints={{
                    640: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
            >
                {testimonials.map((t, i) => (
                    selected_lang === 'ar' ? (<SwiperSlide key={i}>
                        <div className="bg-primary  p-6 sm:p-8 rounded-lg shadow-md h-full flex flex-col justify-center min-h-[220px] mx-2 mb-4">
                            <p className="text-hover italic mb-4 text-base sm:text-lg">“{t.ar_message}”</p>
                            <span className="text-hover font-medium text-sm sm:text-base">- {t.ar_name}</span>
                        </div>
                    </SwiperSlide>) : (<SwiperSlide key={i}>
                        <div className="bg-primary  p-6 sm:p-8 rounded-lg shadow-md h-full flex flex-col justify-center min-h-[220px] mx-2 mb-4">
                            <p className="text-hover italic mb-4 text-base sm:text-lg">“{t.message}”</p>
                            <span className="text-hover font-medium text-sm sm:text-base">- {t.name}</span>
                        </div>
                    </SwiperSlide>)


                ))}
            </Swiper>

        </div>
    )
}