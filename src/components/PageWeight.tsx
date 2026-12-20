"use client";
import { useEffect, useState } from "react";

const number = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

/** Mede, no navegador de quem visita, quanto a página baixou e em quanto tempo. */
function measure(): string | null {
  const [page] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];
  // Em navegação interna (página 404 -> início) os números seriam de outra página.
  if (!page?.loadEventStart || new URL(page.name).pathname !== "/") return null;

  const files = performance.getEntriesByType(
    "resource",
  ) as PerformanceResourceTiming[];
  const bytes = files.reduce(
    (sum, file) => sum + file.transferSize,
    page.transferSize,
  );
  const time = `${number.format(Math.max(page.loadEventStart / 1000, 0.1))} s`;
  const kb = Math.round(bytes / 1024);

  // Em visitas repetidas quase tudo vem do cache e o total não diria nada.
  return kb < 60
    ? `Esta página já estava no seu navegador e abriu em ${time}.`
    : `Esta página baixou ${kb} KB e abriu em ${time}.`;
}

export default function PageWeight() {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setText(measure());
    if (document.readyState === "complete") {
      update();
      return;
    }
    window.addEventListener("load", update);
    return () => window.removeEventListener("load", update);
  }, []);

  return (
    <p className="flex min-h-10 items-center justify-center border-b border-line px-5 py-2 text-center text-sm text-muted">
      {text ?? "Esta página foi feita para abrir rápido em qualquer conexão."}
    </p>
  );
}
