import type { HomeContent } from "@/data/home";
import { SectionHead, initialsOf } from "@/components/ui/Sections";
import ContentImage from "@/components/ui/ContentImage";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import Icon from "@/components/site/Icon";

// "Meet the People Behind StartupHealer" (Home page). Gradient portrait panel with the member's photo, or
// their initials until a photo is added in Admin → Homepage. The name links to LinkedIn when a URL is set.
export default function TeamSection({ team }: { team: HomeContent["team"] }) {
  return (
    <section className="sec team" id="team" aria-labelledby="team-h">
      <div className="wrap">
        <SectionHead id="team-h" num="04" label={team.eyebrow} title={team.heading} text={team.description} />
        <div className="tm-grid">
          {team.members.map((m, i) => (
            <article key={`${m.name}-${i}`} className="tm rv" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
              <div className="tm-av">
                {m.photo ? (
                  <ContentImage src={m.photo} alt={`${m.name}, ${m.role}`} width={600} height={450} sizes="(max-width: 680px) 100vw, 380px" />
                ) : (
                  <span aria-hidden="true">{initialsOf(m.name)}</span>
                )}
              </div>
              <div className="tm-b">
                <h3>
                  {m.linkedin ? (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn (opens in a new tab)`}>
                      {m.name}
                    </a>
                  ) : (
                    m.name
                  )}
                </h3>
                <p className="tm-role">{m.role}</p>
                <p className="tm-about">{m.about}</p>
                {m.skills.length > 0 && (
                  <ul className="chips" aria-label={`${m.name}'s skills`}>
                    {m.skills.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="center">
          <ConsultationButton className="btn btn-s">
            {team.cta} <Icon name="chat" size={17} />
          </ConsultationButton>
        </div>
      </div>
    </section>
  );
}
