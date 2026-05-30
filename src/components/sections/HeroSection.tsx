"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const routes = ["Kotagede", "Prawirotaman", "Pakualaman"];

export default function HeroSection() {
    const t = useTranslations("hero");

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18 });
    const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18 });

    const rotateY = useTransform(smoothX, [-300, 300], [-7, 7]);
    const rotateX = useTransform(smoothY, [-300, 300], [7, -7]);

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left - rect.width / 2);
        mouseY.set(event.clientY - rect.top - rect.height / 2);
    }

    return (
        <section
            onMouseMove={handleMouseMove}
            className="relative flex min-h-[calc(100vh-74px)] items-center overflow-hidden bg-[#FFF8F0] px-6 py-10"
        >
            {/* Subtle visual accents - toned down */}
            <div className="absolute left-[-12%] top-[-25%] h-[420px] w-[420px] rounded-full bg-[#C08552]/10 blur-[120px]" />
            <div className="absolute bottom-[-25%] right-[-10%] h-[480px] w-[480px] rounded-full bg-[#8C5A3C]/8 blur-[120px]" />

            <div className="absolute inset-0 opacity-[0.025]">
                <div className="h-full w-full bg-[linear-gradient(to_right,#4B2E2B_1px,transparent_1px),linear-gradient(to_bottom,#4B2E2B_1px,transparent_1px)] bg-[size:58px_58px]" />
            </div>

            <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55 }}
                        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ead7c6] bg-white/50 px-4 py-1.5 text-xs font-semibold text-[#4B2E2B] shadow-sm backdrop-blur"
                    >
                        <MapPin className="h-3.5 w-3.5 text-[#C08552]" />
                        {t("badge")}
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.1 }}
                        className="max-w-3xl font-serif text-4xl font-bold leading-[1.1] tracking-tight text-[#4B2E2B] sm:text-5xl lg:text-[60px]"
                    >
                        {t("title1")}{" "}
                        <span className="text-[#8C5A3C] italic font-serif">
                            {t("highlight")}
                        </span>
                        {t("title2")}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.2 }}
                        className="mt-5 max-w-xl text-base leading-8 text-[#6f5046]"
                    >
                        {t("description")}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.3 }}
                        className="mt-7 flex flex-col gap-3 sm:flex-row"
                    >
                        <Button
                            className="group rounded-full bg-[#8C5A3C] px-7 text-[#FFF8F0] shadow-md shadow-[#8C5A3C]/10 transition hover:-translate-y-0.5 hover:bg-[#4B2E2B]"
                            asChild
                        >
                            <Link href="#booking">
                                {t("bookTour")}
                                <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                            </Link>
                        </Button>

                        <Button
                            variant="outline"
                            className="rounded-full border-[#8C5A3C]/30 bg-white/40 px-7 text-[#4B2E2B] backdrop-blur transition hover:-translate-y-0.5 hover:bg-[#f3e3d3]"
                            asChild
                        >
                            <Link href="#routes">{t("exploreRoutes")}</Link>
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.4 }}
                        className="mt-7 flex flex-wrap gap-3"
                    >
                        {routes.map((route, index) => (
                            <motion.div
                                key={route}
                                whileHover={{ y: -3, rotate: index % 2 === 0 ? -1 : 1 }}
                                className="rounded-full border border-[#ead7c6] bg-white/50 px-4 py-2 text-xs font-bold text-[#8C5A3C] shadow-sm backdrop-blur"
                            >
                                {route}
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                    className="relative mx-auto w-full max-w-[430px]"
                >
                    {/* Very subtle glow background */}
                    <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-[#C08552]/10 to-[#8C5A3C]/5 blur-3xl" />

                    <motion.div
                        animate={{ y: [-4, 4, -4] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative overflow-hidden rounded-2xl border border-[#ead7c6] bg-[#fffaf4]/70 p-4 shadow-xl backdrop-blur-md"
                    >
                        <div className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full bg-[#4B2E2B] px-3.5 py-1.5 text-xs font-semibold text-[#FFF8F0] shadow-md">
                            <Sparkles className="h-3.5 w-3.5 text-[#C08552]" />
                            {t("guide")}
                        </div>

                        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#f3e3d3]/40 via-[#FFF8F0]/30 to-transparent">
                            <motion.div
                                whileHover={{ scale: 1.03 }}
                                transition={{ type: "spring", stiffness: 180, damping: 16 }}
                                className="relative z-10 h-[86%] w-[86%]"
                            >
                                <Image
                                    src="/images/mascot/jaghana-mascot.png"
                                    alt="Jaghana Tour Mascot"
                                    fill
                                    priority
                                    className="object-contain drop-shadow-lg"
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}