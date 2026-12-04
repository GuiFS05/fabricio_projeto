"use client"

import Link from 'next/link'
import NavItem, { NavItemInterface } from '../NavItem'
import { usePathname } from 'next/navigation';

export default function NavBar() {
    const items: NavItemInterface[] = [
        {
            url: "/",
            label: "Início",
        },
        {
            url: "/Produtos",
            label: "Produtos",
        },
        {
            url: "/Pedidos",
            label: "Pedidos",
        },
        {
            url: "/Gerenciamento",
            label: "Gerenciamento",
        },
    ]

    const pathname = usePathname();

    return (
            <header>
                <nav className = "navbar">
                    <ul className = "nav-items">
                        {items.map((item, index) => (
                            <NavItem
                                key={index}
                                url={item.url}
                                label={item.label} 
                                isActive={item.url === "/" ? pathname === "/" : pathname.startsWith(item.url)}
                            />                       
                    ))}
                    </ul>
                </nav>
            </header>
    );
}