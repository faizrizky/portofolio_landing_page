import Link from "next/link";
import { Github, Linkedin, Download, Mail, MessageCircle } from "lucide-react";
import { getResumeUrl, type Profile, type Project } from "@/lib/api";
import { waLink } from "@/lib/theme";
import { LogoMark } from "./Logo";
import { getDict } from "@/lib/lang";

const LATEST_PROJECT_COUNT = 6;

// CTA + three-column footer, the closing block every page on the site shares.
export default async function Footer({ profile, projects }: { profile: Profile; projects: Project[] }) {
  const { t } = await getDict();
  // newest entries first, by the date they were added in the CMS
  const latestProjects = [...projects]
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, LATEST_PROJECT_COUNT);
  const wa = waLink(profile.whatsapp, t.waMessage(profile.name));
  const socials = [
    profile.githubUrl && { href: profile.githubUrl, label: "GitHub", Icon: Github },
    profile.linkedinUrl && { href: profile.linkedinUrl, label: "LinkedIn", Icon: Linkedin },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof Github }[];

  return (
    <footer id="contact" className="bg-night">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-28 text-center lg:px-12">
        <LogoMark className="mx-auto h-24 w-24" />
        <h2 className="mt-8 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-tight tracking-tight">
          {t.footer.title}
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-accent">
            <Mail className="h-4 w-4" /> {t.footer.cta}
          </a>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 text-white hover:bg-white/10">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          )}
        </div>

        <div className="mt-24 grid gap-10 border-t border-white/15 pt-12 text-left text-sm sm:grid-cols-3">
          <div>
            <p className="font-semibold">{t.footer.latest}</p>
            <ul className="mt-4 divide-y divide-white/15">
              {latestProjects.map((p) => (
                <li key={p.id} className="py-3 first:pt-0">
                  <Link href={`/projects/${p.slug}`} className="text-white/70 hover:text-accent">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold">{t.footer.explore}</p>
            <ul className="mt-4 space-y-1.5 text-white/70">
              <li><a href="/#work" className="hover:text-accent">{t.nav.work}</a></li>
              <li><a href="/#about" className="hover:text-accent">{t.nav.about}</a></li>
              <li><a href="/#services" className="hover:text-accent">{t.nav.services}</a></li>
              <li><a href="/#contact" className="hover:text-accent">{t.nav.contact}</a></li>
              <li>
                <a href={getResumeUrl(profile)} download className="inline-flex items-center gap-1.5 hover:text-accent">
                  <Download className="h-4 w-4" aria-hidden /> {t.nav.resume}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">{t.footer.talk}</p>
            <a href={`mailto:${profile.email}`} className="mt-4 block text-white/70 hover:text-accent">
              {profile.email}
            </a>
            {profile.location && <p className="mt-1.5 text-white/70">{profile.location}</p>}
            <div className="mt-4 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-md bg-white text-night transition-transform hover:-translate-y-0.5"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-white/15 pt-8 text-xs text-white/60">
          © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
