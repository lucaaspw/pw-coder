import Link from "next/link";
import { site } from "@/data/site";

const nav = [
  { label: "Projetos", href: "/#projetos" },
  { label: "Experiência", href: "/#experiencia" },
  { label: "Contato", href: "/#contato" },
];

export function Header() {
  return (
    <header className="wrap relative z-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5 print:hidden">
      <Link href="/" prefetch={false} className="py-1 text-lg font-semibold">
        {site.name}
      </Link>
      <nav aria-label="Principal">
        <ul className="flex flex-wrap gap-x-5 text-[0.9375rem] text-muted sm:gap-x-7">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                prefetch={false}
                className="inline-block py-1 hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

/** Estrutura das páginas internas, hoje só a de erro 404. */
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="wrap">{children}</main>
    </>
  );
}
