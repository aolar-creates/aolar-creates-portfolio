import { cvLink, links, person } from "@/content/site";
import { ui } from "@/content/ui";
import { externalProps, t, type Locale } from "@/lib/i18n";

/* Contact section (original `renderContact`). */
export function Contact({ lang }: { lang: Locale }) {
  const u = ui[lang];
  const cv = cvLink();
  const at = person.email.indexOf("@");
  return (
    <section className="contact" id="contact">
      <div className="cbox reveal">
        <div>
          <h2>{u.contactTitle}</h2>
          <p>
            {person.seeking ? t(person.seeking, lang) + ". " : ""}
            {u.contactText}
          </p>
        </div>
        <div className="cright">
          <a className="mail" href={`mailto:${person.email}`}>
            {at < 0 ? (
              person.email
            ) : (
              <>
                {person.email.slice(0, at + 1)}
                <wbr />
                {person.email.slice(at + 1)}
              </>
            )}
          </a>
          <div className="cbtns">
            {links
              .filter((l) => l.url && !l.url.startsWith("mailto:"))
              .map((l) => (
                <a key={l.url} className="btn ghost" href={l.url} {...externalProps(l.url)}>
                  {t(l.label, lang)}
                </a>
              ))}
            <a className="btn light" href={cv} {...externalProps(cv)}>
              {person.cv ? u.cv : u.cvAsk}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
