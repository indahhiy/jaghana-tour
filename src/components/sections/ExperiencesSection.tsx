"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
    Camera,
    Footprints,
    MapPinned,
    Paintbrush,
    ScrollText,
    UsersRound,
} from "lucide-react";

const experiences = [
    {
        key: "walking",
        icon: Footprints,
        className: "md:col-span-2",
    },
    {
        key: "storytelling",
        icon: ScrollText,
        className: "",
    },
    {
        key: "batik",
        icon: Paintbrush,
        className: "",
    },
    {
        key: "local",
        icon: MapPinned,
        className: "",
    },
    {
        key: "private",
        icon: UsersRound,
        className: "",
    },
    {
        key: "photo",
        icon: Camera,
        className: "md:col-span-2",
    },
];

export default function ExperiencesSection() {
    const t = useTranslations("experiences");

    return (
        <section
            id="experiences"
            className="relative overflow-hidden bg-[#f3e3d3]/45 px-6 py-24"
        >
            {/* Subtle editorial glow */}
            <div className="absolute right-[-12%] top-10 h-[460px] w-[460px] rounded-full bg-[#C08552]/5 blur-[120px]" />
            <div className="absolute left-[-12%] bottom-10 h-[460px] w-[460px] rounded-full bg-[#8C5A3C]/5 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="mb-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                    >
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#C08552]">
                            {t("eyebrow")}
                        </p>

                        <h2 className="max-w-2xl font-serif text-3xl font-bold leading-tight tracking-tight text-[#4B2E2B] md:text-[40px]">
                            {t("title")}
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="max-w-2xl text-base leading-8 text-[#6f5046]"
                    >
                        {t("description")}
                    </motion.p>
                </div>

                <div className="grid auto-rows-auto gap-5 md:grid-cols-4 md:auto-rows-[220px]">
                    {experiences.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.key}
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ duration: 0.65, delay: index * 0.07 }}
                                whileHover={{ y: -4 }}
                                className={`group relative overflow-hidden rounded-xl border border-[#ead7c6] bg-[#fffaf4]/85 p-6 shadow-sm transition hover:shadow-md ${item.className}`}
                            >
                                {/* Expanding hover circle */}
                                <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#8C5A3C]/5 transition-transform duration-500 ease-out group-hover:scale-[3.5] pointer-events-none z-0" />

                                <div className="relative z-10 flex h-full flex-col justify-between">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8C5A3C] text-[#FFF8F0] transition group-hover:bg-[#4B2E2B]">
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <h3 className="font-serif text-xl font-bold text-[#4B2E2B]">
                                            {t(`items.${item.key}.title`)}
                                        </h3>
                                        <p className="mt-2 text-xs leading-6 text-[#6f5046]">
                                            {t(`items.${item.key}.description`)}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}