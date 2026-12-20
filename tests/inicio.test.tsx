import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import Home from "@/app/page";
import PrintResume from "@/components/PrintResume";
import { caseHref } from "@/data/cases";
import { projects } from "@/data/projects";
import { experience, whatsappHref } from "@/data/site";

const section = (container: HTMLElement, id: string) =>
  within(container.querySelector<HTMLElement>(`#${id}`)!);

describe("página inicial", () => {
  it("leva a todos os estudos de caso", () => {
    const { container } = render(<Home />);
    const links = section(container, "projetos")
      .getAllByRole("link", { name: "Ver estudo de caso" })
      .map((link) => link.getAttribute("href"));
    expect(new Set(links)).toEqual(new Set(projects.map((p) => caseHref(p.id))));
  });

  it("mostra a Alpha Face sem link, porque o site atual não é meu", () => {
    const { container } = render(<Home />);
    expect(section(container, "projetos").getByText("No ar de 2023 a 2025")).toBeInTheDocument();
    expect(container.querySelector('a[href*="alphaface"]')).toBeNull();
  });

  it("tem destino para todos os links do menu", () => {
    const { container } = render(<Home />);
    const links = within(screen.getByRole("navigation")).getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      const id = link.getAttribute("href")!.split("#")[1];
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
  });

  it("mostra cada trabalho com seus resultados", () => {
    const { container } = render(<Home />);
    const jobs = section(container, "experiencia");
    for (const job of experience) {
      expect(jobs.getByRole("heading", { name: job.company })).toBeInTheDocument();
      for (const result of job.results ?? []) {
        expect(jobs.getByText(result.value)).toBeInTheDocument();
      }
    }
  });

  it("oferece o WhatsApp no topo e no contato", () => {
    const { container } = render(<Home />);
    expect(container.querySelectorAll(`a[href="${whatsappHref}"]`)).toHaveLength(2);
  });

  it("abre a impressão ao pedir o currículo em PDF", async () => {
    window.print = jest.fn();
    render(<Home />);
    await userEvent.click(screen.getByRole("button", { name: "Currículo em PDF" }));
    expect(window.print).toHaveBeenCalledTimes(1);
  });

  it("protege os links que abrem em outra aba", () => {
    const { container } = render(<Home />);
    const links = container.querySelectorAll('a[target="_blank"]');
    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => expect(link).toHaveAttribute("rel", "noopener noreferrer"));
  });

  it("não tem problemas de acessibilidade detectáveis", async () => {
    const { container } = render(<Home />);
    expect(await axe(container)).toHaveNoViolations();
  }, 30_000);
});

describe("currículo em PDF", () => {
  it("traz toda a experiência e não repete os projetos da PW Code", () => {
    render(<PrintResume />);
    for (const job of experience) {
      expect(screen.getByRole("heading", { name: new RegExp(`^${job.company.replace(/[()]/g, "\\$&")}`) })).toBeInTheDocument();
    }
    expect(screen.getByRole("heading", { name: /^Lovefy/ })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /^(BTG|Otho)/ })).toBeNull();
  });
});
