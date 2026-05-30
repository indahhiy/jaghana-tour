"use client";

import { useTranslations } from "next-intl";
import { Quote, Star } from "lucide-react";

const testimonials = ["ayu", "daniel", "raka", "mira", "sarah"];

function TestimonialCard({
    itemKey,
}: {
    itemKey: string;
}) {
    const t = useTranslations("testimonials");

    return (
        <article className="flex h-full flex-col justify-between rounded-xl border border-[#ead7c6] bg-[#fffaf4]/85 p-6 shadow-sm transition hover:shadow-md hover:-translate-y-1 duration-300">
            <div>
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex gap-0.5 text-[#C08552]/70">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                    </div>

                    <Quote className="h-6 w-6 text-[#C08552]/25" />
                </div>

                <p className="font-serif text-base italic leading-7 text-[#6f5046]">
                    “{t(`items.${itemKey}.text`)}”
                </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-[#ead7c6]/60 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8C5A3C] text-xs font-bold text-[#FFF8F0]">
                    {t(`items.${itemKey}.name`).slice(0, 1)}
                </div>

                <div>
                    <p className="text-sm font-bold text-[#4B2E2B]">
                        {t(`items.${itemKey}.name`)}
                    </p>
                    <p className="text-xs text-[#8C5A3C]">
                        {t(`items.${itemKey}.role`)}
                    </p>
                </div>
            </div>
        </article>
    );
}

export default function TestimonialsSection() {
    const t = useTranslations("testimonials");

    return (
        <section className="relative overflow-hidden bg-[#f3e3d3]/45 py-24">
            {/* Subtle editorial glow */}
            <div className="absolute right-[-12%] top-10 h-[420px] w-[420px] rounded-full bg-[#C08552]/5 blur-[120px]" />

            <div className="relative z-10">
                {/* Aligned Header Container */}
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                        <div>
                            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#C08552]">
                                {t("eyebrow")}
                            </p>

                            <h2 className="max-w-2xl font-serif text-3xl font-bold leading-tight tracking-tight text-[#4B2E2B] md:text-[40px]">
                                {t("title")}
                            </h2>
                        </div>

                        <p className="max-w-2xl text-base leading-8 text-[#6f5046]">
                            {t("description")}
                        </p>
                    </div>
                </div>

                {/* Edge-to-edge Marquee Slider */}
                <div className="relative w-full overflow-hidden mt-10">
                    {/* Edge Fades matching the blended background */}
                    <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-20 w-16 bg-gradient-to-r from-[#FAF2E8] to-transparent md:w-32" />
                    <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-20 w-16 bg-gradient-to-l from-[#FAF2E8] to-transparent md:w-32" />

                    <div className="animate-marquee flex gap-6 py-4 pr-6">
                        {[...testimonials, ...testimonials].map((item, index) => (
                            <div key={`${item}-${index}`} className="w-[320px] shrink-0">
                                <TestimonialCard itemKey={item} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}