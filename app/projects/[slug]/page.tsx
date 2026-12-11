import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProfile, getProjectBySlug, getProjects, getResumeUrl } from "@/lib/api";
import { projectAnchorId, projectColor, safeExternalUrl, splitLines, splitList, waLink } from "@/lib/theme";
import Navbar from "@/components/Navbar";
import ProjectContent from "@/components/ProjectContent";
import LightboxThumbnail from "@/components/LightboxThumbnail";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import Signpost from "@/components/Signpost";
import FloatingContact from "@/components/FloatingContact";
import { localize } from "@/lib/i18n";
import { getDict } from "@/lib/lang";

export const revalidate = 60;

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm font-semibold uppercase tracking-wide opacity-60">{children}</p>
);

// Case study page following: hero → konteks → problem → strategi → bukti
// (UI, mockup, demo, URL) → metric → refleksi. Empty sections are skipped.
export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [{ lang, t }, rawProject, rawProfile, rawProjects] = await Promise.all([
    getDict(),
    getProjectBySlug(slug),
    getProfile(),
    getProjects(),
  ]);

  if (!rawProject) notFound();
  const project = localize(rawProject, lang);
  const profile = rawProfile && localize(rawProfile, lang);
  const projects = rawProjects.map((p) => localize(p, lang));

  const heroColor = projectColor(project);
  const tags = splitList(project.techStack);
  const screenshots = splitLines(project.screenshots);
  const upNext = projects.filter((p) => p.slug !== project.slug).slice(0, 2);
  const metrics = (project.metrics ?? "")
    .split("\n")
    .map((line) => line.split("|").map((s) => s.trim()))
    .filter(([value]) => value);
  const context = project.context?.trim() || project.summary;
  const problem = project.problem?.trim();
  const strategy = project.strategy?.trim();
  const reflection = project.reflection?.trim();
  const liveUrl = safeExternalUrl(project.liveUrl);
  const repoUrl = safeExternalUrl(project.repoUrl);
  const hasLinks = Boolean(liveUrl || repoUrl);

  return (
    <>
      <Navbar name={profile?.name ?? "portfolio"} resumeUrl={getResumeUrl(profile)} />
      <main>
        {/* 1. Hero — hook + subjudul, in the project's theme colour */}
        <section className="relative overflow-hidden" style={{ backgroundColor: heroColor.background }}>
          <div className={`mx-auto grid min-h-[90svh] max-w-7xl items-center gap-10 px-6 pb-[8vw] pt-32 md:grid-cols-2 lg:px-12 ${heroColor.isDark ? "text-white" : "text-night"}`}>
            <div>
              <Link href={`/#${projectAnchorId(project.slug)}`} className="text-sm font-semibold opacity-70 hover:opacity-100">
                ← {t.project.back}
              </Link>
              <p className="mt-8 text-sm font-semibold uppercase tracking-wide">{project.category}</p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-tight">
                {project.title}
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed opacity-80">{project.summary}</p>
              {project.role && <p className="mt-4 text-sm font-semibold">{t.project.role}: {project.role}</p>}
            </div>
            {project.coverImage && (
              <Image
                src={project.coverImage}
                alt={project.title}
                width={1400}
                height={870}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={90}
                className="h-auto w-full rounded-[1.5rem] shadow-2xl md:rotate-2"
              />
            )}
          </div>
        </section>

        {/* 2. Konteks (big statement) + 3. Problem | tech stack, divided like "The problem | The challenge" */}
        <section className="sheet bg-paper text-night">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
            <Eyebrow>{t.project.context}</Eyebrow>
            <p className="mt-4 max-w-4xl whitespace-pre-line text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-night/80">
              {context}
            </p>

            <div className="mt-20 grid gap-10 md:grid-cols-2 md:divide-x md:divide-night/15">
              {problem ? (
                <div className="md:pr-10">
                  <h2 className="font-display text-3xl font-bold">{t.project.problem}</h2>
                  <p className="mt-5 whitespace-pre-line leading-relaxed text-night/80">{problem}</p>
                </div>
              ) : (
                <div className="md:pr-10">
                  <h2 className="font-display text-3xl font-bold">{t.project.myRole}</h2>
                  <p className="mt-5 leading-relaxed text-night/80">{project.role ?? "—"}</p>
                </div>
              )}
              <div className="md:pl-10">
                <h2 className="font-display text-3xl font-bold">{t.project.stack}</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className="pill border-night/15 bg-white text-night">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Strategi & taktik (+ legacy free-form description) */}
        {(strategy || project.description) && (
          <section className="sheet bg-night">
            <div className="mx-auto max-w-3xl px-6 py-24">
              {strategy && (
                <>
                  <Eyebrow>{t.project.strategyEyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-4xl font-bold">{t.project.strategyTitle}</h2>
                  <ProjectContent content={strategy} />
                </>
              )}
              {project.description && <ProjectContent content={project.description} />}
            </div>
          </section>
        )}

        {/* 5. Proof of concept — UI, mockup, demo, URL */}
        {(screenshots.length > 0 || hasLinks) && (
          <section className="sheet bg-cream text-night">
            <div className="mx-auto max-w-5xl px-6 py-24">
              <Eyebrow>{t.project.proofEyebrow}</Eyebrow>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-display text-4xl font-bold">{t.project.proofTitle}</h2>
                <div className="flex flex-wrap gap-3">
                  {liveUrl && (
                    <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn-accent">
                      {t.project.live} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {repoUrl && (
                    <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="btn-dark">
                      {t.project.source} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
              {screenshots.length > 0 && (
                <div className="mt-10 space-y-8">
                  {screenshots.map((src, i) => (
                    <LightboxThumbnail key={src} src={src} alt={`${project.title} ${t.project.screenshot} ${i + 1}`} />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 6. Metric — opened by the same signpost animation as the home page, then big numbers */}
        {metrics.length > 0 && <Signpost {...t.project.resultSignpost} />}
        {metrics.length > 0 && (
          <section className="sheet relative z-10 -mt-[60vh] bg-indigo">
            <div className="mx-auto max-w-6xl px-6 py-24 lg:px-12">
              <Eyebrow>{t.project.metricEyebrow}</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-bold">{t.project.metricTitle}</h2>
              <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {metrics.map(([value, label]) => (
                  <div key={value + label} className="border-t border-white/25 pt-6">
                    <dt className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-extrabold leading-tight text-sun">
                      {value}
                    </dt>
                    {label && <dd className="mt-3 text-white/85">{label}</dd>}
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* 7. Refleksi */}
        {reflection && (
          <section className="sheet bg-paper text-night">
            <div className="mx-auto max-w-4xl px-6 py-24 text-center">
              <Eyebrow>{t.project.reflection}</Eyebrow>
              <blockquote className="mx-auto mt-6 max-w-3xl whitespace-pre-line text-[clamp(1.05rem,1.4vw,1.25rem)] italic leading-relaxed text-night/80">
                “{reflection}”
              </blockquote>
            </div>
          </section>
        )}

        {upNext.length > 0 && (
          <section className="sheet bg-night">
            <div className="mx-auto max-w-6xl px-6 py-24 lg:px-12">
              <p className="text-sm font-semibold text-muted">{t.project.upNextEyebrow}</p>
              <h2 className="mt-2 font-display text-4xl font-bold">{t.project.upNextTitle}</h2>
              <div className="mt-12 grid gap-10 md:grid-cols-2">
                {upNext.map((p) => (
                  <ProjectCard key={p.id} project={p} index={0} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      {profile && (
        <>
          <Footer profile={profile} projects={projects} />
          <FloatingContact href={waLink(profile.whatsapp, t.waMessage(profile.name)) ?? `mailto:${profile.email}`} label={t.contact} />
        </>
      )}
    </>
  );
}
