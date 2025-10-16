import { routing } from "@/i18n/routing";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { Roboto, Roboto_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Toaster } from "sonner";
import { EmojiProvider } from "@/components/providers/EmojiProvider";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body className={`${roboto.variable} ${robotoMono.variable}`}>
        <NextIntlClientProvider>
          <Toaster position="top-center" richColors />
          <EmojiProvider>{children}</EmojiProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
