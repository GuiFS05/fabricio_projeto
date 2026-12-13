"use client";

import Link from "next/link";
import NavItem, { NavItemInterface } from "../NavItem";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  const items: NavItemInterface[] = [
    { url: "/", label: "Início" },
    { url: "/Produtos", label: "Produtos" },
    { url: "/Pedidos", label: "Pedidos" },
    { url: "/Gerenciamento", label: "Gerenciamento" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Nome / Marca do Sistema */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
          <span className="font-bold text-lg tracking-tight text-white">
            Sistema <span className="text-emerald-400">Gestão</span>
          </span>
        </Link>

        {/* Links de Navegação */}
        <ul className="flex items-center gap-2">
          {items.map((item) => (
            <NavItem
              key={item.url}
              url={item.url}
              label={item.label}
              isActive={pathname === item.url}
            />
          ))}
        </ul>
      </nav>
    </header>
  );
}