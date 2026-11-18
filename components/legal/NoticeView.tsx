import Link from 'next/link';
import type { NoticeDocument } from '@/lib/notices';

export const NoticeView = ({ doc }: { doc: NoticeDocument }) => (
  <article className="mx-auto max-w-3xl space-y-10 px-6 pb-8">
    <header className="space-y-3">
      <p className="text-sm uppercase tracking-wide text-accent-dark">{doc.kicker}</p>
      <h1>{doc.title}</h1>
    </header>
    <div className="space-y-8">
      {doc.sections.map((section) => (
        <section key={section.heading} className="space-y-3">
          <h2 className="!text-[1.45rem] !leading-snug">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base text-text-muted">
              {paragraph}
            </p>
          ))}
          {section.links && section.links.length > 0 ? (
            <ul className="space-y-1 text-base">
              {section.links.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      className="text-primary-dark underline-offset-2 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-primary-dark underline-offset-2 hover:underline"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  </article>
);
