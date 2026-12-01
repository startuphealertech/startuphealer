import HomeIcon from "@/components/home/HomeIcons";

type Step = { title: string; text: string; icon: string };

// "How We Work": horizontal timeline from md up, vertical timeline on phones. Connecting lines are decorative.
export default function ProcessTimeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={s.title} className="reveal relative flex gap-5 md:flex-col md:items-center md:text-center">
            {/* connector to the next step: vertical on mobile, horizontal on desktop */}
            {!last && (
              <span
                aria-hidden
                className="absolute left-[31px] top-16 -bottom-8 w-0.5 bg-gradient-to-b from-emerald-300 to-emerald-100 md:left-[calc(50%+2.5rem)] md:right-[calc(-50%+1rem)] md:top-8 md:bottom-auto md:h-0.5 md:w-auto md:bg-gradient-to-r"
              />
            )}
            <div className="relative shrink-0">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-2xl text-emerald-400 shadow-lg ring-4 ring-white">
                <HomeIcon name={s.icon} />
              </span>
              <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white ring-2 ring-white">
                {i + 1}
              </span>
            </div>
            <div className="pt-1 md:pt-5">
              <h3 className="text-lg font-bold text-navy-900">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-slate-600">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
