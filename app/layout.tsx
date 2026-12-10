import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import LightboxProvider from "@/components/LightboxProvider";
import { getProfile } from "@/lib/api";
import { localize } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { I18nProvider } from "@/components/I18nProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jbmono",
});

export async function generateMetadata(): Promise<Metadata> {
  const [raw, lang] = await Promise.all([getProfile(), getLang()]);
  const profile = raw && localize(raw, lang);
  return {
    title: profile ? `${profile.name} — ${profile.role}` : "Portfolio",
    description: profile?.tagline ?? "Portfolio",
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang} className={`${jakarta.variable} ${jbMono.variable}`}>
      <body>
        <I18nProvider lang={lang}>
          <LightboxProvider>{children}</LightboxProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
