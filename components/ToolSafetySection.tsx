interface ToolSafetySectionProps {
  title?: string;
  paragraphs: string[];
  bullets?: string[];
}

export default function ToolSafetySection({
  title = 'Is this tool safe?',
  paragraphs,
  bullets = [],
}: ToolSafetySectionProps) {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-4 dark:text-white">{title}</h2>
      <div className="bg-white rounded-2xl shadow p-8 space-y-4 dark:bg-white/5 dark:border dark:border-white/10">
        {paragraphs.map((text, index) => (
          <p key={index} className="text-gray-700 leading-relaxed dark:text-muted">
            {text}
          </p>
        ))}
        {bullets.length > 0 && (
          <ul className="list-disc pl-6 text-gray-700 space-y-2 dark:text-muted">
            {bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
