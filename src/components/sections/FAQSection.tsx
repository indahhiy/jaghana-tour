"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = ["language", "duration", "price", "private", "batik", "booking"];

export default function FAQSection() {
    const t = useTranslations("faq");
    const [active, setActive] = useState<string>("language");

    return (
        <section
            id="faq"
            className="relative overflow-hidden bg-[#FFF8F0] px-6 py-24"
        >
            {/* Subtle editorial glow */}
            <div className="absolute left-[-12%] top-20 h-[420px] w-[420px] rounded-full bg-[#C08552]/5 blur-[120px]" />
            <div className="absolute bottom-10 right-[-12%] h-[420px] w-[420px] rounded-full bg-[#8C5A3C]/5 blur-[120px]" />

            <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7 }}
                    className="lg:sticky lg:top-28 lg:self-start"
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

                <div className="divide-y divide-[#ead7c6]/80 border-t border-b border-[#ead7c6]/80">
                    {faqs.map((item, index) => {
                        const isOpen = active === item;

                        return (
                            <motion.div
                                key={item}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                className="overflow-hidden"
                            >
                                <button
                                    type="button"
                                    onClick={() => setActive(isOpen ? "" : item)}
                                    className="group flex w-full items-center justify-between gap-5 py-5 text-left transition-colors duration-250 hover:text-[#8C5A3C]"
                                >
                                    <h3 className="font-serif text-base font-bold text-[#4B2E2B] group-hover:text-[#8C5A3C] transition-colors md:text-lg">
                                        {t(`items.${item}.question`)}
                                    </h3>

                                    <ChevronDown
                                        className={`h-5 w-5 shrink-0 text-[#8C5A3C] transition-transform duration-300 ${
                                            isOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.28 }}
                                        >
                                            <p className="pb-5 text-sm leading-7 text-[#6f5046]">
                                                {t(`items.${item}.answer`)}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}