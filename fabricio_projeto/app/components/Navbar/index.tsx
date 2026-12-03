import Link from 'next/link'
import NavItem, { NavItemInterface } from '../NavItem'

export default function NavBar() {
    const items: NavItemInterface[] = [
        {
            url: "/",
            label: "Início",
        },
        {
            url: "/produtos",
            label: "Produtos",
        },
        {
            url: "/pedidos",
            label: "Pedidos",
        },
        {
            url: "/gerenciamento",
            label: "Gerenciamento",
        },
    ]

    return (
            <header>
                <nav className = "navbar">
                    <ul className = "nav-items">
                        {items.map((item, index) => (
                            <NavItem
                                key={index}
                                url={item.url}
                                label={item.label} 
                            />                       
                    ))}
                    </ul>
                </nav>
            </header>
    );
}