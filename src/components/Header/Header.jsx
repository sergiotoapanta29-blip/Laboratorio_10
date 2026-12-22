import { Link } from 'react-router-dom'
import './Header.css'

export const Header = () => {
    return (
        <header className="header">
            <nav className="navbar__container">
                <p className="navbar__logo">Sergio Toapanta</p>
                <ul className="navbar__menu">
                    <li><a href="#" className="inicio">Inicio</a></li>
                    <li><a href="#sobre-mi">Sobre mí</a></li>
                    <li><a href="#perfil">Perfil</a></li>
                    <li><a href="#contacto">Contacto</a></li>
                    <li><Link to="/login">Iniciar sesión</Link></li>
                </ul>
                <a href="#contacto" className="btn btn-primary">Contáctame</a>
            </nav>
        </header>
    )
}
