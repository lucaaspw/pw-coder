import Script from "next/script";
import { site } from "@/data/site";

/** Conta visitas e cliques com o Umami. Sem umamiId em site.ts, nada é carregado. */
export default function Analytics({ id = site.umamiId }: { id?: string }) {
  if (!id) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={id}
      // Visitas no computador de desenvolvimento e nas prévias não entram na conta
      data-domains={new URL(site.url).hostname}
    />
  );
}
