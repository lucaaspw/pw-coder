import { existsSync } from "node:fs";
import { join } from "node:path";
import sitemap from "@/app/sitemap";
import { caseHref, cases } from "@/data/cases";
import { liveProjects, projects } from "@/data/projects";
import { experience, site, whatsappHref } from "@/data/site";

const inPublic = (path: string) => existsSync(join(process.cwd(), "public", path));
const unique = (list: string[]) => new Set(list).size === list.length;

describe("projetos", () => {
  it("não repete ids", () => {
    expect(unique(projects.map((p) => p.id))).toBe(true);
  });

  it.each(liveProjects)("$name tem as três capturas e link seguro", ({ id, href }) => {
    for (const size of ["720", "1440", "celular"]) {
      expect([`${id}-${size}`, inPublic(`projetos/${id}-${size}.avif`)]).toEqual([
        `${id}-${size}`,
        true,
      ]);
    }
    expect(new URL(href).protocol).toBe("https:");
  });

  it.each(projects.filter((p) => !p.href))(
    "$name, fora do ar, tem período e foto",
    ({ period, photo }) => {
      expect(period).toBeTruthy();
      expect(photo?.alt).toBeTruthy();
      expect(inPublic(photo!.src)).toBe(true);
    },
  );
});

describe("estudos de caso", () => {
  it("não repete endereços", () => {
    expect(unique(cases.map((c) => c.slug))).toBe(true);
  });

  it.each(cases)("$name aponta para projetos que existem", (item) => {
    expect(item.projects.length).toBeGreaterThan(0);
    for (const id of item.projects) {
      expect(projects.map((p) => p.id)).toContain(id);
    }
  });

  it.each(projects)("$name tem um estudo de caso", ({ id }) => {
    expect(caseHref(id)).toMatch(/^\/casos\/[a-z-]+$/);
  });

  it("devolve undefined para um projeto sem caso", () => {
    expect(caseHref("nao-existe")).toBeUndefined();
  });

  it("estão todos no sitemap, junto com a página inicial", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      site.url,
      ...cases.map((c) => `${site.url}/casos/${c.slug}`),
    ]);
  });
});

describe("contato e experiência", () => {
  it("monta o link do WhatsApp só com números e a mensagem pronta", () => {
    const url = new URL(whatsappHref);
    expect(url.host).toBe("wa.me");
    expect(url.pathname).toMatch(/^\/55\d{11}$/);
    expect(url.searchParams.get("text")).toContain("Olá, Lucas!");
  });

  it("não repete empresas, que são usadas como chave da lista", () => {
    expect(unique(experience.map((job) => job.company))).toBe(true);
  });
});
