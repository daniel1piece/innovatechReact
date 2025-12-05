const Saludo = ({ nombre }) => {
    return (
        <div>
            <h1 className="text-blue-500 text-3xl">
                Hola {nombre} Bienvenido a nuestro sitio web!
            </h1>
        </div>
    );
}

export default Saludo;