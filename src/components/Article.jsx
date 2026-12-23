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
      <div className="mt-3 space-y-4 text-base leading-relaxed text-body md:text-lg">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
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
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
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
              className="w-full rounded-xl border border-border object-cover"
              loading="lazy"
            />
          ))}
        </div>
      ) : null}
    </article>
  );
}
