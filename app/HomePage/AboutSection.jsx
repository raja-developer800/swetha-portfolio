import SectionHeading from "@/components/SectionHeading";
import WorkSystem from "@/components/three/WorkSystem";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";

function History({ title, items }) {
  return (
    <div className="rounded-3xl border border-border bg-card/85 p-6 sm:p-8">
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <ol className="mt-5 space-y-6">
        {items.map((item) => (
          <li key={item.title}>
            <p className="text-sm text-muted-foreground">{item.period}</p>
            <p className="mt-1 font-semibold text-foreground">{item.title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{item.place}</p>
            {item.points && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="overflow-hidden pt-4 pb-4">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading title="How I build a project">
          Six steps move from the outer orbit to a live site in the centre. I can do every step by
          hand. Switch on AI tools and a second beam joins in: the slow parts go faster, and I still
          make the decisions.
        </SectionHeading>
        <WorkSystem />
        <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
          <History title="Experience" items={EXPERIENCE} />
          <History title="Education" items={EDUCATION} />
        </div>
      </div>
    </section>
  );
}
