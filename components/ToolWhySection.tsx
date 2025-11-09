interface WhyCard {
  title: string;
  description: string;
}

interface ToolWhySectionProps {
  heading?: string;
  cards: WhyCard[];
}

export default function ToolWhySection({
  heading = 'Why use this tool instead of competitors?',
  cards,
}: ToolWhySectionProps) {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 dark:text-white">{heading}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="h-full rounded-2xl border border-[rgba(15,15,15,0.08)] dark:border-white/10 bg-white p-6 shadow-sm dark:bg-white/5"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2 dark:text-white">{card.title}</h3>
            <p className="text-gray-700 text-sm leading-relaxed dark:text-muted">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
