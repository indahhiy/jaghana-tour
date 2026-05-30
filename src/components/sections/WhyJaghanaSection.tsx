"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { BookOpenText, HeartHandshake, Landmark, Languages } from "lucide-react";

const items = [
    {
        key: "storytelling",
        icon: BookOpenText,
    },
    {
        key: "smallGroup",
        icon: HeartHandshake,
    },
    {
        key: "heritage",
        icon: Landmark,
    },
    {
        key: "bilingual",
        icon: Languages,
    },
];

export default function WhyJaghanaSection() {
    const t = useTranslations("whyJaghana");

    return (
        <section className="relative overflow-hidden bg-[#FFF8F0] px-6 py-24">
            {/* Subtle editorial glow */}
            <div className="absolute left-[-10%] top-20 h-[420px] w-[420px] rounded-full bg-[#C08552]/5 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                        className="lg:sticky lg:top-28"
                    >
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#C08552]">
                            {t("eyebrow")}
                        </p>

                        <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight tracking-tight text-[#4B2E2B] md:text-[40px]">
                            {t("title")}
                        </h2>

                        <p className="mt-6 max-w-xl text-base leading-8 text-[#6f5046]">
                            {t("description")}
                        </p>
                    </motion.div>

                    <div className="grid gap-5 md:grid-cols-2">
                        {items.map((item, index) => (
                            <motion.div
                                key={item.key}
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ duration: 0.65, delay: index * 0.08 }}
                                whileHover={{ y: -4 }}
                                className="group rounded-xl border border-[#ead7c6] bg-[#fffaf4]/80 p-7 shadow-sm transition hover:shadow-md"
                            >
                                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8C5A3C] text-[#FFF8F0] transition group-hover:bg-[#4B2E2B]">
                                    <item.icon className="h-6 w-6" />
                                </div>

                                <h3 className="font-serif text-xl font-bold text-[#4B2E2B]">
                                    {t(`items.${item.key}.title`)}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-[#6f5046]">
                                    {t(`items.${item.key}.description`)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}