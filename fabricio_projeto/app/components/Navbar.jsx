import{ NavLink } from "react-router-dom"
import { useState } from "react"
import styles from "./Navbar.module.css"

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
  <nav> 
    <ul className={`${styles.navLinks} ${menuOpen ? styles.active : ""}`}>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? styles.activeLink : "")}
          >
            Produto
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/features"
            className={({ isActive }) => (isActive ? styles.activeLink : "")}
          >
            Pedidos
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/pricing"
            className={({ isActive }) => (isActive ? styles.activeLink : "")}
          >
            Gerenciamento
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar