import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ArrowLeft, CalendarDays, MapPin, Sparkles } from "lucide-react";
import { heritageStories } from "@/data/heritageStories";

type Locale = "id" | "en";

type PageProps = {
    params: Promise<{
        locale: string;
        slug: string;
    }>;
};

const content = {
    id: {
        back: "Kembali ke Beranda",
        label: "Cerita Warisan Jogja",
        reading: "Bacaan singkat",
        ctaTitle: "Ingin memahami cerita ini secara langsung?",
        ctaDesc:
            "Ikuti walking tour Jaghana dan rasakan sejarah Jogja melalui jalan, bangunan, warga, dan pengalaman lokal.",
        ctaButton: "Pesan Walking Tour",
        stories: {
            jogja: {
                title: "Sejarah Jogja",
                subtitle:
                    "Yogyakarta adalah kota yang tumbuh dari sejarah kerajaan, budaya Jawa, pendidikan, seni, dan kehidupan masyarakat yang terus bergerak.",
                location: "Yogyakarta",
                year: "Cerita Kota",
                sections: [
                    {
                        heading: "Jogja sebagai ruang budaya",
                        body: "Yogyakarta bukan hanya tujuan wisata, tetapi ruang budaya yang menyimpan lapisan sejarah panjang. Kota ini dikenal melalui keberadaan Keraton, tradisi Jawa, seni, pendidikan, dan kehidupan masyarakat yang menjaga hubungan antara masa lalu dan masa kini.",
                    },
                    {
                        heading: "Kota yang hidup dari cerita",
                        body: "Di Jogja, sejarah tidak hanya hadir dalam bangunan besar. Ia juga hidup di gang kecil, pasar, kampung, kuliner, batik, bahasa, dan cara warga merawat ruang hidupnya. Karena itu, memahami Jogja sering kali lebih terasa ketika dilakukan dengan berjalan pelan.",
                    },
                    {
                        heading: "Mengapa walking tour penting?",
                        body: "Walking tour membantu pengunjung membaca kota dari jarak dekat. Setiap langkah membuka detail yang sering terlewat: arah jalan, bentuk rumah, nama kampung, kebiasaan warga, dan cerita yang diwariskan dari generasi ke generasi.",
                    },
                ],
            },
            axis: {
                title: "Sumbu Filosofi Yogyakarta",
                subtitle:
                    "Sumbu Filosofi adalah konsep tata ruang yang merefleksikan hubungan manusia, alam, spiritualitas, dan harmoni dalam budaya Jawa.",
                location: "Yogyakarta",
                year: "Warisan Dunia",
                sections: [
                    {
                        heading: "Lebih dari sekadar garis kota",
                        body: "Sumbu Filosofi Yogyakarta sering dipahami sebagai poros imajiner yang menghubungkan ruang-ruang penting dalam tata kota. Namun maknanya tidak berhenti pada geografi. Ia mencerminkan cara pandang masyarakat Jawa tentang kehidupan, keseimbangan, dan perjalanan manusia.",
                    },
                    {
                        heading: "Makna harmoni",
                        body: "Dalam konsep ini, manusia tidak berdiri sendiri. Ia berada dalam hubungan dengan alam, masyarakat, dan nilai spiritual. Karena itu, ruang kota dibaca sebagai simbol perjalanan hidup yang mengajarkan keseimbangan dan kesadaran.",
                    },
                    {
                        heading: "Membaca Jogja lewat simbol",
                        body: "Melalui cerita tentang Sumbu Filosofi, pengunjung dapat melihat bahwa Jogja dirancang bukan hanya sebagai kota tempat tinggal, tetapi juga sebagai ruang simbolik yang penuh makna budaya.",
                    },
                ],
            },
            kotagede: {
                title: "Kotagede",
                subtitle:
                    "Kotagede menyimpan jejak Mataram, lorong tradisional, masjid tua, makam kerajaan, dan cerita kampung perak.",
                location: "Kotagede",
                year: "Heritage Walk",
                sections: [
                    {
                        heading: "Jejak awal Mataram",
                        body: "Kotagede dikenal sebagai kawasan bersejarah yang berkaitan erat dengan awal perkembangan Kerajaan Mataram Islam. Di kawasan ini, pengunjung dapat menemukan jejak masa lalu melalui permukiman, masjid tua, makam, dan struktur kampung yang masih terasa hingga hari ini.",
                    },
                    {
                        heading: "Lorong, rumah, dan kehidupan warga",
                        body: "Keunikan Kotagede tidak hanya terletak pada situs besarnya, tetapi juga pada lorong-lorong sempit, rumah tradisional, tembok tua, dan kehidupan warga. Setiap sudut menghadirkan suasana yang membuat sejarah terasa dekat.",
                    },
                    {
                        heading: "Kampung perak",
                        body: "Kotagede juga dikenal dengan tradisi kerajinan perak. Cerita tentang perak memperlihatkan bagaimana keterampilan, ekonomi lokal, dan identitas kawasan tumbuh bersama dalam kehidupan masyarakat.",
                    },
                ],
            },
            prawirotaman: {
                title: "Prawirotaman",
                subtitle:
                    "Prawirotaman memperlihatkan sisi Jogja yang urban, kreatif, dan terbuka terhadap pertemuan budaya lokal-global.",
                location: "Prawirotaman",
                year: "Urban Culture",
                sections: [
                    {
                        heading: "Dari kampung ke ruang wisata",
                        body: "Prawirotaman dikenal sebagai salah satu kawasan yang berkembang menjadi ruang wisata urban di Yogyakarta. Kawasan ini mempertemukan kehidupan kampung, penginapan, kafe, seni, dan pengunjung dari berbagai tempat.",
                    },
                    {
                        heading: "Wajah Jogja yang kosmopolitan",
                        body: "Di Prawirotaman, Jogja terasa lebih terbuka dan dinamis. Kehidupan lokal bertemu dengan budaya perjalanan, komunitas kreatif, dan aktivitas ekonomi yang tumbuh di sekitar pariwisata.",
                    },
                    {
                        heading: "Membaca perubahan kota",
                        body: "Walking tour di Prawirotaman membantu pengunjung melihat bagaimana sebuah kawasan berubah dari waktu ke waktu, tanpa kehilangan jejak sosial and budaya yang membentuk identitasnya.",
                    },
                ],
            },
            pakualaman: {
                title: "Pakualaman",
                subtitle:
                    "Pakualaman menyimpan cerita tentang kerajaan, diplomasi, kolonialisme, arsitektur, dan identitas budaya Yogyakarta.",
                location: "Pakualaman",
                year: "Royal Heritage",
                sections: [
                    {
                        heading: "Sisi lain sejarah kerajaan Jogja",
                        body: "Pakualaman adalah salah satu kawasan penting dalam sejarah Yogyakarta. Kawasan ini berkaitan dengan kekuasaan, budaya bangsawan, diplomasi, dan perjalanan politik yang membentuk kota.",
                    },
                    {
                        heading: "Arsitektur dan ruang kota",
                        body: "Melalui bangunan, jalan, dan lingkungan sekitarnya, Pakualaman memperlihatkan hubungan antara kerajaan, kolonialisme, dan kehidupan masyarakat. Ruang kota menjadi arsip yang dapat dibaca melalui detail visual dan cerita.",
                    },
                    {
                        heading: "Warisan yang terus hidup",
                        body: "Pakualaman tidak hanya penting sebagai peninggalan masa lalu. Ia juga menjadi bagian dari identitas Jogja hari ini, tempat sejarah dan kehidupan kontemporer berjalan berdampingan.",
                    },
                ],
            },
        },
    },

    en: {
        back: "Back to Home",
        label: "Jogja Heritage Story",
        reading: "Short reading",
        ctaTitle: "Want to experience this story in person?",
        ctaDesc:
            "Join Jaghana walking tour and discover Jogja’s history through streets, buildings, people, and local experiences.",
        ctaButton: "Book Walking Tour",
        stories: {
            jogja: {
                title: "History of Jogja",
                subtitle:
                    "Yogyakarta is a city shaped by royal history, Javanese culture, education, arts, and everyday life.",
                location: "Yogyakarta",
                year: "City Story",
                sections: [
                    {
                        heading: "Jogja as a cultural space",
                        body: "Yogyakarta is more than a travel destination. It is a cultural space with layers of history, known for its palace, Javanese traditions, arts, education, and communities that keep the past connected to the present.",
                    },
                    {
                        heading: "A city that lives through stories",
                        body: "In Jogja, history does not only appear in major landmarks. It also lives in small alleys, markets, neighborhoods, food, batik, language, and the way people care for their surroundings.",
                    },
                    {
                        heading: "Why walking tour matters",
                        body: "A walking tour helps visitors read the city from a closer distance. Every step reveals details often missed: street directions, house forms, neighborhood names, local habits, and stories passed between generations.",
                    },
                ],
            },
            axis: {
                title: "The Philosophical Axis of Yogyakarta",
                subtitle:
                    "The Philosophical Axis reflects the relationship between humans, nature, spirituality, and harmony in Javanese culture.",
                location: "Yogyakarta",
                year: "World Heritage",
                sections: [
                    {
                        heading: "More than a city line",
                        body: "The Philosophical Axis of Yogyakarta is often understood as an imaginary axis connecting important spaces in the city. Yet its meaning goes beyond geography. It reflects the Javanese worldview of life, balance, and human journey.",
                    },
                    {
                        heading: "The meaning of harmony",
                        body: "In this concept, humans are not separate from nature, society, and spiritual values. The city space becomes a symbol of life’s journey, balance, and awareness.",
                    },
                    {
                        heading: "Reading Jogja through symbols",
                        body: "Through the story of the Philosophical Axis, visitors can see that Jogja was not only built as a place to live, but also as a symbolic cultural landscape.",
                    },
                ],
            },
            kotagede: {
                title: "Kotagede",
                subtitle:
                    "Kotagede preserves Mataram traces, traditional alleys, old mosque, royal cemetery, and silver village stories.",
                location: "Kotagede",
                year: "Heritage Walk",
                sections: [
                    {
                        heading: "Early traces of Mataram",
                        body: "Kotagede is known as a historical area closely related to the early development of the Islamic Mataram Kingdom. Visitors can find traces of the past through settlements, old mosque, cemetery, and neighborhood structures that still remain today.",
                    },
                    {
                        heading: "Alleys, houses, and local life",
                        body: "Kotagede’s uniqueness is not only found in major heritage sites, but also in narrow alleys, traditional houses, old walls, and everyday life. Every corner brings history closer.",
                    },
                    {
                        heading: "The silver village",
                        body: "Kotagede is also known for its silver craftsmanship. The silver story shows how skills, local economy, and neighborhood identity grow together within the community.",
                    },
                ],
            },
            prawirotaman: {
                title: "Prawirotaman",
                subtitle:
                    "Prawirotaman shows Jogja’s urban, creative, and open side through local-global cultural encounters.",
                location: "Prawirotaman",
                year: "Urban Culture",
                sections: [
                    {
                        heading: "From neighborhood to travel district",
                        body: "Prawirotaman is known as one of Yogyakarta’s urban tourism areas. It brings together neighborhood life, guesthouses, cafés, arts, and visitors from many places.",
                    },
                    {
                        heading: "A cosmopolitan face of Jogja",
                        body: "In Prawirotaman, Jogja feels more open and dynamic. Local life meets travel culture, creative communities, and tourism-driven economic activities.",
                    },
                    {
                        heading: "Reading urban change",
                        body: "A walking tour in Prawirotaman helps visitors see how an area changes over time while still carrying the social and cultural traces that shape its identity.",
                    },
                ],
            },
            pakualaman: {
                title: "Pakualaman",
                subtitle:
                    "Pakualaman holds stories of royalty, diplomacy, colonial history, architecture, and Yogyakarta’s cultural identity.",
                location: "Pakualaman",
                year: "Royal Heritage",
                sections: [
                    {
                        heading: "Another layer of Jogja’s royal history",
                        body: "Pakualaman is an important area in Yogyakarta’s history. It is connected to power, royal culture, diplomacy, and political journeys that shaped the city.",
                    },
                    {
                        heading: "Architecture and city space",
                        body: "Through buildings, streets, and surrounding areas, Pakualaman reveals the relationship between royalty, colonial history, and community life. The city becomes an archive that can be read through visual details and stories.",
                    },
                    {
                        heading: "A living legacy",
                        body: "Pakualaman is not only significant as a remnant of the past. It remains part of Jogja’s identity today, where history and contemporary life walk side by side.",
                    },
                ],
            },
        },
    },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale, slug } = await params;
    const activeLocale = locale as Locale;
    const storyMeta = heritageStories.find((item) => item.slug[activeLocale] === slug);
    if (!storyMeta) return {};

    const story = content[activeLocale].stories[storyMeta.key as keyof typeof content.id.stories];
    const title = `${story.title} | Jaghana Tour`;
    const description = story.subtitle;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            images: [
                {
                    url: storyMeta.image,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
    };
}

