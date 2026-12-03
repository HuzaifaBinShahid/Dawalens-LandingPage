import { CONTACT_EMAIL } from "@/lib/contact";
import type { PolicyDoc, PolicySection } from "@/lib/policies";

const display = { fontFamily: "var(--font-display)", fontWeight: 600 } as const;

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Turns the contact address inside a paragraph into a mail link. */
function WithMail({ text }: { text: string }) {
  return text.split(CONTACT_EMAIL).map((part, i) => (
    <span key={i}>
      {i > 0 && (
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium underline underline-offset-4 text-[color:var(--color-primary)] break-words"
        >
          {CONTACT_EMAIL}
        </a>
      )}
      {part}
    </span>
  ));
}

function Paragraphs({ items }: { items: string[] }) {
  return items.map((p) => (
    <p key={p} className="mt-4">
      <WithMail text={p} />
    </p>
  ));
}

function Section({ section, number, nested }: { section: PolicySection; number: number; nested: boolean }) {
  const HeadingTag = nested ? "h3" : "h2";
  return (
    <section id={slug(section.heading)} className="scroll-mt-8 border-t border-[color:var(--color-bone-deep)] py-10">
      <div className="flex items-baseline gap-4">
        <span aria-hidden className="w-7 shrink-0 text-sm font-medium tabular-nums text-[color:var(--color-primary)]">
          {String(number).padStart(2, "0")}
        </span>
        <HeadingTag className="text-[26px] md:text-[30px] leading-[1.2] text-[color:var(--color-ink)]" style={display}>
          {section.heading}
        </HeadingTag>
      </div>

      <div className="sm:pl-11">
        {section.body && <Paragraphs items={section.body} />}

        {section.parts?.map((part) => (
          <div key={part.title} className="mt-7">
            <h4 className="text-[18px] font-semibold text-[color:var(--color-ink)]">{part.title}</h4>
            <div className="-mt-2">
              <Paragraphs items={part.body} />
            </div>
          </div>
        ))}

        {section.bullets && (
          <ul className="mt-5 space-y-3">
            {section.bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span aria-hidden className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-primary)]" />
                <span>
                  <WithMail text={b} />
                </span>
              </li>
            ))}
          </ul>
        )}

        {section.steps && (
          <ol className="mt-5 space-y-3">
            {section.steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4 rounded-lg bg-[color:var(--color-primary-tint)] px-4 py-3">
                <span
                  aria-hidden
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary)] text-sm font-semibold text-white"
                >
                  {i + 1}
                </span>
                <span className="text-[color:var(--color-ink)]">{s}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export function LegalPage({ doc, action }: { doc: PolicyDoc; action?: React.ReactNode }) {
  const contents = (
    <ol className="space-y-2.5 text-[14px] leading-snug">
      {doc.sections.map((s) => (
        <li key={s.heading}>
          <a href={`#${slug(s.heading)}`} className="text-[color:var(--color-slate)] hover:text-[color:var(--color-primary)] hover:underline underline-offset-4">
            {s.heading}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <main className="bg-[color:var(--color-paper)]">
        <div className="bg-[color:var(--color-hero-bg)] px-6 sm:px-8 md:px-14 pt-12 pb-12 md:pt-14 md:pb-16">
          <div className="rise mx-auto max-w-[1080px]">
            <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] tracking-[-0.02em]" style={display}>
              {doc.title}
            </h1>
            <p className="mt-3 text-sm text-[color:var(--color-slate)]">{doc.updated}</p>
            <p className="mt-6 max-w-[62ch] text-[18px] leading-[1.7] text-[color:var(--color-ink-soft)]">
              <WithMail text={doc.intro} />
            </p>
          </div>
        </div>

        <div className="rise rise-late mx-auto max-w-[1192px] px-6 sm:px-8 md:px-14 py-12 md:py-16 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-8">
              <p className="mb-4 text-sm font-semibold text-[color:var(--color-ink)]">On this page</p>
              {contents}
            </nav>
          </aside>

          <article className="max-w-[680px] text-[17px] leading-[1.75] text-[color:var(--color-ink-soft)]">
            {action}

            <div className={`${action ? "mt-6 " : ""}rounded-xl border border-[color:var(--color-primary)]/20 bg-white p-6 md:p-7`}>
              <h2 className="text-[22px] text-[color:var(--color-ink)]" style={display}>
                {doc.summary.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {doc.summary.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-primary)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <details className="mt-6 rounded-xl border border-[color:var(--color-bone-deep)] px-5 py-4 lg:hidden">
              <summary className="cursor-pointer text-sm font-semibold text-[color:var(--color-ink)]">On this page</summary>
              <div className="mt-4">{contents}</div>
            </details>

            <div className="mt-10">
              {doc.sections.map((section, i) => (
                <div key={section.heading}>
                  {section.chapter && (
                    <h2 className="mt-8 mb-5 text-sm font-semibold tracking-[0.14em] uppercase text-[color:var(--color-primary)]">
                      {section.chapter}
                    </h2>
                  )}
                  <Section section={section} number={i + 1} nested={doc.sections.some((s) => s.chapter)} />
                </div>
              ))}
            </div>

            <section className="mt-6 rounded-xl bg-[color:var(--color-ink)] p-7 md:p-9 text-[color:var(--color-paper)]">
              <h2 className="text-[26px] leading-tight" style={display}>
                {doc.contactHeading}
              </h2>
              <p className="mt-3 text-[color:var(--color-paper)]/75">{doc.contactBody}</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-[color:var(--color-ink)] hover:bg-[color:var(--color-primary-tint)]"
              >
                Send an email
              </a>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}
