import { Link } from 'react-router-dom'
import './Auth.css'

export const Registro = () => {
    return (
        <main className="auth">
            <form className="auth__form">
                <h1>Registro</h1>
                <input type="text" placeholder="Nombre" />
                <input type="text" placeholder="Correo" />
                <input type="password" placeholder="Contraseña" />
                <Link to="/login" className="btn">Crear cuenta</Link>
                <Link to="/login">¿Ya tienes cuenta? Inicia sesión</Link>
                <Link to="/">Volver al inicio</Link>
            </form>
        </main>
    )
}