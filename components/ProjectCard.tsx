"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { themeFor, initials, projectAnchorId } from "@/lib/theme";
import { useI18n } from "./I18nProvider";

type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  coverImage: string | null;
  featured: boolean;
};

// Big rounded colour-block card with the image inside, pill + title below.
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const theme = themeFor(project.category);
  const { t } = useI18n();

  return (
    <motion.article
      id={projectAnchorId(project.slug)}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.69, 0, 0.04, 1.01] }}
      className={`scroll-mt-28 ${index % 2 === 1 ? "md:mt-40" : ""}`}
    >
      <Link href={`/projects/${project.slug}`} className="group block">
        {/* the whole card scales on hover; the image fills it edge to edge at its own aspect ratio */}
        <div
          className="relative overflow-hidden rounded-[2rem] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{ backgroundColor: theme.bg }}
        >
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.title}
              width={1400}
              height={870}
              priority={index < 2}
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={90}
              className="block h-auto w-full"
            />
          ) : (
            <div className="flex aspect-[16/11] items-center justify-center font-display text-8xl font-extrabold text-night/80">
              {initials(project.title)}
            </div>
          )}
          <span className="absolute right-5 top-5 flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-white text-night opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="pill border-lav/60 text-lav">{project.category}</span>
          {project.featured && <span className="pill border-sun/60 text-sun">★ {t.work.featured}</span>}
        </div>
        <h3 className="mt-3 max-w-md font-display text-2xl font-bold leading-snug transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{project.summary}</p>
      </Link>
    </motion.article>
  );
}