export default async function HeritageStoryPage({ params }: PageProps) {
    const { locale, slug } = await params;
    const activeLocale = locale as Locale;

    const storyMeta = heritageStories.find((item) => item.slug[activeLocale] === slug);

    if (!storyMeta) {
        notFound();
    }

    const story = content[activeLocale].stories[storyMeta.key as keyof typeof content.id.stories];

    return (
        <main className="min-h-screen bg-[#FFF8F0]">
            <section className="relative overflow-hidden px-6 py-8">
                <div className="absolute left-[-12%] top-[-20%] h-[420px] w-[420px] rounded-full bg-[#C08552]/20 blur-[100px]" />
                <div className="absolute bottom-[-20%] right-[-10%] h-[520px] w-[520px] rounded-full bg-[#8C5A3C]/15 blur-[110px]" />

                <div className="relative z-10 mx-auto max-w-7xl">
                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#ead7c6] bg-white/50 px-5 py-3 text-sm font-bold text-[#8C5A3C] transition hover:bg-[#8C5A3C] hover:text-[#FFF8F0]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        {content[activeLocale].back}
                    </Link>

                    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
                        <div>
                            <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#C08552]">
                                {content[activeLocale].label}
                            </p>

                            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-[#4B2E2B] md:text-7xl">
                                {story.title}
                            </h1>

                            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6f5046]">
                                {story.subtitle}
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <span className="inline-flex items-center gap-2 rounded-full bg-[#fffaf4] px-4 py-2 text-sm font-bold text-[#8C5A3C] shadow-sm">
                                    <MapPin className="h-4 w-4" />
                                    {story.location}
                                </span>
                                <span className="inline-flex items-center gap-2 rounded-full bg-[#fffaf4] px-4 py-2 text-sm font-bold text-[#8C5A3C] shadow-sm">
                                    <CalendarDays className="h-4 w-4" />
                                    {story.year}
                                </span>
                                <span className="inline-flex items-center gap-2 rounded-full bg-[#fffaf4] px-4 py-2 text-sm font-bold text-[#8C5A3C] shadow-sm">
                                    <Sparkles className="h-4 w-4" />
                                    {content[activeLocale].reading}
                                </span>
                            </div>
                        </div>

                        <div className="relative overflow-hidden rounded-[3rem] border border-[#ead7c6] bg-[#fffaf4] p-4 shadow-2xl">
                            <div className="relative h-[460px] overflow-hidden rounded-[2.5rem]">
                                <Image
                                    src={storyMeta.image}
                                    alt={story.title}
                                    fill
                                    priority
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#4B2E2B]/60 to-transparent" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-20">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.3fr_0.7fr]">
                    <aside className="hidden lg:block">
                        <div className="sticky top-28 rounded-[2rem] border border-[#ead7c6] bg-[#fffaf4]/80 p-6 shadow-sm">
                            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#C08552]">
                                Jaghana Notes
                            </p>
                            <p className="mt-4 leading-7 text-[#6f5046]">
                                Stories are best understood by walking slowly, observing details,
                                and listening to the city.
                            </p>
                        </div>
                    </aside>

                    <article className="space-y-8">
                        {story.sections.map((section, index) => (
                            <div
                                key={section.heading}
                                className="rounded-[2rem] border border-[#ead7c6] bg-[#fffaf4]/80 p-8 shadow-sm"
                            >
                                <p className="mb-3 text-sm font-bold tracking-[0.25em] text-[#C08552]">
                                    0{index + 1}
                                </p>
                                <h2 className="text-3xl font-bold text-[#4B2E2B]">
                                    {section.heading}
                                </h2>
                                <p className="mt-5 text-lg leading-9 text-[#6f5046]">
                                    {section.body}
                                </p>
                            </div>
                        ))}
                    </article>
                </div>
            </section>

            <section className="px-6 pb-24">
                <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[#4B2E2B] p-10 text-center text-[#FFF8F0] md:p-16">
                    <h2 className="text-4xl font-bold md:text-5xl">
                        {content[activeLocale].ctaTitle}
                    </h2>
                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#f3e3d3]">
                        {content[activeLocale].ctaDesc}
                    </p>
                    <Link
                        href="/#booking"
                        className="mt-8 inline-flex rounded-full bg-[#FFF8F0] px-7 py-3 text-sm font-bold text-[#8C5A3C] transition hover:-translate-y-1 hover:bg-[#f3e3d3]"
                    >
                        {content[activeLocale].ctaButton}
                    </Link>
                </div>
            </section>
        </main>
    );
}