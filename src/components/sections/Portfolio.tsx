"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  ExternalLink,
  Code2,
  LineChart,
  HeartPulse,
  ShoppingBag,
  Store,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import { useMobile } from "@/hooks/use-mobile";

const MotionCard = m.create(Card);

const projects = [
  {
    id: "pjtechumkm",
    icon: <Store className="h-6 w-6 text-emerald-400" />,
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    gradient: "from-emerald-500",
    accentText: "text-emerald-400",
  },
  {
    id: "lumestack",
    icon: <Code2 className="h-6 w-6 text-primary" />,
    iconBg: "bg-primary/10 border-primary/20",
    gradient: "from-primary",
    accentText: "text-primary",
  },
  {
    id: "predator",
    icon: <LineChart className="h-6 w-6 text-blue-500" />,
    iconBg: "bg-blue-500/10 border-blue-500/20",
    gradient: "from-blue-500",
    accentText: "text-blue-400",
  },
  {
    id: "sadulur",
    icon: <HeartPulse className="h-6 w-6 text-orange-500" />,
    iconBg: "bg-orange-500/10 border-orange-500/20",
    gradient: "from-orange-500",
    accentText: "text-orange-400",
  },
  {
    id: "kkf",
    icon: <ShoppingBag className="h-6 w-6 text-pink-500" />,
    iconBg: "bg-pink-500/10 border-pink-500/20",
    gradient: "from-pink-500",
    accentText: "text-pink-400",
  },
];

export default function Portfolio() {
  const t = useTranslations("Portfolio");
  const isMobile = useMobile();

  const [currentPage, setCurrentPage] = useState(1);

  // Using 2 items per page so the pagination is visible with 4 items.
  // In production, this can be increased to 4 or 6.
  const ITEMS_PER_PAGE = 2;
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);

  const currentProjects = projects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <section
      id="portfolio"
      className="py-24 sm:py-32 bg-zinc-950"
      style={{ contain: "paint layout" }}
    >
      <div className="container mx-auto px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {currentProjects.map((project) => (
              <MotionCard
                key={project.id}
                layout
                className="bg-slate-900/90 border border-white/10 transition-colors flex flex-col h-full overflow-hidden group transform-gpu"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                whileHover={
                  isMobile
                    ? undefined
                    : { y: -5, scale: 1.02, transition: { duration: 0.2 } }
                }
                style={{ willChange: "transform, opacity" }}
              >
                <div
                  className={`h-2 w-full bg-gradient-to-r ${project.gradient} to-transparent opacity-50 group-hover:opacity-100 transition-opacity`}
                ></div>

                {/* Browser Mockup Chrome Header */}
                <div className="flex items-center justify-between px-4 sm:px-6 pt-3 pb-1 border-b border-white/10 bg-slate-950/60 text-[11px] text-slate-300 font-mono">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/60 border border-red-500/40"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60 border border-yellow-500/40"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60 border border-emerald-500/40"></span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-800 text-[10px] text-slate-200">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"
                      aria-hidden="true"
                    ></span>
                    Production Ready
                  </span>
                </div>

                <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-6">
                  <div
                    className={`h-10 w-10 sm:h-12 sm:w-12 rounded-lg ${project.iconBg} flex items-center justify-center mb-2 sm:mb-4 border`}
                    aria-hidden="true"
                  >
                    {project.icon}
                  </div>
                  <CardTitle className="text-lg sm:text-2xl text-white">
                    {t(`${project.id}_title` as Parameters<typeof t>[0])}
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base mt-1 sm:mt-2 text-slate-300">
                    {t(`${project.id}_description` as Parameters<typeof t>[0])}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-3 sm:space-y-4 text-xs sm:text-sm text-zinc-300 p-4 sm:p-6 pt-0 sm:pt-0">
                  <div className="p-3 sm:p-4 rounded-md bg-zinc-900/60 border border-zinc-800">
                    <p className="font-medium text-zinc-100">
                      {
                        t(
                          `${project.id}_problem` as Parameters<typeof t>[0],
                        ).split(":")[0]
                      }
                      :
                    </p>
                    <p className="mt-1">
                      {
                        t(
                          `${project.id}_problem` as Parameters<typeof t>[0],
                        ).split(":")[1]
                      }
                    </p>
                  </div>
                  <div className="p-3 sm:p-4 rounded-md bg-zinc-900/60 border border-zinc-800">
                    <p className="font-medium text-zinc-100">
                      {
                        t(
                          `${project.id}_arch` as Parameters<typeof t>[0],
                        ).split(":")[0]
                      }
                      :
                    </p>
                    <p className="mt-1">
                      {
                        t(
                          `${project.id}_arch` as Parameters<typeof t>[0],
                        ).split(":")[1]
                      }
                    </p>
                  </div>
                  <div className="p-3 sm:p-4 rounded-md bg-zinc-900/60 border border-zinc-800">
                    <p className={`font-medium ${project.accentText}`}>
                      {
                        t(
                          `${project.id}_results` as Parameters<typeof t>[0],
                        ).split(":")[0]
                      }
                      :
                    </p>
                    <p className="text-zinc-200 mt-1">
                      {
                        t(
                          `${project.id}_results` as Parameters<typeof t>[0],
                        ).split(":")[1]
                      }
                    </p>
                  </div>
                </CardContent>
                <CardFooter className="pt-2 sm:pt-6 p-4 sm:p-6">
                  <a
                    href={t(`${project.id}_link` as Parameters<typeof t>[0])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      buttonVariants({ variant: "outline", size: "sm" }) +
                      " w-full group text-xs sm:text-sm h-9 sm:h-10 border-zinc-700 text-slate-100"
                    }
                  >
                    {t(`${project.id}_cta` as Parameters<typeof t>[0])}
                    <ExternalLink
                      className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4 opacity-80 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </CardFooter>
              </MotionCard>
            ))}
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Portfolio pagination"
            className="mt-12 flex justify-center items-center gap-2"
          >
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous portfolio page"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="h-9 w-9 rounded-full border-zinc-700 bg-zinc-900 text-slate-200 hover:bg-zinc-800 hover:text-white disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>

            <div className="flex items-center gap-1 mx-2">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "ghost"}
                    size="icon"
                    aria-label={`Go to portfolio page ${pageNum}`}
                    aria-current={currentPage === pageNum ? "page" : undefined}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`h-9 w-9 rounded-full ${
                      currentPage === pageNum
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>

            <Button
              variant="outline"
              size="icon"
              aria-label="Next portfolio page"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="h-9 w-9 rounded-full border-zinc-700 bg-zinc-900 text-slate-200 hover:bg-zinc-800 hover:text-white disabled:opacity-50"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </nav>
        )}
      </div>
    </section>
  );
}
