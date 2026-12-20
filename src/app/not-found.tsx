import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <Shell>
      <div className="pt-20 pb-32">
        <h1 className="max-w-[18ch] text-4xl font-semibold tracking-tight sm:text-6xl">
          Esta página não existe.
        </h1>
        <p className="mt-5 max-w-prose text-lg text-muted">
          O endereço pode ter mudado na última versão do site.
        </p>
        <Link
          href="/"
          prefetch={false}
          className="link mt-8 inline-block font-medium"
        >
          Ir para a página inicial
        </Link>
      </div>
    </Shell>
  );
}
