"use client";

import { useTranslations } from "next-intl";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";

function Instagram({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
    );
}

const navLinks = [
    { key: "about", href: "#about" },
    { key: "routes", href: "#routes" },
    { key: "heritage", href: "#heritage" },
    { key: "pricing", href: "#pricing" },
    { key: "faq", href: "#faq" },
];

export default function Footer() {
    const t = useTranslations("footer");

    const whatsappLink = createWhatsAppLink(
        "Halo Jaghana Tour, saya ingin bertanya tentang walking tour."
    );

    return (
        <footer
            id="footer"
            className="relative overflow-hidden border-t border-[#ead7c6] bg-[#4B2E2B] px-6 py-14 text-[#FFF8F0]"
        >
            <div className="absolute left-[-12%] top-[-40%] h-96 w-96 rounded-full bg-[#C08552]/20 blur-[100px]" />

            <div className="relative z-10 mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
                <div>
                    <p className="text-3xl font-bold text-[#FFF8F0]">Jaghana Tour</p>
                    <p className="mt-4 max-w-sm leading-7 text-[#f3e3d3]">
                        {t("description")}
                    </p>

                    <div className="mt-6 flex gap-3">
                        <a
                            href="https://www.instagram.com/jaghanatour"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF8F0]/10 text-[#FFF8F0] transition hover:-translate-y-1 hover:bg-[#C08552]"
                        >
                            <Instagram className="h-5 w-5" />
                        </a>

                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF8F0]/10 text-[#FFF8F0] transition hover:-translate-y-1 hover:bg-[#C08552]"
                        >
                            <MessageCircle className="h-5 w-5" />
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="mb-5 font-bold text-[#C08552]">
                        {t("navigation")}
                    </h3>
                    <ul className="space-y-3">
                        {navLinks.map((link) => (
                            <li key={link.key}>
                                <a
                                    href={link.href}
                                    className="text-[#f3e3d3] transition hover:text-[#C08552]"
                                >
                                    {t(`links.${link.key}`)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="mb-5 font-bold text-[#C08552]">{t("social")}</h3>
                    <ul className="space-y-3 text-[#f3e3d3]">
                        <li>
                            <a
                                href="https://www.instagram.com/jaghanatour"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition hover:text-[#C08552]"
                            >
                                Instagram
                            </a>
                        </li>
                        <li>
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition hover:text-[#C08552]"
                            >
                                WhatsApp
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="mb-5 font-bold text-[#C08552]">{t("contact")}</h3>
                    <ul className="space-y-4 text-[#f3e3d3]">
                        <li className="flex gap-3">
                            <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C08552]" />
                            Yogyakarta, Indonesia
                        </li>
                        <li className="flex gap-3">
                            <Mail className="mt-1 h-5 w-5 shrink-0 text-[#C08552]" />
                            hello@jaghanatour.com
                        </li>
                    </ul>
                </div>
            </div>

            <div className="relative z-10 mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-[#FFF8F0]/10 pt-6 text-sm text-[#f3e3d3] md:flex-row">
                <p>© 2026 Jaghana Tour. {t("rights")}</p>
                <p>Yogyakarta Walking Tour since 2023.</p>
            </div>
        </footer>
    );
}