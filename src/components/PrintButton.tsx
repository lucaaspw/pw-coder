"use client";
import { evento } from "@/data/eventos";

/** Abre a impressão do navegador, que mostra o PrintResume no lugar da página. */
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      {...evento("Currículo em PDF")}
      className="button-quiet cursor-pointer"
    >
      Currículo em PDF
    </button>
  );
}
