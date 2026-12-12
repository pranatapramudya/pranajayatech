import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Mail } from "lucide-react";

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M2.5 7.1c0-1.7 1.3-3 2.9-3h13.2c1.6 0 2.9 1.3 2.9 3v9.8c0 1.7-1.3 3-2.9 3H5.4c-1.6 0-2.9-1.3-2.9-3V7.1z" />
    <path d="m10 15 5-3-5-3v6z" />
  </svg>
);

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export function Footer() {
  const t = useTranslations("Footer");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-background/50 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-12">
          {/* Brand & Description */}
          <div className="space-y-4 max-w-2xl">
            <p className="text-xl font-bold text-white">PranajayaTech</p>
            <p className="text-slate-300 max-w-md text-sm leading-relaxed">
              {t("description")}
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <a
                href="mailto:pranajayatech@gmail.com"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 hover:scale-110 transition-all duration-300"
                aria-label="Email Pranajaya Tech"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="https://youtube.com/@pranajayatech?si=C4fvlImcOrQWUbXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-red-400 hover:bg-white/5 hover:scale-110 transition-all duration-300"
                aria-label="Pranajaya Tech on YouTube"
              >
                <YoutubeIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/pranajayatech?igsi=MWk2MDk4dDQ3MGN1Zw=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-pink-400 hover:bg-white/5 hover:scale-110 transition-all duration-300"
                aria-label="Pranajaya Tech on Instagram"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.tiktok.com/@pranajayatech?_r=1&_t=ZS-995LJcQS1WH"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 hover:scale-110 transition-all duration-300"
                aria-label="Pranajaya Tech on TikTok"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/share/19BP7HnqXg/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-blue-400 hover:bg-white/5 hover:scale-110 transition-all duration-300"
                aria-label="Pranajaya Tech on Facebook"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-300">
            &copy; {currentYear} PranajayaTech. {t("rights")}
          </p>
          <div className="flex gap-4">
            <Link
              href="/privacy"
              className="py-1 text-xs text-slate-300 hover:text-white transition-colors"
            >
              {t("privacy")}
            </Link>
            <Link
              href="/terms"
              className="py-1 text-xs text-slate-300 hover:text-white transition-colors"
            >
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
