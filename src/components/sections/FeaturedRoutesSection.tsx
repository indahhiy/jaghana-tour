"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, Ticket } from "lucide-react";

const routes = [
    {
        key: "kotagede",
        href: "/routes/kotagede",
        image: "/images/routes/kotagede.png",
        tag: "Heritage",
    },
    {
        key: "prawirotaman",
        href: "/routes/prawirotaman",
        image: "/images/routes/prawirotaman.jpg",
        tag: "Urban",
    },
    {
        key: "pakualaman",
        href: "/routes/pakualaman",
        image: "/images/routes/pakualaman.png",
        tag: "Royal",
    },
];

export default function FeaturedRoutesSection() {
    const t = useTranslations("routes");

    return (
        <section
            id="routes"
            className="relative overflow-hidden bg-[#f3e3d3]/45 px-6 py-24"
        >
            {/* Subtle editorial glow */}
            <div className="absolute left-[-12%] top-20 h-[420px] w-[420px] rounded-full bg-[#C08552]/5 blur-[120px]" />
            <div className="absolute right-[-12%] bottom-10 h-[420px] w-[420px] rounded-full bg-[#8C5A3C]/5 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="mb-14 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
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

                <div className="grid gap-6 lg:grid-cols-3">
                    {routes.map((route, index) => (
                        <motion.article
                            key={route.key}
                            initial={{ opacity: 0, y: 32 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.7, delay: index * 0.12 }}
                            whileHover={{ y: -4 }}
                            className="group relative overflow-hidden rounded-2xl border border-[#ead7c6] bg-[#fffaf4] shadow-sm transition hover:shadow-lg"
                        >
                            <div className="relative h-[320px] overflow-hidden">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                                    style={{
                                        backgroundImage: `url(${route.image})`,
                                    }}
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#4B2E2B]/90 via-[#4B2E2B]/30 to-transparent" />

                                <div className="absolute left-5 top-5 rounded-full bg-[#FFF8F0]/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#8C5A3C] backdrop-blur-sm">
                                    {route.tag}
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <div className="mb-3 flex flex-wrap gap-2">
                                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8F0]/15 px-3 py-1 text-xs font-medium text-[#FFF8F0] backdrop-blur-sm">
                                            <Clock className="h-3.5 w-3.5" />
                                            {t("duration")}
                                        </span>

                                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8F0]/15 px-3 py-1 text-xs font-medium text-[#FFF8F0] backdrop-blur-sm">
                                            <Ticket className="h-3.5 w-3.5" />
                                            {t("startFrom")}
                                        </span>
                                    </div>

                                    <h3 className="font-serif text-2xl font-bold leading-tight text-[#FFF8F0]">
                                        {t(`${route.key}.title`)}
                                    </h3>

                                    <p className="mt-1.5 text-xs font-semibold text-[#f3e3d3]/90">
                                        {t(`${route.key}.subtitle`)}
                                    </p>
                                </div>
                            </div>

                            <div className="p-6">
                                <p className="min-h-[84px] text-sm leading-7 text-[#6f5046]">
                                    {t(`${route.key}.description`)}
                                </p>

                                <div className="mt-6 flex items-center justify-between">
                                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#8C5A3C]">
                                        <MapPin className="h-4 w-4" />
                                        Yogyakarta
                                    </div>

                                    <Link
                                        href={route.href}
                                        className="group/link inline-flex items-center gap-2 rounded-full bg-[#8C5A3C] px-5 py-2.5 text-sm font-bold text-[#FFF8F0] transition hover:bg-[#4B2E2B]"
                                    >
                                        {t("cta")}
                                        <ArrowRight className="h-4 w-4 transition group-hover/link:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}