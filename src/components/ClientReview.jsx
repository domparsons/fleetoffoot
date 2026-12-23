// TEMPORARY: client review checklist and callouts. Remove before going live.
// To remove: delete this file, then every line that mentions "Review" in
// Article.jsx, Home.jsx and Information.jsx.
import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

// `match` places a callout under the paragraph containing that text, or under
// the image with that src. Notes without `match` are placed by hand.
const reviewNotes = [
  {
    id: 1,
    page: "/",
    title: "Link to the new laws",
    match: "LINK TO BE ADDED",
  },
  {
    id: 2,
    page: "/information",
    title: "Laws of the Game button",
    question:
      "Should this button go to the new 2027 laws? If so, is it the same link as number 1?",
  },
];

function Badge({ id }) {
  return (
    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
      {id}
    </span>
  );
}

export function ReviewNote({ id, className = "" }) {
  const ref = useRef(null);
  const location = useLocation();
  const note = reviewNotes.find((item) => item.id === id);

  useEffect(() => {
    if (location.hash === `#review-${id}`) {
      ref.current?.scrollIntoView({ block: "center" });
    }
  }, [id, location.hash, location.key]);

  return (
    <aside
      ref={ref}
      id={`review-${id}`}
      className={`flex max-w-2xl gap-3 rounded-xl border-2 border-accent bg-[#fffbe0] p-4 text-base leading-normal text-ink ${className}`}
    >
      <Badge id={id} />
      <div>
        <p className="font-bold">{note.title}</p>
        {note.question ? <p className="mt-1">{note.question}</p> : null}
      </div>
    </aside>
  );
}

export function ReviewNoteFor({ content, className }) {
  const note = reviewNotes.find(
    (item) => item.match && content.includes(item.match),
  );
  return note ? <ReviewNote id={note.id} className={className} /> : null;
}

export function ReviewChecklist() {
  return (
    <section className="border-b-2 border-accent bg-[#fffbe0]">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <h2 className="text-2xl md:text-3xl">To check before going live</h2>
        <p className="mt-3 text-ink">
          Each number matches a yellow note on the site. Select one to go to it.
        </p>
        <ol className="mt-6 grid gap-3 md:grid-cols-2">
          {reviewNotes.map((note) => (
            <li key={note.id}>
              <Link
                to={`${note.page}#review-${note.id}`}
                className="flex h-full gap-3 rounded-xl border border-border bg-surface p-4 text-ink hover:border-muted"
              >
                <Badge id={note.id} />
                <span>
                  <span className="block font-bold">
                    {note.title}
                    {note.page === "/information" ? " (Information page)" : ""}
                  </span>
                  {note.question ? (
                    <span className="mt-1 block text-body">
                      {note.question}
                    </span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
