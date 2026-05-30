"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
    Languages,
    Route,
    Users,
    ArrowRight,
} from "lucide-react";

const features = [
    {
        key: "custom",
        icon: Route,
    },
    {
        key: "group",
        icon: Users,
    },
    {
        key: "language",
        icon: Languages,
    },
];

export default function PrivateTourSection() {
    const t = useTranslations("privateTour");

    return (
        <section
            id="private-tour"
            className="relative overflow-hidden bg-[#FFF8F0] px-6 py-24"
        >
            {/* Subtle editorial glow */}
            <div className="absolute left-[-12%] top-10 h-[420px] w-[420px] rounded-full bg-[#C08552]/5 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="overflow-hidden rounded-2xl bg-[#4B2E2B]">
                    <div className="grid lg:grid-cols-2">
                        <div className="p-6 sm:p-10 md:p-14">
                            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#C08552]">
                                {t("eyebrow")}
                            </p>

                            <h2 className="max-w-xl font-serif text-3xl font-bold leading-tight text-[#FFF8F0] md:text-[40px]">
                                {t("title")}
                            </h2>

                            <p className="mt-6 max-w-xl text-base leading-8 text-[#f3e3d3]">
                                {t("description")}
                            </p>

                            <a
                                href="#footer"
                                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFF8F0] px-6 py-3 text-sm font-bold text-[#8C5A3C] transition hover:-translate-y-0.5 hover:bg-[#f3e3d3]"
                            >
                                {t("button")}
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>

                        <div className="grid gap-5 p-6 sm:p-10 md:p-14">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;

                                return (
                                    <motion.div
                                        key={feature.key}
                                        initial={{ opacity: 0, x: 30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.6,
                                            delay: index * 0.1,
                                        }}
                                        whileHover={{ x: 4 }}
                                        className="rounded-xl border border-white/10 bg-white/5 p-6"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C08552] text-white">
                                                <Icon className="h-5 w-5" />
                                            </div>

                                            <div>
                                                <h3 className="font-serif text-lg font-bold text-[#FFF8F0]">
                                                    {t(`features.${feature.key}.title`)}
                                                </h3>

                                                <p className="mt-2 text-sm leading-6 text-[#f3e3d3]/90">
                                                    {t(`features.${feature.key}.description`)}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}