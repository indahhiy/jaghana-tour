"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { key: "heritage", href: "#heritage" },
    { key: "routes", href: "#routes" },
    { key: "experiences", href: "#experiences" },
    { key: "pricing", href: "#pricing" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const t = useTranslations("nav");
    const locale = useLocale();
    const pathname = usePathname();

    const nextLocale = locale === "id" ? "en" : "id";

    return (
        <header className="sticky top-0 z-50 border-b border-[#ead7c6] bg-[#FFF8F0]/90 backdrop-blur-xl">
            <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-6 md:grid md:grid-cols-3">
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

                <div className="flex items-center justify-end gap-3">
                    <Link
                        href={pathname}
                        locale={nextLocale}
                        className="rounded-full border border-[#8C5A3C]/50 px-4 py-1.5 text-xs font-bold text-[#8C5A3C] transition hover:bg-[#8C5A3C] hover:text-[#FFF8F0] sm:px-6 sm:py-2 sm:text-sm"
                    >
                        {locale === "id" ? "EN/ID" : "ID/EN"}
                    </Link>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8C5A3C]/30 text-[#8C5A3C] transition hover:bg-[#8C5A3C]/10 md:hidden"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="border-b border-[#ead7c6] bg-[#FFF8F0] md:hidden overflow-hidden"
                    >
                        <nav className="flex flex-col gap-1 px-6 py-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.key}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-base font-semibold tracking-wide text-[#6f5a52] transition hover:text-[#8C5A3C] py-3 border-b border-[#ead7c6]/30 last:border-b-0"
                                >
                                    {t(item.key)}
                                </a>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}