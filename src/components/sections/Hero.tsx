import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";
import { Link } from "@/i18n/routing";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      className="relative overflow-hidden pt-24 pb-32 sm:pt-32 sm:pb-40 lg:pb-48"
      style={{ contain: "paint layout" }}
    >
      {/* Background glowing effects - OPTIMIZED: Replaced expensive blur with radial gradient & isolated layer */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.15),transparent_60%)] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
        style={{
          willChange: "transform, opacity",
          transform: "translate3d(-50%, 0, 0)",
          contain: "strict",
        }}
      />
      <div
        className="absolute inset-x-0 -top-40 -z-10 overflow-hidden hidden md:block sm:-top-80 opacity-50"
        aria-hidden="true"
        style={{
          willChange: "transform, opacity",
          transform: "translate3d(0, 0, 0)",
          contain: "strict",
        }}
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-500/10 to-indigo-800/5 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-8 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <div
            className="mb-8 flex justify-center transform-gpu will-change-transform"
            style={{ animation: "fade-in-up 0.7s ease-out both" }}
          >
            <div className="relative inline-flex overflow-hidden rounded-full p-[1px]">
              <span
                className="absolute inset-[-1000%] animate-spin-slow bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#E2B875_50%,transparent_100%)]"
                aria-hidden="true"
              />
              <div className="inline-flex items-center justify-center rounded-full bg-slate-950/90 px-3 py-1 text-sm leading-6 font-medium text-primary md:backdrop-blur-3xl gap-2">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                Pranajaya Tech System{" "}
                <span className="hidden sm:inline">Online</span>
              </div>
            </div>
          </div>

          <h1
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-200 to-zinc-400 drop-shadow-sm leading-tight transform-gpu will-change-transform"
            style={{ animation: "fade-in-up 0.7s ease-out 0.1s both" }}
          >
            {t("headline")}
          </h1>

          <p
            className="mt-6 text-lg leading-8 text-slate-300 max-w-2xl mx-auto transform-gpu will-change-transform"
            style={{ animation: "fade-in-up 0.7s ease-out 0.2s both" }}
          >
            {t("subheadline")}
          </p>

          <div
            className="mt-8 flex flex-col sm:flex-row items-center justify-center w-full gap-4 px-4 transform-gpu will-change-transform"
            style={{ animation: "fade-in-up 0.7s ease-out 0.3s both" }}
          >
            <Link
              href="#contact"
              className={
                buttonVariants({ size: "lg" }) +
                " w-full max-w-sm sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-full font-semibold px-8 h-12 border-0 transition-all duration-300 active:scale-95 active:opacity-80 active:duration-75 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(79,70,229,0.5)]"
              }
            >
              {t("cta_primary")}{" "}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#portfolio"
              className={
                buttonVariants({ size: "lg", variant: "outline" }) +
                " w-full max-w-sm sm:w-auto rounded-full font-semibold px-8 h-12 border-zinc-700 text-slate-100 hover:bg-zinc-800/50 transition-all duration-300 active:scale-95 active:opacity-80 active:duration-75"
              }
            >
              {t("cta_secondary")}
            </Link>
          </div>

          {/* Social Proof & Trust Metric Bar */}
          <div
            className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-left transform-gpu will-change-transform"
            style={{ animation: "fade-in-up 0.7s ease-out 0.4s both" }}
          >
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/10 backdrop-blur-sm">
              <span className="text-xl" aria-hidden="true">
                🏆
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-100">
                  {t("trust_award")}
                </p>
                <p className="text-xs text-slate-300">
                  Sadulur Care Healthcare
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/10 backdrop-blur-sm">
              <span className="text-xl" aria-hidden="true">
                ⚡
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-100">
                  {t("trust_perf")}
                </p>
                <p className="text-xs text-slate-300">GPU Accelerated UI</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/10 backdrop-blur-sm">
              <span className="text-xl" aria-hidden="true">
                💻
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-100">
                  {t("trust_stack")}
                </p>
                <p className="text-xs text-slate-300">Type-Safe & Scalable</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/10 backdrop-blur-sm">
              <span className="text-xl" aria-hidden="true">
                🚀
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-100">
                  {t("trust_clients")}
                </p>
                <p className="text-xs text-slate-300">
                  POS, SaaS, Crypto, E-Com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
