"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { evento } from "@/data/eventos";
import { liveProjects, type LiveProject } from "@/data/projects";

const preload = (id: string) => {
  const small = window.matchMedia("(max-width: 639px)").matches;
  new Image().src = `/projetos/${id}-${small ? "celular" : "1440"}.avif`;
};

/** Um navegador com uma aba por projeto. Trocar de aba muda a luz da cidade. */
export default function Browser({
  items: projects = liveProjects,
}: {
  items?: LiveProject[];
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = projects[active];

  // Ao trocar de página, a cor volta a ser a do primeiro projeto mostrado
  const firstGlow = projects[0].glow;
  useEffect(() => {
    document.documentElement.style.setProperty("--glow", firstGlow);
  }, [firstGlow]);

  const open = (index: number) => {
    setActive(index);
    document.documentElement.style.setProperty("--glow", projects[index].glow);
    tabs.current[index]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = projects.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    open(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="browser overflow-hidden rounded-xl border border-white/15 bg-panel">
      <div
        role="tablist"
        aria-label="Projetos"
        onKeyDown={onKeyDown}
        className="flex gap-1 overflow-x-auto px-2 pt-2 [scrollbar-width:none]"
      >
        {projects.map((item, index) => (
          <button
            key={item.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`aba-${item.id}`}
            aria-selected={index === active}
            aria-controls="projeto-aberto"
            tabIndex={index === active ? 0 : -1}
            onClick={() => open(index)}
            {...evento("Aba de projeto", { projeto: item.name })}
            onPointerEnter={() => preload(item.id)}
            className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-t-lg px-3 text-sm whitespace-nowrap text-muted hover:text-ink focus-visible:-outline-offset-2 aria-selected:bg-bar aria-selected:text-ink sm:flex-1 sm:justify-center"
          >
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ background: item.glow }}
            />
            {item.name}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="projeto-aberto"
        aria-labelledby={`aba-${project.id}`}
      >
        <div className="flex items-center gap-2 bg-bar p-2">
          <p className="min-w-0 flex-1 truncate rounded-md bg-night px-3 py-2 text-sm text-muted">
            {new URL(project.href).host}
          </p>
          <a
            href={project.href}
            {...evento("Abrir site", { projeto: project.name })}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-md border border-white/15 px-3 py-2 text-sm font-medium hover:bg-white/10"
          >
            Abrir site
            <span className="sr-only"> {project.name} em nova aba</span>
          </a>
        </div>
        <picture key={project.id}>
          <source
            media="(max-width: 639px)"
            srcSet={`/projetos/${project.id}-celular.avif`}
          />
          <img
            src={`/projetos/${project.id}-1440.avif`}
            srcSet={`/projetos/${project.id}-720.avif 720w, /projetos/${project.id}-1440.avif 1440w`}
            sizes="(min-width: 1080px) 1016px, 94vw"
            alt={`Tela inicial de ${project.name}`}
            width={1440}
            height={870}
            fetchPriority="high"
            className="page-in aspect-[4/5] w-full bg-bar object-cover object-top sm:aspect-[1440/870]"
          />
        </picture>
      </div>
    </div>
  );
}
