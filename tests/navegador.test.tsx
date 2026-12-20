import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Browser from "@/components/Browser";
import { liveProjects } from "@/data/projects";

const [first, second] = liveProjects;
const last = liveProjects[liveProjects.length - 1];

const tab = (name: string) => screen.getByRole("tab", { name });
const glow = () => document.documentElement.style.getPropertyValue("--glow");

function expectOpen(project: (typeof liveProjects)[number]) {
  expect(screen.getAllByRole("tab", { selected: true })).toEqual([tab(project.name)]);
  expect(screen.getByText(new URL(project.href).host)).toBeInTheDocument();
  expect(screen.getByRole("link")).toHaveAttribute("href", project.href);
  expect(screen.getByRole("img")).toHaveAttribute("src", `/projetos/${project.id}-1440.avif`);
  expect(glow()).toBe(project.glow);
}

describe("navegador de projetos", () => {
  it("abre no primeiro projeto", () => {
    render(<Browser />);
    expectOpen(first);
  });

  it("troca endereço, link, imagem e cor da cidade ao clicar em uma aba", async () => {
    render(<Browser />);
    await userEvent.click(tab(second.name));
    expectOpen(second);
  });

  it("pode ser usado só com o teclado", async () => {
    render(<Browser />);
    await userEvent.tab();
    expect(tab(first.name)).toHaveFocus();

    await userEvent.keyboard("{ArrowRight}");
    expectOpen(second);
    expect(tab(second.name)).toHaveFocus();

    await userEvent.keyboard("{End}");
    expectOpen(last);
    await userEvent.keyboard("{ArrowRight}");
    expectOpen(first);
    await userEvent.keyboard("{ArrowLeft}");
    expectOpen(last);
    await userEvent.keyboard("{Home}");
    expectOpen(first);
  });

  it("mostra só os projetos recebidos e volta à cor do primeiro", () => {
    document.documentElement.style.setProperty("--glow", "red");
    render(<Browser items={[last]} />);
    expect(screen.getAllByRole("tab")).toHaveLength(1);
    expectOpen(last);
  });
});
