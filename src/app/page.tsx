import Link from "next/link";
import Browser from "@/components/Browser";
import City from "@/components/City";
import PageWeight from "@/components/PageWeight";
import PrintButton from "@/components/PrintButton";
import PrintResume from "@/components/PrintResume";
import { Header } from "@/components/Shell";
import { evento } from "@/data/eventos";
import { projects, type Project } from "@/data/projects";
import { caseHref } from "@/data/cases";
import { education, experience, site, skills, whatsappHref } from "@/data/site";

const byId = (id: string) => projects.find((project) => project.id === id)!;

/* As capturas dos cartões repetem o que o texto já diz, por isso alt vazio. */
function Phone({ id, className = "" }: { id: string; className?: string }) {
  return (
    <picture>
      <img
        src={`/projetos/${id}-celular.avif`}
        alt=""
        width={480}
        height={960}
        loading="lazy"
        decoding="async"
        className={`h-auto rounded-t-[1.4rem] border-x-4 border-t-4 border-black ring-1 ring-white/15 ${className}`}
      />
    </picture>
  );
}

function Desktop({ id }: { id: string }) {
  // O Hineni tem o conteúdo no meio da tela; os outros, à esquerda.
  const position = id === "hineni" ? "object-top" : "object-left-top";
  return (
    <picture>
      <img
        src={`/projetos/${id}-1440.avif`}
        srcSet={`/projetos/${id}-720.avif 720w, /projetos/${id}-1440.avif 1440w`}
        sizes="(min-width: 1152px) 640px, 90vw"
        alt=""
        width={1440}
        height={870}
        loading="lazy"
        decoding="async"
        className={`h-full w-full rounded-tl-lg object-cover ring-1 ring-white/15 ${position}`}
      />
    </picture>
  );
}

