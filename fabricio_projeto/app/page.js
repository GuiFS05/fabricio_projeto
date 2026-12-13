import Link from "next/link";
import NavBar from "./components/Navbar";

export default function Home() {
  const cards = [
    {
      titulo: "Produtos",
      descricao: "Visualize o catálogo, cadastre novos itens e acompanhe o estoque disponível.",
      href: "/Produtos",
      acao: "Acessar produtos",
      destaque: "Catálogo",
    },
    {
      titulo: "Pedidos",
      descricao: "Acompanhe solicitações em andamento, status de entrega e histórico de vendas.",
      href: "/Pedidos",
      acao: "Ver pedidos",
      destaque: "Operação",
    },
    {
      titulo: "Gerenciamento",
      descricao: "Controle configurações gerais, relatórios e administração completa do sistema.",
      href: "/Gerenciamento",
      acao: "Abrir painel",
      destaque: "Admin",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <NavBar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12">
        
        <section className="mb-12">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            Painel Principal
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Bem-vindo ao seu sistema de gestão
          </h1>
          <p className="text-zinc-400 max-w-2xl text-base leading-relaxed">
            Escolha um dos módulos abaixo para gerenciar seus produtos, acompanhar pedidos em tempo real ou administrar o sistema.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 hover:border-emerald-500/50 hover:bg-zinc-900 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-medium text-emerald-400">
                  {card.destaque}
                </span>
                <h2 className="text-xl font-semibold text-white mt-2 mb-2 group-hover:text-emerald-300 transition-colors">
                  {card.titulo}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {card.descricao}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-sm font-medium text-zinc-300 group-hover:text-emerald-400">
                <span>{card.acao}</span>
                <span className="transform group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}