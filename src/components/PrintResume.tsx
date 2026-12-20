import { projects } from "@/data/projects";
import { education, experience, site, skills } from "@/data/site";

const bare = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Os portais do BTG e o Otho já estão na experiência da PW Code
const ownProjects = projects.filter(
  (project) => !["ultrablue", "partners", "otho"].includes(project.id),
);

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-5 grid grid-cols-[6.5rem_1fr] gap-x-4">
      <h2 className="font-semibold">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

/** Currículo de uma página. Só aparece ao imprimir ou salvar em PDF. */
export default function PrintResume() {
  return (
    <div className="hidden text-[10.5px] leading-[1.42] print:block">
      <p className="text-3xl font-semibold tracking-tight">{site.name}</p>
      <p className="mt-1 text-sm">
        {site.role}, {site.location}
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-4 text-muted">
        {[site.email, site.whatsapp, site.url, site.github, site.linkedin]
          .filter(Boolean)
          .map((item) => (
            <li key={item}>{bare(item)}</li>
          ))}
      </ul>
      <p className="mt-4">
        Sete anos de experiência em desenvolvimento web, com foco em React,
        Next.js e TypeScript, performance e componentes compartilhados entre
        marcas. Também trabalho com Node.js, APIs e bancos de dados.
      </p>

      <Block title="Experiência">
        <ol className="space-y-2">
          {experience.map((job) => (
            <li key={job.company}>
              <div className="flex justify-between gap-4">
                <h3 className="font-semibold">
                  {job.company}
                  <span className="font-normal">, {job.role}</span>
                </h3>
                <p className="shrink-0 text-muted">{job.period}</p>
              </div>
              <p>{job.summary}</p>
              <ul className="list-disc pl-4">
                {job.results?.map((result) => (
                  <li key={result.label}>
                    <span className="font-semibold">{result.value}</span>{" "}
                    {result.label.charAt(0).toLowerCase() + result.label.slice(1)}
                  </li>
                ))}
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="text-muted">{job.stack}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block title="Projetos">
        <ul className="space-y-1">
          {ownProjects.map((project) => (
            <li key={project.id}>
              <h3 className="font-semibold">
                {project.name}
                <span className="font-normal text-muted">
                  ,{" "}
                  {project.href
                    ? new URL(project.href).host
                    : `no ar de ${project.period}`}
                </span>
              </h3>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Perfil">
        <dl>
          {[...skills, ...education].map((group) => (
            <div key={group.label} className="flex gap-2">
              <dt className="w-24 shrink-0 text-muted">{group.label}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>
      </Block>
    </div>
  );
}
