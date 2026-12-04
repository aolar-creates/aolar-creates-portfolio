import { Fragment, type CSSProperties } from "react";
import { experience, skills, skillsToggle } from "@/content/site";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { SkillsTools } from "./skills-tools";

/*
  About section (original `renderAbout`): experience list + skills.
  The original falls back to stats / a quote only when there are no skills.
*/

/** "Title | grey part" → `Title <span>grey part</span>`. */
const twoTone = (s: string) =>
  s.split("|").map((x, k) =>
    k ? (
      <Fragment key={k}>
        {" "}
        <span>{x.trim()}</span>
      </Fragment>
    ) : (
      x.trim()
    ),
  );

export function About({ lang }: { lang: Locale }) {
  return (
    <section className="about" id="about">
      <div className="ahead reveal">
        <h2>{ui[lang].about}</h2>
      </div>
      <div className="agrid">
        <ul className="exp reveal">
          {experience.map((e, i) => (
            <li key={i}>
              <b>{t(e.company, lang)}</b>
              <span>{t(e.role, lang)}</span>
              <em>{t(e.years, lang)}</em>
            </li>
          ))}
        </ul>
        <div className="skl">
          <h3 className="mst-h">{twoTone(t(skills.title, lang))}</h3>
          <div className="skl-g">
            {skills.items.map((x, i) => (
              <div key={i} className="skl-c" style={{ "--i": i } as CSSProperties}>
                <b>{t(x.h, lang)}</b>
                <p>{t(x.d, lang)}</p>
                <em>{t(x.p, lang)}</em>
              </div>
            ))}
          </div>
          <SkillsTools tools={skills.tools} showAll={t(skillsToggle.showAll, lang)} less={t(skillsToggle.less, lang)} />
        </div>
      </div>
    </section>
  );
}
