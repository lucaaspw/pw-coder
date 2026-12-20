import { act, render, screen } from "@testing-library/react";
import PageWeight from "@/components/PageWeight";

function mockPage({ path = "/", kb = 0, files = [] as number[], ms = 1234 }) {
  performance.getEntriesByType = jest.fn((type: string) =>
    type === "navigation"
      ? [{ name: `https://site.com${path}`, loadEventStart: ms, transferSize: kb * 1024 }]
      : files.map((size) => ({ transferSize: size * 1024 })),
  ) as unknown as typeof performance.getEntriesByType;
}

const fallback = "Esta página foi feita para abrir rápido em qualquer conexão.";

describe("barra de peso da página", () => {
  it("soma a página e os arquivos e usa vírgula decimal", () => {
    mockPage({ kb: 20, files: [100, 80] });
    render(<PageWeight />);
    expect(screen.getByText("Esta página baixou 200 KB e abriu em 1,2 s.")).toBeInTheDocument();
  });

  it("não cita o peso quando quase tudo veio do cache", () => {
    mockPage({ kb: 1, files: [0, 0], ms: 20 });
    render(<PageWeight />);
    expect(
      screen.getByText("Esta página já estava no seu navegador e abriu em 0,1 s."),
    ).toBeInTheDocument();
  });

  it("não mostra números medidos em outra página", () => {
    mockPage({ path: "/casos/otho", kb: 200 });
    render(<PageWeight />);
    expect(screen.getByText(fallback)).toBeInTheDocument();
  });

  it("espera a página terminar de carregar", () => {
    const state = jest.spyOn(document, "readyState", "get").mockReturnValue("loading");
    mockPage({ kb: 200 });
    render(<PageWeight />);
    expect(screen.getByText(fallback)).toBeInTheDocument();
    act(() => void window.dispatchEvent(new Event("load")));
    expect(screen.getByText(/baixou 200 KB/)).toBeInTheDocument();
    state.mockRestore();
  });
});
