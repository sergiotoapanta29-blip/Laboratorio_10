import { Link } from 'react-router-dom'
import './Auth.css'

export const Login = () => {
    return (
        <main className="auth">
            <form className="auth__form">
                <h1>Iniciar sesión</h1>
                <input type="text" placeholder="Correo" />
                <input type="password" placeholder="Contraseña" />
                <Link to="/dashboard" className="btn">Ingresar</Link>
                <Link to="/registro">¿No tienes cuenta? Regístrate</Link>
                <Link to="/">Volver al inicio</Link>
            </form>
        </main>
    )
}