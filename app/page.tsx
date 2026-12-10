import { getProfile, getProjects, getResumeUrl, getServices, getTestimonials } from "@/lib/api";
import { splitList, waLink } from "@/lib/theme";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ServiceTimeline from "@/components/ServiceTimeline";
import Signpost from "@/components/Signpost";
import ScrollToHash from "@/components/ScrollToHash";
import ProblemApproach from "@/components/ProblemApproach";
import Testimonials from "@/components/Testimonials";
import ProjectGrid from "@/components/ProjectGrid";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import Experience from "@/components/Experience";
import Faq from "@/components/Faq";
import ScrollingText from "@/components/ScrollingText";
import { localize } from "@/lib/i18n";
import { getDict } from "@/lib/lang";

export default async function HomePage() {
  const [{ lang, t }, rawProfile, rawProjects, rawServices, rawTestimonials] = await Promise.all([
    getDict(),
    getProfile(),
    getProjects(),
    getServices(),
    getTestimonials(),
  ]);
  const profile = rawProfile && localize(rawProfile, lang);
  const projects = rawProjects.map((p) => localize(p, lang));
  const services = rawServices.map((s) => localize(s, lang));
  const testimonials = rawTestimonials.map((x) => localize(x, lang));

  if (!profile) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 text-center text-sm text-muted">
        {t.loadError}
      </main>
    );
  }

  const techStack = [...new Set(projects.flatMap((p) => splitList(p.techStack)))];
  const headlines = (profile.headline ?? "").split("\n").map((h) => h.trim()).filter(Boolean);
  const contactHref = waLink(profile.whatsapp, t.waMessage(profile.name)) ?? `mailto:${profile.email}`;

  return (
    <>
      <Navbar name={profile.name} resumeUrl={getResumeUrl(profile)} />
      <ScrollToHash />
      <main>
        <Hero
          key={lang}
          headlines={headlines.length ? headlines : [profile.role]}
          subtitle={profile.tagline}
        />

        <section id="about" className="sheet bg-paper text-night">
          <About name={profile.name} role={profile.role} about={profile.about} />
        </section>

        <Signpost
          before={t.signpost.before}
          highlight={t.signpost.highlight}
          after={t.signpost.after}
        />

        <section className="sheet relative z-10 -mt-[60vh] border-t border-white/10 bg-[#1C1D21]">
          <ProblemApproach
            title={t.approach.title}
            image="/approach-tablet.webp"
            items={t.approach.items}
          />
        </section>

        {services.length > 0 && (
          <section id="services" className="sheet relative z-10 bg-night">
            <div className="mx-auto max-w-6xl px-6 pb-28 pt-28 lg:px-12">
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-tight tracking-tight">
                {t.services.title}
              </h2>
              <p className="mt-3 text-white/70">{t.services.subtitle}</p>
              <div className="mt-16">
                <ServiceTimeline services={services} contactHref={contactHref} />
              </div>
            </div>
          </section>
        )}

        {testimonials.length > 0 && (
          <section id="testimonials" className="sheet bg-cream text-night">
            <div className="mx-auto max-w-6xl px-6 py-28 lg:px-12">
              <h2 className="text-center font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium tracking-tight">
                {t.testimonials.title}
              </h2>
              <div className="mt-14">
                <Testimonials testimonials={testimonials} />
              </div>
            </div>
          </section>
        )}

        {/* Work — dark sheet, staggered two-column case studies */}
        <section id="work" className="sheet bg-night">
          <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 lg:px-12">
            <span className="pill border-white/25 text-white">{t.work.pill}</span>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-tight">
              {t.work.title} <span className="text-lav">{t.work.titleAccent}</span>
            </h2>
            <div className="mt-16">
              <ProjectGrid projects={projects} />
            </div>
          </div>
        </section>

        <section className="sheet border-t border-white/10 bg-[#1C1D21]">
          <Experience image="/faiz.webp" contactHref={contactHref} />
        </section>

        <section id="faq" className="sheet bg-paper text-night">
          <Faq />
        </section>

        <section className="sheet bg-night">
          <ScrollingText />
        </section>
      </main>
      <Footer profile={profile} projects={projects} />
      <FloatingContact href={contactHref} label={t.contact} />
    </>
  );
}
