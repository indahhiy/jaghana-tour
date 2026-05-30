"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";

export default function CTASection() {
    const t = useTranslations("cta");

    const whatsappLink = createWhatsAppLink(
        "Halo Jaghana Tour, saya ingin booking walking tour. Bisa dibantu informasinya?"
    );

    return (
        <section
            id="booking"
            className="relative overflow-hidden bg-[#FFF8F0] px-6 py-24"
        >
            {/* Subtle editorial glow */}
            <div className="absolute left-[-12%] top-10 h-[440px] w-[440px] rounded-full bg-[#C08552]/5 blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] h-[520px] w-[520px] rounded-full bg-[#8C5A3C]/5 blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className="relative z-10 mx-auto max-w-5xl overflow-hidden rounded-2xl bg-[#4B2E2B] p-6 text-center shadow-xl sm:p-10 md:p-14"
            >
                <div className="absolute left-[-80px] top-[-80px] h-56 w-56 rounded-full bg-[#C08552]/10 blur-3xl" />
                <div className="absolute bottom-[-80px] right-[-80px] h-72 w-72 rounded-full bg-[#FFF8F0]/5 blur-3xl" />

                <div className="relative z-10">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#C08552]">
                        {t("eyebrow")}
                    </p>

                    <h2 className="mx-auto max-w-3xl font-serif text-3xl font-bold leading-tight text-[#FFF8F0] md:text-5xl">
                        {t("title")}
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#f3e3d3]/90">
                        {t("description")}
                    </p>

                    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF8F0] px-7 py-2.5 text-sm font-bold text-[#8C5A3C] transition hover:-translate-y-0.5 hover:bg-[#f3e3d3]"
                        >
                            <MessageCircle className="h-5 w-5" />
                            {t("button")}
                        </a>

                        <a
                            href="#routes"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FFF8F0]/20 px-7 py-2.5 text-sm font-bold text-[#FFF8F0] transition hover:-translate-y-0.5 hover:bg-[#FFF8F0]/10"
                        >
                            {t("secondary")}
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}