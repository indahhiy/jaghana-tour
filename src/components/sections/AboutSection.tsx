"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Footprints, Landmark, Sparkles } from "lucide-react";

const aboutCards = [
    {
        icon: Sparkles,
        titleKey: "card1Title",
        descKey: "card1Desc",
    },
    {
        icon: Footprints,
        titleKey: "card2Title",
        descKey: "card2Desc",
    },
    {
        icon: Landmark,
        titleKey: "card3Title",
        descKey: "card3Desc",
    },
];

export default function AboutSection() {
    const t = useTranslations("about");

    return (
        <section id="about" className="relative overflow-hidden px-6 py-24">
            {/* Subtle editorial glow */}
            <div className="absolute right-[-12%] top-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#C08552]/5 blur-[120px]" />

            <div className="mx-auto max-w-7xl">
                <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                    >
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#C08552]">
                            {t("eyebrow")}
                        </p>

                        <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight tracking-tight text-[#4B2E2B] md:text-[40px]">
                            {t("title")}
                        </h2>

                        <div className="mt-8 h-0.5 w-16 bg-[#8C5A3C]" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="rounded-xl border border-[#ead7c6] bg-white/45 p-8 shadow-sm md:p-10"
                    >
                        <p className="text-base leading-8 text-[#6f5046]">
                            {t("description1")}
                        </p>

                        <p className="mt-5 text-base leading-8 text-[#6f5046]">
                            {t("description2")}
                        </p>
                    </motion.div>
                </div>

                <div className="mt-12 grid gap-5 md:grid-cols-3">
                    {aboutCards.map((card, index) => (
                        <motion.div
                            key={card.titleKey}
                            initial={{ opacity: 0, y: 26 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.65, delay: index * 0.1 }}
                            whileHover={{ y: -4 }}
                            className="group rounded-xl border border-[#ead7c6] bg-[#fffaf4]/80 p-7 shadow-sm transition hover:shadow-md"
                        >
                            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8C5A3C] text-[#FFF8F0] transition group-hover:bg-[#4B2E2B]">
                                <card.icon className="h-6 w-6" />
                            </div>

                            <h3 className="font-serif text-xl font-bold text-[#4B2E2B]">
                                {t(card.titleKey)}
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-[#6f5046]">
                                {t(card.descKey)}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}