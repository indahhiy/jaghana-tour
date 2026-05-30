import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
    ArrowLeft,
    CheckCircle2,
    Clock,
    Languages,
    Map,
    MapPin,
    MessageCircle,
    Ticket,
} from "lucide-react";
import { tourRoutes } from "@/data/tourRoutes";
import { createWhatsAppLink } from "@/lib/whatsapp";

type Locale = "id" | "en";

type PageProps = {
    params: Promise<{
        locale: string;
        slug: string;
    }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale, slug } = await params;
    const route = tourRoutes.find((item) => item.slug === slug);

    if (!route) {
        return {};
    }

    const t = await getTranslations({
        locale,
        namespace: "routeDetail",
    });

    const title = `${t(`routes.${route.key}.title`)} | Jaghana Tour`;
    const description = t(`routes.${route.key}.subtitle`);

    return {
        title,
        description,
        metadataBase: new URL("https://jaghanatour.com"),
        alternates: {
            canonical: `/${locale}/routes/${slug}`,
            languages: {
                en: `/en/routes/${slug}`,
                id: `/id/routes/${slug}`,
                "x-default": `/id/routes/${slug}`,
            },
        },
        openGraph: {
            title,
            description,
            images: [
                {
                    url: route.image,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
    };
}


export default async function RouteDetailPage({ params }: PageProps) {
    const { locale, slug } = await params;

    const route = tourRoutes.find((item) => item.slug === slug);

    if (!route) {
        notFound();
    }

    const t = await getTranslations({
        locale,
        namespace: "routeDetail",
    });

    const whatsappLink = createWhatsAppLink(
        locale === "id"
            ? `Halo Jaghana Tour, saya ingin booking ${t(
                `routes.${route.key}.title`
            )}. Bisa dibantu informasinya?`
            : `Hello Jaghana Tour, I want to book ${t(
                `routes.${route.key}.title`
            )}. Could you help me with the details?`
    );

    const stops = t.raw(`routes.${route.key}.stops`) as string[];
    const learnItems = t.raw(`routes.${route.key}.learnItems`) as string[];

    return (
        <main className="min-h-screen bg-[#FFF8F0]">
            <section className="relative overflow-hidden px-6 py-8">
                {/* Subtle editorial glow */}
                <div className="absolute left-[-12%] top-[-20%] h-[420px] w-[420px] rounded-full bg-[#C08552]/5 blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] h-[520px] w-[520px] rounded-full bg-[#8C5A3C]/5 blur-[120px]" />

                <div className="relative z-10 mx-auto max-w-7xl">
                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#ead7c6] bg-white/50 px-5 py-2.5 text-sm font-bold text-[#8C5A3C] transition hover:bg-[#8C5A3C] hover:text-[#FFF8F0]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        {t("back")}
                    </Link>

                    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
                        <div>
                            <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#C08552]">
                                {t("label")}
                            </p>

                            <h1 className="max-w-3xl font-serif text-3xl font-bold leading-tight tracking-tight text-[#4B2E2B] sm:text-4xl md:text-5xl lg:text-6xl">
                                {t(`routes.${route.key}.title`)}
                            </h1>

                            <p className="mt-4 max-w-2xl font-serif text-lg font-bold leading-7 text-[#8C5A3C]">
                                {t(`routes.${route.key}.subtitle`)}
                            </p>

                            <p className="mt-5 max-w-2xl text-base leading-7 text-[#6f5046]">
                                {t(`routes.${route.key}.description`)}
                            </p>

                            <div className="mt-8 grid gap-3 sm:grid-cols-3">
                                <div className="rounded-xl border border-[#ead7c6] bg-[#fffaf4]/80 p-4 shadow-sm">
                                    <Clock className="mb-2 h-4 w-4 text-[#C08552]" />
                                    <p className="text-xs font-bold text-[#8C5A3C] uppercase tracking-wider">
                                        {t("duration")}
                                    </p>
                                    <p className="mt-1 font-serif text-lg font-bold text-[#4B2E2B]">
                                        {t("durationValue")}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#ead7c6] bg-[#fffaf4]/80 p-4 shadow-sm">
                                    <Ticket className="mb-2 h-4 w-4 text-[#C08552]" />
                                    <p className="text-xs font-bold text-[#8C5A3C] uppercase tracking-wider">
                                        {t("price")}
                                    </p>
                                    <p className="mt-1 font-serif text-lg font-bold text-[#4B2E2B]">
                                        {t("priceValue")}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#ead7c6] bg-[#fffaf4]/80 p-4 shadow-sm">
                                    <Languages className="mb-2 h-4 w-4 text-[#C08552]" />
                                    <p className="text-xs font-bold text-[#8C5A3C] uppercase tracking-wider">
                                        {t("language")}
                                    </p>
                                    <p className="mt-1 font-serif text-lg font-bold text-[#4B2E2B]">
                                        {t("languageValue")}
                                    </p>
                                </div>
                            </div>

                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#8C5A3C] px-6 py-2.5 text-sm font-bold text-[#FFF8F0] transition hover:-translate-y-0.5 hover:bg-[#4B2E2B]"
                            >
                                <MessageCircle className="h-5 w-5" />
                                {t("book")}
                            </a>
                        </div>

                        <div className="relative overflow-hidden rounded-2xl border border-[#ead7c6] bg-[#fffaf4] p-4 shadow-lg">
                            <div className="relative h-[420px] overflow-hidden rounded-xl">
                                <Image
                                    src={route.image}
                                    alt={t(`routes.${route.key}.title`)}
                                    fill
                                    priority
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#4B2E2B]/65 via-transparent to-transparent" />
                                <div className="absolute bottom-5 left-5 rounded-full bg-[#FFF8F0]/90 px-4 py-2 text-xs font-bold text-[#8C5A3C] backdrop-blur-sm shadow-sm">
                                    <MapPin className="mr-1.5 inline h-3.5 w-3.5" />
                                    Yogyakarta
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Route Map */}
            <section className="px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-8 max-w-3xl">
                        <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.35em] text-[#C08552]">
                            <Map className="h-4 w-4" />
                            {t("routeMap")}
                        </p>

                        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#4B2E2B] md:text-[40px]">
                            {t("routeMap")}
                        </h2>

                        <p className="mt-4 text-base leading-8 text-[#6f5046]">
                            {t("routeMapDesc")}
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#ead7c6] bg-[#fffaf4] p-4 shadow-lg">
                        <div className="relative h-[480px] overflow-hidden rounded-xl bg-[#f3e3d3]">
                            <Image
                                src={route.mapImage}
                                alt={`${t(`routes.${route.key}.title`)} map`}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Highlights */}
            <section className="bg-[#f3e3d3]/45 px-6 py-20">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
                    <div className="rounded-2xl border border-[#ead7c6] bg-[#fffaf4]/80 p-8 shadow-sm">
                        <h2 className="mb-6 font-serif text-2xl font-bold text-[#4B2E2B]">
                            {t("highlights")}
                        </h2>

                        <div className="space-y-4">
                            {stops.map((stop, index) => (
                                <div
                                    key={stop}
                                    className="flex gap-4 rounded-xl bg-white/60 p-3.5"
                                >
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8C5A3C] text-sm font-bold text-[#FFF8F0]">
                                        {index + 1}
                                    </div>
                                    <p className="font-semibold text-sm leading-7 text-[#4B2E2B]">
                                        {stop}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#ead7c6] bg-[#4B2E2B] p-8 shadow-sm flex flex-col justify-between">
                        <div>
                            <h2 className="mb-6 font-serif text-2xl font-bold text-[#FFF8F0]">
                                {t("learn")}
                            </h2>

                            <div className="space-y-4">
                                {learnItems.map((item) => (
                                    <div key={item} className="flex gap-3">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C08552]" />
                                        <p className="text-sm leading-6 text-[#f3e3d3]">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF8F0] px-6 py-2.5 text-sm font-bold text-[#8C5A3C] transition hover:-translate-y-0.5 hover:bg-[#f3e3d3]"
                        >
                            <MessageCircle className="h-5 w-5" />
                            {t("book")}
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}