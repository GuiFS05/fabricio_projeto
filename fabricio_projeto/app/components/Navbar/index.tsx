export default function NavBar() {
    return (
        <div>
            <header>
                <nav className = "navbar">
                    <ul className = "navItems">
                        <li className = "navItems"><a href="/produtos">Produtos</a></li>
                    </ul>
                    <ul className = "navItems">
                        <li className = "navItems"><a href="/produtos">Pedidos</a></li>
                    </ul>
                    <ul className = "navItems">
                        <li className = "navItems"><a href="/produtos">Gerenciamento</a></li>
                    </ul>
                </nav>
            </header>
        </div>

    );
}