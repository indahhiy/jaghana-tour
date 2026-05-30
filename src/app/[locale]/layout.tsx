import { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";

type Locale = "id" | "en";

type Props = {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "metadata" });

    return {
        title: t("title"),
        description: t("description"),
        metadataBase: new URL("https://jaghanatour.com"),
        alternates: {
            canonical: `/${locale}`,
            languages: {
                en: "/en",
                id: "/id",
                "x-default": "/id",
            },
        },
    };
}

export default async function LocaleLayout({ children, params }: Props) {
    const messages = await getMessages();

    return (
        <NextIntlClientProvider messages={messages}>
            {children}
        </NextIntlClientProvider>
    );
}