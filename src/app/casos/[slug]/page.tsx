import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Browser from "@/components/Browser";
import Shell from "@/components/Shell";
import { cases } from "@/data/cases";
import { evento } from "@/data/eventos";
import { isLive, projects } from "@/data/projects";
import { whatsappHref } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

const findCase = async (params: Props["params"]) => {
  const { slug } = await params;
  return cases.find((c) => c.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await findCase(params);
  if (!item) return {};
  return {
    title: item.metaTitle,
    description: item.summary,
    alternates: { canonical: `/casos/${item.slug}` },
    openGraph: { title: item.title, description: item.summary, type: "article" },
  };
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-x-12 gap-y-6 border-t border-line pt-10 lg:grid-cols-12">
      <h2 className="text-2xl font-semibold tracking-tight lg:col-span-3">
        {title}
      </h2>
      <div className="lg:col-span-9">{children}</div>
    </section>
  );
}

export default async function CasePage({ params }: Props) {
  const item = await findCase(params);
  if (!item) notFound();

  const shown = projects.filter((p) => item.projects.includes(p.id));
  const live = shown.filter(isLive);
  const { photo, period } = shown[0];
  const index = cases.indexOf(item);
  const next = cases.length > 1 ? cases[(index + 1) % cases.length] : undefined;

  return (
    <Shell>
      <style>{`:root{--glow:${shown[0].glow}}`}</style>
      <article className="pb-28">
        <header className="pt-10 sm:pt-16">
          <Link
            href="/#projetos"
            prefetch={false}
            className="text-muted hover:text-ink"
          >
            ← Projetos
          </Link>
          <p className="mt-10 text-sm font-medium tracking-wide text-[var(--glow)] uppercase">
            Estudo de caso · {item.kicker}
          </p>
          <h1 className="mt-4 max-w-[22ch] text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-balance">
            {item.title}
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-[#ccd2e0]">
            {item.summary}
          </p>
          <dl className="mt-10 grid gap-6 border-y border-line py-6 text-sm sm:grid-cols-3">
            {item.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-muted">{fact.label}</dt>
                <dd className="mt-1">{fact.value}</dd>
              </div>
            ))}
            <div>
              <dt className="text-muted">No ar</dt>
              <dd className="mt-1 flex flex-wrap gap-x-4">
                {live.length === 0 && `De ${period}`}
                {live.map((p) => (
                  <a
                    key={p.id}
                    href={p.href}
                    {...evento("Abrir site", { projeto: p.name })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    {live.length > 1
                      ? new URL(p.href).host.split(".")[0]
                      : new URL(p.href).host.replace(/^www\./, "")}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </header>

        <div className="mt-12">
          {live.length > 0 ? (
            <Browser items={live} />
          ) : (
            photo && (
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={960}
                  height={540}
                  fetchPriority="high"
                  className="aspect-video w-full rounded-xl border border-white/15 object-cover sm:aspect-[2/1]"
                />
                <figcaption className="mt-3 text-sm text-muted">
                  A recepção da clínica. O site que eu fiz não está mais no ar.
                </figcaption>
              </figure>
            )
          )}
        </div>

        <div className="mt-24 space-y-20">
          <Section title="O problema">
            {item.problem.text.map((paragraph, i) => (
              <p
                key={i}
                className={`max-w-[62ch] text-lg leading-relaxed ${i > 0 ? "mt-4" : ""}`}
              >
                {paragraph}
              </p>
            ))}
            {item.problem.chips && (
              <>
                {item.problem.chipsLabel && (
                  <p className="mt-6 text-muted">{item.problem.chipsLabel}</p>
                )}
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.problem.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-line px-3 py-1 text-sm"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Section>

          {item.flows && (
            <Section title="Como funciona">
              <div className="space-y-8">
                {item.flows.map((flow) => (
                  <div key={flow.label}>
                    <p className="mb-3 text-sm text-muted">{flow.label}</p>
                    <ol
                      className={`grid gap-3 ${
                        flow.steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
                      }`}
                    >
                      {flow.steps.map((step, i) => (
                        <li
                          key={step.who}
                          className={`relative rounded-xl border border-line bg-panel p-4 ${
                            i < flow.steps.length - 1 ? "flow-arrow" : ""
                          }`}
                        >
                          <p className="font-semibold">{step.who}</p>
                          <p className="mt-1 text-sm text-muted">{step.what}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
              {item.flowNote && (
                <p className="mt-6 max-w-[62ch] text-muted">{item.flowNote}</p>
              )}
            </Section>
          )}

          <Section title="Decisões">
            <ul className="grid gap-4 md:grid-cols-3">
              {item.decisions.map((d) => (
                <li
                  key={d.title}
                  className="rounded-xl border border-line bg-panel p-6"
                >
                  <h3 className="text-lg font-semibold tracking-tight">
                    {d.title}
                  </h3>
                  <p className="mt-3 text-muted">{d.text}</p>
                </li>
              ))}
            </ul>
          </Section>

          {(item.results || item.outcomes) && (
            <Section title="Resultado">
              {item.results && (
                <table className="w-full text-left">
                  <thead className="text-sm text-muted">
                    <tr>
                      <th className="pb-3 font-normal">Antes</th>
                      <th className="pb-3 font-normal">Depois</th>
                    </tr>
                  </thead>
                  <tbody>
                    {item.results.map(([before, after]) => (
                      <tr key={before} className="border-t border-line align-top">
                        <td className="py-4 pr-6 text-muted">{before}</td>
                        <td className="py-4">{after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {item.outcomes && (
                <ul className="divide-y divide-line border-y border-line">
                  {item.outcomes.map((outcome) => (
                    <li key={outcome} className="py-4">
                      {outcome}
                    </li>
                  ))}
                </ul>
              )}
            </Section>
          )}
        </div>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-panel p-8">
          <p className="max-w-[34ch] text-2xl leading-tight font-semibold tracking-tight">
            Tem um projeto parecido? Vamos conversar.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              {...evento("WhatsApp", { local: `caso ${item.name}` })}
              target="_blank"
              rel="noopener noreferrer"
              className="button-main"
            >
              Chamar no WhatsApp
            </a>
            {next ? (
              <Link
                href={`/casos/${next.slug}`}
                prefetch={false}
                className="button-quiet"
              >
                Próximo caso: {next.name}
              </Link>
            ) : (
              <Link href="/#projetos" prefetch={false} className="button-quiet">
                Ver outros projetos
              </Link>
            )}
          </div>
        </footer>
      </article>
    </Shell>
  );
}
