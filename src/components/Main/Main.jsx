import './Main.css'

export const Main = () => {
    return (
        <main className="hero">
            <p className="hero__principal">Hola soy,</p>
            <h1 className="hero__name">SERGIO <span className="text-primary"> TOAPANTA</span></h1>

            <h2 className="hero__rol">
                Desarrollador <span className="text-primary">Front-End</span>
            </h2>
        
            <p className="hero__descripcion">
                <strong>Lorem Ipsum </strong>is simply dummy text of the printing and typesetting industry.
                Lorem Ipsum has been the industry's standard dummy text ever since 1966.
                when designers at Letraset and James Mosley
            </p>
            <a href="#contacto" className="btn btn--contactame">Contáctame</a>
        </main>
    )
}