function Card({
  items,
  title,
  description,
  wide,
  children,
}: {
  items: Project[];
  title: string;
  description: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li
      className={`card ${wide ? "card-wide md:col-span-2 lg:col-span-4" : "md:last:col-span-2 lg:col-span-2"}`}
      style={{ "--card": items[0].glow } as React.CSSProperties}
    >
      <div className="p-6 pb-2 lg:p-7 lg:pr-4 lg:pb-2">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 max-w-[56ch] text-muted">{description}</p>
        <p className="mt-2 text-sm text-muted">{items[0].stack.join(", ")}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-3">
          {caseHref(items[0].id) && (
            <Link
              href={caseHref(items[0].id)!}
              prefetch={false}
              className="button-small border-transparent! bg-ink! text-night! hover:bg-white!"
            >
              Ver estudo de caso
            </Link>
          )}
          {items.length > 1 ? (
            /* Vários sites no mesmo cartão: links discretos ao lado do estudo de caso */
            <ul className="flex flex-wrap gap-x-4 text-[0.9375rem]">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    {...evento("Abrir site", { projeto: item.name })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    {item.name.replace("BTG ", "")}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : items[0].href ? (
            <a
              href={items[0].href}
              {...evento("Abrir site", { projeto: items[0].name })}
              target="_blank"
              rel="noopener noreferrer"
              className="button-small"
            >
              Abrir site
              <span className="sr-only"> {items[0].name} (abre em nova aba)</span>
            </a>
          ) : (
            <p className="text-sm text-muted">
              No ar de {items[0].period}
            </p>
          )}
        </div>
      </div>
      <div className="card-media">{children}</div>
    </li>
  );
}

function SingleCard({ id, desktop }: { id: string; desktop?: boolean }) {
  const project = byId(id);
  return (
    <Card
      items={[project]}
      title={project.name}
      description={project.description}
      wide={desktop}
    >
      {desktop ? (
        <div className="h-full pl-6 lg:pt-16 lg:pl-2">
          <Desktop id={id} />
        </div>
      ) : project.photo ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={project.photo.src}
          alt={project.photo.alt}
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
          className="mt-3 h-64 w-full object-cover object-right lg:h-full"
        />
      ) : (
        <Phone id={id} className="mx-auto w-56" />
      )}
    </Card>
  );
}

export default function Home() {
  return (
    <>
      <PrintResume />
      <div className="print:hidden">
        <PageWeight />
        <main className="overflow-x-clip">
          <section>
            <div className="relative">
              <Header />
              <div className="wrap relative z-10 pt-10 sm:pt-14">
                <h1 className="text-[clamp(2.4rem,6.1vw,4.75rem)] leading-[1.04] font-semibold tracking-[-0.035em]">
                  <span className="block text-balance">
                    Faço o site que o cliente vê
                  </span>{" "}
                  <span className="block text-balance">
                    e o sistema que a equipe usa.
                  </span>
                </h1>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
                  <p className="max-w-[52ch] text-lg leading-relaxed text-[#ccd2e0]">
                    Sou o Lucas, desenvolvedor front-end e dono da PW Code, em São
                    Paulo. Trabalho com React, Next.js e TypeScript, da primeira
                    tela até o projeto no ar.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappHref}
                      {...evento("WhatsApp", { local: "topo" })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-main"
                    >
                      Chamar no WhatsApp
                    </a>
                    <PrintButton />
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-4 pt-32 sm:pt-40">
              <div className="night-sky" />
              <City className="absolute inset-x-0 top-0 h-[460px] w-full" />
              <div className="relative mx-auto max-w-[1080px] px-3 sm:px-8">
                <Browser />
              </div>
            </div>
          </section>

          <section id="projetos" className="wrap pt-28 sm:pt-36">
            <h2 className="heading">Projetos</h2>
            <p className="mt-3 max-w-[56ch] text-lg text-muted">
              De portais de viagem para clientes de um banco a sistemas que
              organizam a rotina de uma equipe.
            </p>
            <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
              <Card
                items={[byId("ultrablue"), byId("partners")]}
                title="BTG Pactual, para a Primetour"
                description="Portais de ofertas de viagem para clientes de dois cartões do banco. A equipe da Primetour atualiza tudo em um painel próprio, e os dois cartões usam a mesma base com identidades diferentes."
                wide
              >
                <div className="flex justify-center gap-4 px-6 lg:justify-end lg:gap-0 lg:pt-12 lg:pr-8 lg:pl-0">
                  <Phone id="ultrablue" className="w-56 lg:w-64 lg:max-w-none" />
                  <Phone
                    id="partners"
                    className="relative mt-14 w-56 lg:-ml-28 lg:w-64 lg:max-w-none"
                  />
                </div>
              </Card>
              <SingleCard id="alpha-face" />
              <SingleCard id="lovefy" />
              <SingleCard id="ipb-membros" desktop />
              <SingleCard id="hineni" desktop />
              <SingleCard id="otho" />
            </ul>
          </section>

          <section id="experiencia" className="wrap pt-28 sm:pt-36">
            <h2 className="heading">Experiência</h2>
            <ol className="mt-10 border-t border-line">
              {experience.map((job) => (
                <li
                  key={job.company}
                  className="grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-12"
                >
                  <p className="text-muted md:col-span-2">{job.period}</p>
                  <div className="md:col-span-4">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {job.company}
                    </h3>
                    <p className="mt-1 text-muted">{job.role}</p>
                  </div>
                  <div className="md:col-span-6">
                    <p>{job.summary}</p>
                    {job.results && (
                      <dl className="mt-5 mb-5 grid gap-x-6 gap-y-4 sm:grid-cols-3">
                        {job.results.map((result) => (
                          <div key={result.label} className="flex flex-col-reverse justify-end">
                            <dt className="mt-1 text-sm leading-snug text-muted">
                              {result.label}
                            </dt>
                            <dd className="text-xl font-semibold tracking-tight whitespace-nowrap">
                              {result.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {job.points.length > 0 && (
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                    <p className="mt-3 text-sm text-muted">{job.stack}</p>
                  </div>
                </li>
              ))}
            </ol>
            <dl className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((group) => (
                <div key={group.label}>
                  <dt className="font-semibold">{group.label}</dt>
                  <dd className="mt-2 text-muted">{group.items}</dd>
                </div>
              ))}
            </dl>
            <dl className="mt-10 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {education.map((group) => (
                <div key={group.label}>
                  <dt className="font-semibold">{group.label}</dt>
                  <dd className="mt-2 max-w-[40ch] text-muted">{group.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="contato" className="pt-32 sm:pt-44">
            <div className="wrap relative z-10 text-center">
              <h2 className="mx-auto max-w-[18ch] text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance">
                Tem uma vaga ou um projeto? Vamos conversar.
              </h2>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappHref}
                  {...evento("WhatsApp", { local: "contato" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-main"
                >
                  WhatsApp {site.whatsapp.replace("+55 ", "")}
                </a>
                {site.email && (
                  <a href={`mailto:${site.email}`} {...evento("E-mail")} className="button-quiet">
                    {site.email}
                  </a>
                )}
                <a href={site.linkedin} {...evento("LinkedIn")} className="button-quiet">
                  LinkedIn
                </a>
                <a href={site.github} {...evento("GitHub")} className="button-quiet">
                  GitHub
                </a>
              </div>
            </div>
            <div className="relative h-[460px]">
              <div className="night-sky" />
              {/* Só é desenhada quando chega perto da tela */}
              <div className="absolute inset-0 [content-visibility:auto]">
                <City className="size-full" />
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
