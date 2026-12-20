import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import CasePage, { generateMetadata, generateStaticParams } from "@/app/casos/[slug]/page";
import NotFound from "@/app/not-found";
import { cases } from "@/data/cases";
import { whatsappHref } from "@/data/site";

const props = (slug: string) => ({ params: Promise.resolve({ slug }) });
const open = async (slug: string) => render(await CasePage(props(slug)));

describe("páginas de estudo de caso", () => {
  it("gera uma página para cada caso", () => {
    expect(generateStaticParams()).toEqual(cases.map(({ slug }) => ({ slug })));
  });

  describe.each(cases)("$name", (item) => {
    it("mostra o conteúdo, o contato e o próximo caso", async () => {
      await open(item.slug);
      expect(screen.getByRole("heading", { level: 1, name: item.title })).toBeInTheDocument();
      for (const { title } of item.decisions) {
        expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
      }
      expect(screen.getByRole("link", { name: "Chamar no WhatsApp" })).toHaveAttribute("href", whatsappHref);
      const next = cases[(cases.indexOf(item) + 1) % cases.length];
      expect(screen.getByRole("link", { name: `Próximo caso: ${next.name}` })).toHaveAttribute(
        "href",
        `/casos/${next.slug}`,
      );
    });

    it("tem título e descrição próprios para buscadores", async () => {
      expect(await generateMetadata(props(item.slug))).toMatchObject({
        title: item.metaTitle,
        description: item.summary,
        alternates: { canonical: `/casos/${item.slug}` },
      });
    });

    it("não tem problemas de acessibilidade detectáveis", async () => {
      const { container } = await open(item.slug);
      expect(await axe(container)).toHaveNoViolations();
    }, 30_000);
  });

  it("mostra foto e período quando o site saiu do ar", async () => {
    await open("alpha-face");
    expect(screen.queryByRole("tablist")).toBeNull();
    expect(screen.getByText("De 2023 a 2025")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Recepção da Alpha Face/ })).toBeInTheDocument();
  });

  it("responde 404 para um caso que não existe", async () => {
    await expect(CasePage(props("nao-existe"))).rejects.toMatchObject({
      digest: expect.stringContaining("404"),
    });
  });
});

it("a página 404 leva de volta ao início", () => {
  render(<NotFound />);
  expect(screen.getByRole("link", { name: "Ir para a página inicial" })).toHaveAttribute("href", "/");
});
