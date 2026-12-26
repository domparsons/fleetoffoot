export default function Article({
  title,
  paragraphs = [],
  sections = [],
  images = [],
  children,
}) {
  return (
    <article className="card p-6 md:p-8">
      {title ? <h3 className="text-2xl text-ink">{title}</h3> : null}
      <div className="mt-3 flow-root space-y-4 text-base leading-relaxed text-body md:text-lg">
        {/* An entry is either text or an image ({ src, alt }) shown in place. */}
        {paragraphs.map((paragraph) =>
          paragraph.src ? (
            <img
              key={paragraph.src}
              src={paragraph.src}
              alt={paragraph.alt}
              width={paragraph.width}
              height={paragraph.height}
              className="mx-auto aspect-[18/25] w-full max-w-60 rounded-xl border border-border object-cover shadow-card sm:float-right sm:mb-4 sm:ml-8 sm:mt-1 sm:w-60"
              loading="lazy"
            />
          ) : (
            <p key={paragraph}>{paragraph}</p>
          ),
        )}
      </div>
      {sections.map((section) => (
        <div
          key={section.heading ?? section.paragraphs[0]}
          className={
            section.heading ? "mt-8" : "mt-8 border-t border-border pt-6"
          }
        >
          {section.heading ? (
            <h4 className="mb-3 text-lg text-ink md:text-xl">
              {section.heading}
            </h4>
          ) : null}
          <div className="space-y-4 text-base leading-relaxed text-body md:text-lg">
            {/* An entry is either text or a sentence ending in a link
                ({ text, link: { label, href } }). */}
            {section.paragraphs.map((paragraph) =>
              typeof paragraph === "string" ? (
                <p key={paragraph}>{paragraph}</p>
              ) : (
                <p key={paragraph.text}>
                  {paragraph.text}{" "}
                  <a
                    href={paragraph.link.href}
                    className="text-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {paragraph.link.label}
                  </a>
                  .
                </p>
              ),
            )}
          </div>
        </div>
      ))}
      {children}
      {images.length > 0 ? (
        <div
          className={`mt-6 grid gap-4 ${
            images.length > 1 ? "sm:grid-cols-2" : "max-w-2xl"
          }`}
        >
          {images.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="w-full rounded-xl border border-border object-cover"
              loading="lazy"
            />
          ))}
        </div>
      ) : null}
    </article>
  );
}
