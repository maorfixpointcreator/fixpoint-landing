// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FIXPOINT – פתרונות מתקדמים לעסקים",
  description:
    "ניהול מוסכים, פתרונות לביטוח, תמיכה טכנולוגית ו-DevOps. שילוב אמינות, מהירות ודיוק.",
  openGraph: {
    title: "FIXPOINT – פתרונות מתקדמים לעסקים",
    description:
      "ניהול מוסכים, פתרונות לביטוח, תמיכה טכנולוגית ו-DevOps. שילוב אמינות, מהירות ודיוק.",
    url: "https://fixpoint-landing.vercel.app",
    siteName: "FIXPOINT",
    type: "website",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body className="min-h-dvh bg-gradient-to-b from-[#0b1220] to-[#050913] text-slate-100 antialiased">
        <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-[#0b1220cc] border-b border-white/10">
          <nav className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/luxe-car-logo.svg" // ← עדכן כאן את שם הקובץ שהעלית ל-public
                alt="FIXPOINT"
                width={36}
                height={36}
                className="drop-shadow"
                priority
              />
              <span className="text-lg font-semibold tracking-wide">
                FIXPOINT
              </span>
            </Link>

            <div className="ms-auto flex items-center gap-6 text-sm">
              <a href="#services" className="hover:text-white/90">שירותים</a>
              <a href="#about" className="hover:text-white/90">עלינו</a>
              <a href="#contact" className="rounded-md bg-white/10 px-3 py-1.5 hover:bg-white/20 transition">
                צור קשר
              </a>
            </div>
          </nav>
        </header>

        {children}

        {/* כפתור וואטסאפ צף */}
        <a
          href="https://wa.me/972528388995?text=%D7%94%D7%99%D7%99%20%D7%9E%D7%A2%D7%95%D7%A0%D7%99%D7%99%D7%9F%20%D7%91%D7%A9%D7%99%D7%A8%D7%95%D7%AA%20%D7%A9%D7%9C%D7%9B%D7%9D"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-white shadow-lg hover:bg-emerald-600 transition"
          aria-label="שלח הודעת וואטסאפ"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a10.9 10.9 0 01-1.62-5.78C.122 5.281 5.403 0 12.06 0c3.042 0 5.891 1.185 8.033 3.338A11.27 11.27 0 0123.999 12.1c-.003 6.657-5.284 12.06-11.94 12.06a11.9 11.9 0 01-5.725-1.488L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.593 5.448 0 9.89-4.434 9.894-9.882a9.82 9.82 0 00-2.897-6.993A9.81 9.81 0 0012.06 2.25c-5.447 0-9.88 4.433-9.88 9.88a9.8 9.8 0 001.588 5.291l-.985 3.602 3.871-1.83z"/><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.472-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.477-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.173.198-.297.298-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.58-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.097 3.2 5.082 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.874.118.571-.085 1.758-.718 2.006-1.41.248-.694.248-1.29.173-1.41-.074-.123-.272-.198-.57-.347z"/></svg>
          ווטסאפ
        </a>

        <footer className="border-t border-white/10 mt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 text-sm text-white/60 flex flex-wrap items-center gap-4">
            © {new Date().getFullYear()} FIXPOINT — כל הזכויות שמורות
            <span className="ms-auto">052-8388995 • Maor.Fixpoint@gmail.com</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
