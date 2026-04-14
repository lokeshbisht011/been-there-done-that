export default function ActivityStory({ story }) {
  if (!story) return null;

  const { intro, highlights = [], reflections } = story;

  if (!intro && !highlights.length && !reflections) return null;

  return (
    <section className="mt-16">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Section title */}
        <h2 className="text-xl font-semibold tracking-tight">
          The experience
        </h2>

        {/* Intro */}
        {intro && (
          <div className="prose prose-neutral max-w-none">
            {intro
              .trim()
              .split("\n\n")
              .map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
          </div>
        )}

        {/* Highlights */}
        {highlights.length > 0 && (
          <div>
            <h3 className="mb-3 text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Highlights
            </h3>

            <ul className="space-y-2">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1 text-sm">•</span>
                  <span className="text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Reflections */}
        {reflections && (
          <div className="prose prose-neutral max-w-none">
            <h3>Reflections</h3>
            {reflections
              .trim()
              .split("\n\n")
              .map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
