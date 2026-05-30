"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const navItems = [
    { key: "heritage", href: "#heritage" },
    { key: "routes", href: "#routes" },
    { key: "experiences", href: "#experiences" },
    { key: "pricing", href: "#pricing" },
];

export default function Navbar() {
    const t = useTranslations("nav");
    const locale = useLocale();
    const pathname = usePathname();

    const nextLocale = locale === "id" ? "en" : "id";

    return (
        <header className="sticky top-0 z-50 border-b border-[#ead7c6] bg-[#FFF8F0]/90 backdrop-blur-xl">
            <div className="mx-auto grid h-[74px] max-w-7xl grid-cols-3 items-center px-6">
                <Link href="/" className="text-2xl font-bold text-[#8C5A3C]">
                    Jaghana Tour
                </Link>

                <nav className="hidden justify-center gap-12 md:flex">
                    {navItems.map((item, index) => (
                        <a
                            key={item.key}
                            href={item.href}
                            className={`text-base font-semibold tracking-wide text-[#6f5a52] transition hover:text-[#8C5A3C] ${index === 0
                                    ? "border-b-2 border-[#8C5A3C] pb-1 text-[#8C5A3C]"
                                    : ""
                                }`}
                        >
                            {t(item.key)}
                        </a>
                    ))}
                </nav>

                <div className="flex justify-end">
                    <Link
                        href={pathname}
                        locale={nextLocale}
                        className="rounded-full border border-[#8C5A3C]/50 px-6 py-2 text-sm font-bold text-[#8C5A3C] transition hover:bg-[#8C5A3C] hover:text-[#FFF8F0]"
                    >
                        {locale === "id" ? "EN/ID" : "ID/EN"}
                    </Link>
                </div>
            </div>
        </header>
    );
}