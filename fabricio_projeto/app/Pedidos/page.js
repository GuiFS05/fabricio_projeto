import "./style.css"

export default function requirements() {
    return (
        <div className="pagina-pedidos">
            <header className="pedidos-header">
                <div className="header-conteudo">
                    <a href="../" className="btn-voltar">Voltar ao Início</a>

                    <div className="header-titulos">
                        <h1>Gestão de Pedidos</h1>
                        <p>Controle de compras e reposição de estoque</p>
                    </div>
                    
                    <div className="header-espaco"></div>
                </div>
            </header>

            <main className="pedidos-main">

                <section className="secao-resumo">
                    <div className="card-resumo">
                        <span>Pedentes</span>
                        <strong>0</strong>
                    </div>
                    <div className="card-resumo">
                        <span>Entregues</span>
                        <strong>0</strong>
                    </div>
                </section>
                
                <section className="secao-cadastro">
                    <h2>Novo Pedido</h2>
                    <p>Aqui estara o formulario de cadastro...</p>
                </section>

                <section className="secao-lista">
                    <h2>Pedidos Realizados</h2>
                    <p>Aqui estara a barra de busca e a tabela...</p>
                </section>

            </main>

            <footer className="pedidos-footer">
                <p>Sistema de Estoque • Projeto de Programação Web</p>
            </footer>
        </div>
    )
}