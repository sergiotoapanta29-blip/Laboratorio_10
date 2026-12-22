import { Link } from 'react-router-dom'
import './Dashboard.css'

export const Dashboard = () => {
    return (
        <main className="dashboard">
            <header className="dashboard__header">
                <h1>Dashboard</h1>
                <Link to="/login">Cerrar sesión</Link>
            </header>

            <div className="dashboard__cards">
                <article><h2>Proyectos</h2><p>0</p></article>
                <article><h2>Habilidades</h2><p>4</p></article>
                <article><h2>Mensajes</h2><p>0</p></article>
            </div>

            <Link to="/">Ir al portafolio</Link>
        </main>
    )
}
