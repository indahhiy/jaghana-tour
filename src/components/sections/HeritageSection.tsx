"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { heritageStories } from "@/data/heritageStories";
import {
    ArrowRight,
    Building2,
    Crown,
    Landmark,
    Route,
    ScrollText,
} from "lucide-react";

const heritageItems = [
    {
        key: "jogja",
        icon: Landmark,
        image: "/images/heritage/jogja-history.jpg",
        number: "01",
    },
    {
        key: "axis",
        icon: Route,
        image: "/images/heritage/sumbu-filosofi.jpg",
        number: "02",
    },
    {
        key: "kotagede",
        icon: ScrollText,
        image: "/images/heritage/kotagede.png",
        number: "03",
    },
    {
        key: "prawirotaman",
        icon: Building2,
        image: "/images/heritage/prawirotaman.jpg",
        number: "04",
    },
    {
        key: "pakualaman",
        icon: Crown,
        image: "/images/heritage/pakualaman.png",
        number: "05",
    },
];

export default function HeritageSection() {
    const t = useTranslations("heritage");
    const locale = useLocale() as "id" | "en";
    const [activeIndex, setActiveIndex] = useState(0);

    const activeItem = heritageItems[activeIndex];
    const ActiveIcon = activeItem.icon;

    return (
        <section
            id="heritage"
            className="relative overflow-hidden bg-[#FFF8F0] px-6 py-24"
        >
            <div className="absolute right-[-12%] top-20 h-[480px] w-[480px] rounded-full bg-[#C08552]/5 blur-[120px]" />
            <div className="absolute left-[-12%] bottom-10 h-[480px] w-[480px] rounded-full bg-[#8C5A3C]/5 blur-[120px]" />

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

                <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                        className="space-y-3"
                    >
                        {heritageItems.map((item, index) => {
                            const Icon = item.icon;
                            const isActive = activeIndex === index;

                            return (
                                <button
                                    key={item.key}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    onClick={() => {
                                        setActiveIndex(index);
                                        if (typeof window !== "undefined" && window.innerWidth < 1024) {
                                            document.getElementById("heritage-detail")?.scrollIntoView({ behavior: "smooth" });
                                        }
                                    }}
                                    className={`group flex w-full items-center gap-5 rounded-xl border p-4 text-left transition ${isActive
                                        ? "border-[#8C5A3C]/40 bg-[#8C5A3C] text-[#FFF8F0] shadow-md shadow-[#8C5A3C]/10"
                                        : "border-[#ead7c6] bg-[#fffaf4]/70 text-[#4B2E2B] hover:-translate-y-0.5 hover:bg-white/80"
                                        }`}
                                >
                                    <div
                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${isActive
                                            ? "bg-[#FFF8F0]/15 text-[#FFF8F0]"
                                            : "bg-[#f3e3d3] text-[#8C5A3C] group-hover:bg-[#8C5A3C] group-hover:text-[#FFF8F0]"
                                            }`}
                                    >
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="mb-1 flex items-center gap-3">
                                            <span
                                                className={`text-xs font-bold tracking-[0.25em] ${isActive ? "text-[#f3e3d3]" : "text-[#C08552]"
                                                    }`}
                                            >
                                                {item.number}
                                            </span>

                                            <h3 className="font-serif text-lg font-bold truncate">
                                                {t(`items.${item.key}.title`)}
                                            </h3>
                                        </div>

                                        <p
                                            className={`line-clamp-1 text-xs ${isActive ? "text-[#FFF8F0]/75" : "text-[#6f5046]"
                                                }`}
                                        >
                                            {t(`items.${item.key}.subtitle`)}
                                        </p>
                                    </div>

                                    <ArrowRight
                                        className={`h-4 w-4 shrink-0 transition ${isActive
                                            ? "translate-x-1 text-[#FFF8F0]"
                                            : "text-[#C08552] group-hover:translate-x-1"
                                            }`}
                                    />
                                </button>
                            );
                        })}
                    </motion.div>

                    <motion.div
                        id="heritage-detail"
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="relative min-h-[500px] overflow-hidden rounded-2xl border border-[#ead7c6] bg-[#fffaf4] shadow-lg scroll-mt-24"
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeItem.key}
                                initial={{ opacity: 0, scale: 1.02 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.99 }}
                                transition={{ duration: 0.45 }}
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage: `url(${activeItem.image})`,
                                }}
                            />
                        </AnimatePresence>

                        <div className="absolute inset-0 bg-gradient-to-t from-[#4B2E2B]/90 via-[#4B2E2B]/35 to-transparent" />

                        <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-[#FFF8F0]/90 px-3.5 py-1.5 text-xs font-bold text-[#8C5A3C] backdrop-blur-sm shadow-sm">
                            <ActiveIcon className="h-3.5 w-3.5" />
                            {activeItem.number}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`${activeItem.key}-content`}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35 }}
                                className="absolute bottom-0 left-0 right-0 p-8 md:p-10"
                            >
                                <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-[#C08552]">
                                    {t(`items.${activeItem.key}.subtitle`)}
                                </p>

                                <h3 className="max-w-xl font-serif text-2xl font-bold leading-tight text-[#FFF8F0] md:text-3xl">
                                    {t(`items.${activeItem.key}.title`)}
                                </h3>

                                <p className="mt-4 max-w-xl text-sm leading-7 text-[#f3e3d3]/95">
                                    {t(`items.${activeItem.key}.description`)}
                                </p>

                                <Link
                                    href={`/heritage/${heritageStories[activeIndex].slug[locale]}`}
                                    locale={locale}
                                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFF8F0] px-5 py-2.5 text-sm font-bold text-[#8C5A3C] transition hover:-translate-y-0.5 hover:bg-[#f3e3d3]"
                                >
                                    {t("cta")}
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}