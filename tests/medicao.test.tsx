import { render } from "@testing-library/react";
import Home from "@/app/page";
import CasePage from "@/app/casos/[slug]/page";
import Analytics from "@/components/Analytics";
import { cases } from "@/data/cases";
import { evento } from "@/data/eventos";
import { site } from "@/data/site";

/** Links que saem do site: são os cliques que interessam. */
const outside = (container: HTMLElement) => [
  ...container.querySelectorAll('a[href^="http"], a[href^="mailto:"]'),
];

describe("medição de acessos", () => {
  it("não carrega nada sem o código do Umami", () => {
    expect(Analytics({ id: "" })).toBeNull();
  });

  it("só conta visitas do endereço oficial", () => {
    expect(Analytics({ id: "abc" })?.props).toMatchObject({
      "data-website-id": "abc",
      "data-domains": new URL(site.url).hostname,
    });
  });

  it("monta o nome e os detalhes do clique", () => {
    expect(evento("WhatsApp", { local: "topo" })).toEqual({
      "data-umami-event": "WhatsApp",
      "data-umami-event-local": "topo",
    });
  });

  it("conta todos os cliques de saída, o currículo e as abas da página inicial", () => {
    const { container } = render(<Home />);
    const targets = [...outside(container), ...container.querySelectorAll("button")];
    expect(targets.length).toBeGreaterThan(10);
    for (const target of targets) expect(target).toHaveAttribute("data-umami-event");
  });

  it.each(cases)("conta todos os cliques de saída do caso $name", async ({ slug }) => {
    const { container } = render(await CasePage({ params: Promise.resolve({ slug }) }));
    const targets = outside(container);
    expect(targets.length).toBeGreaterThan(0);
    for (const target of targets) expect(target).toHaveAttribute("data-umami-event");
  });
});
