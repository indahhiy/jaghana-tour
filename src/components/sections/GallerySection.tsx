"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Camera, Sparkles } from "lucide-react";

const galleryItems = [
    {
        key: "kotagede",
        image: "/images/gallery/kotagede.jpg",
        className: "md:col-span-2 md:row-span-2",
    },
    {
        key: "batik",
        image: "/images/gallery/batik.jpg",
        className: "",
    },
    {
        key: "prawirotaman",
        image: "/images/gallery/prawirotaman.jpg",
        className: "",
    },
    {
        key: "pakualaman",
        image: "/images/gallery/pakualaman.jpg",
        className: "",
    },
    {
        key: "walking",
        image: "/images/gallery/walking-tour.jpg",
        className: "",
    },
    {
        key: "heritage",
        image: "/images/gallery/heritage-detail.jpg",
        className: "md:col-span-2",
    },
];

export default function GallerySection() {
    const t = useTranslations("gallery");

    return (
        <section
            id="gallery"
            className="relative overflow-hidden bg-[#FFF8F0] px-6 py-24"
        >
            {/* Subtle editorial glow */}
            <div className="absolute left-[-12%] top-20 h-[440px] w-[440px] rounded-full bg-[#C08552]/5 blur-[120px]" />
            <div className="absolute right-[-12%] bottom-10 h-[440px] w-[440px] rounded-full bg-[#8C5A3C]/5 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="mb-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                    >
                        <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.35em] text-[#C08552]">
                            <Camera className="h-4 w-4" />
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

                <div className="grid auto-rows-[220px] gap-5 md:grid-cols-4">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={item.key}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.65, delay: index * 0.07 }}
                            whileHover={{ y: -4 }}
                            className={`group relative overflow-hidden rounded-xl border border-[#ead7c6] bg-[#fffaf4] shadow-sm transition hover:shadow-lg ${item.className}`}
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                                style={{
                                    backgroundImage: `url(${item.image})`,
                                }}
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#4B2E2B]/85 via-[#4B2E2B]/20 to-transparent opacity-90 transition group-hover:opacity-95" />

                            <div className="absolute bottom-0 left-0 right-0 p-5 opacity-90 transition duration-500 group-hover:opacity-100">
                                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C08552]">
                                    Jaghana Moment
                                </p>
                                <h3 className="font-serif text-lg font-bold text-[#FFF8F0]">
                                    {t(`items.${item.key}`)}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}