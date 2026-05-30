"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";

const plans = [
    {
        key: "publicTour",
        highlight: true,
    },
    {
        key: "privateTour",
        highlight: false,
    },
];

const featureKeys = {
    publicTour: ["route", "story", "duration"],
    privateTour: ["route", "language", "group"],
};

export default function PricingSection() {
    const t = useTranslations("pricing");

    return (
        <section
            id="pricing"
            className="relative overflow-hidden bg-[#f3e3d3]/45 px-6 py-24"
        >
            {/* Subtle editorial glow */}
            <div className="absolute left-[-12%] top-20 h-[420px] w-[420px] rounded-full bg-[#C08552]/5 blur-[120px]" />
            <div className="absolute bottom-0 right-[-12%] h-[420px] w-[420px] rounded-full bg-[#8C5A3C]/5 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.6 }}
                        className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#C08552]"
                    >
                        {t("eyebrow")}
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7, delay: 0.08 }}
                        className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#4B2E2B] md:text-[40px]"
                    >
                        {t("title")}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7, delay: 0.16 }}
                        className="mt-6 text-base leading-8 text-[#6f5046]"
                    >
                        {t("description")}
                    </motion.p>
                </div>

                <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
                    {plans.map((plan, index) => {
                        const keys = featureKeys[plan.key as keyof typeof featureKeys];

                        return (
                            <motion.div
                                key={plan.key}
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ duration: 0.7, delay: index * 0.1 }}
                                whileHover={{ y: -4 }}
                                className="relative overflow-hidden rounded-xl border border-[#ead7c6] bg-[#fffaf4] p-8 shadow-sm transition hover:shadow-md text-[#4B2E2B]"
                            >
                                <div>
                                    <h3 className="font-serif text-2xl font-bold">
                                        {t(`${plan.key}.title`)}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-[#6f5046]">
                                        {t(`${plan.key}.description`)}
                                    </p>
                                </div>

                                <div className="my-6 py-4 border-y border-[#ead7c6]/60">
                                    <p className="font-serif text-4xl font-bold tracking-tight text-[#8C5A3C]">
                                        {t(`${plan.key}.price`)}
                                    </p>

                                    <p className="mt-1 text-xs font-semibold text-[#6f5046]/85">
                                        {t(`${plan.key}.label`)}
                                    </p>
                                </div>

                                <div className="space-y-3.5 min-h-[140px]">
                                    {keys.map((feature) => (
                                        <div key={feature} className="flex items-start gap-3">
                                            <div className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#8C5A3C]/10 text-[#8C5A3C]">
                                                <Check className="h-3 w-3" />
                                            </div>

                                            <p className="text-sm leading-6 text-[#6f5046]">
                                                {t(`${plan.key}.features.${feature}`)}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <a
                                    href="#booking"
                                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 ${
                                        plan.highlight
                                            ? "bg-[#8C5A3C] text-[#FFF8F0] hover:bg-[#4B2E2B]"
                                            : "bg-[#FFF8F0] border border-[#ead7c6] text-[#8C5A3C] hover:bg-[#f3e3d3]/30"
                                    }`}
                                >
                                    {t(`${plan.key}.button`)}
                                    <ArrowRight className="h-4 w-4" />
                                </a>
                            </motion.div>
                        );
                    })}
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mx-auto mt-8 max-w-2xl text-center text-xs font-semibold text-[#8C5A3C]"
                >
                    {t("note")}
                </motion.p>
            </div>
        </section>
    );
}