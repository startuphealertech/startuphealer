import { FaLinkedin } from "react-icons/fa";
import type { HomeContent } from "@/data/home";
import { Initials } from "@/components/ui/Sections";
import ContentImage from "@/components/ui/ContentImage";
import Reveal from "@/components/ui/Reveal";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import HomeHeading from "./HomeHeading";

// Per-member accent (avatar ring + skill tags).
const accents = [
  { ring: "ring-emerald-200", tag: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { ring: "ring-cyan-200", tag: "bg-cyan-50 text-cyan-800 border-cyan-200" },
  { ring: "ring-green-200", tag: "bg-green-50 text-green-700 border-green-200" },
];

// "Meet the People Behind StartupHealer" — Home page. Cards are informational (only an optional LinkedIn link on the name).
export default function TeamSection({ team }: { team: HomeContent["team"] }) {
  return (
    <section id="team" aria-labelledby="team-h" className="scroll-mt-24 py-16 sm:py-24">
      <div className="container-x">
        <HomeHeading id="team-h" eyebrow={team.eyebrow} heading={team.heading} description={team.description} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.members.map((m, i) => {
            const a = accents[i % accents.length];
            return (
              <Reveal key={`${m.name}-${i}`} delay={i * 0.1} className="h-full">
                <article className="card flex h-full flex-col items-center bg-white/95 p-8 text-center backdrop-blur-md">
                  {m.photo ? (
                    <ContentImage src={m.photo} alt={`${m.name}, ${m.role}`} width={192} height={192} className={`h-24 w-24 rounded-full object-cover ring-4 ${a.ring}`} />
                  ) : (
                    <Initials name={m.name} className={`h-24 w-24 text-2xl ring-4 ${a.ring}`} />
                  )}
                  <h3 className="mt-5 text-xl font-bold text-navy-900">
                    {m.linkedin ? (
                      <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-emerald-700">
                        {m.name} <FaLinkedin className="text-[#0a66c2]" aria-label="LinkedIn profile (opens in a new tab)" />
                      </a>
                    ) : (
                      m.name
                    )}
                  </h3>
                  <p className="text-sm font-semibold text-emerald-600">{m.role}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{m.about}</p>
                  {m.skills.length > 0 && (
                    <ul className="mt-5 flex flex-wrap justify-center gap-2" aria-label={`${m.name}'s skills`}>
                      {m.skills.map((e) => (
                        <li key={e} className={`rounded-full border px-3 py-1 text-xs font-medium ${a.tag}`}>
                          {e}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <ConsultationButton className="btn btn-primary px-8">{team.cta}</ConsultationButton>
        </div>
      </div>
    </section>
  );
}
