"use client";

/** Abre a impressão do navegador, que mostra o PrintResume no lugar da página. */
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="button-quiet cursor-pointer"
    >
      Currículo em PDF
    </button>
  );
}
